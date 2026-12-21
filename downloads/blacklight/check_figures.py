"""Reproduce the synthetic photodiode experiment in Why U Need a Real Random Number Generator.
Python 3 and NumPy (tested with 2.4.6). No network access or external datasets.

python check_figures.py                              # run the synthetic experiment
python check_figures.py photocurrent.csv             # use the published 128 readings
python check_figures.py --export photocurrent.csv    # regenerate the CSV

Synthetic data only. This example compares named, reproducible simulation traces.
The estimator uses only current readings, timestamps and the instrument settings.
"""
import argparse
from pathlib import Path
import numpy as np

N, SPLIT, KMAX = 128, 80, 48
TAU, LIMIT, STEP = 12.0, 100.0, 0.2  # ms, nA, nA
TIME = np.arange(N)
DECAY = np.exp(-TIME / TAU)
BASE = np.column_stack((np.ones(N), DECAY))


def draws(seed):
    return np.random.Generator(np.random.PCG64(seed)).standard_normal(N + KMAX + 2)


def smooth(z):
    return np.convolve(z, [0.25, 0.5, 0.25], mode="valid")


def encode(raw, ceiling=LIMIT):
    """Sampled codes in integer ticks. Quantization uses ties to even."""
    return np.rint(np.minimum(raw, ceiling) / STEP).astype(int)


def simulate():
    """Ground truth for the teaching example only. The search below does not use it."""
    w = smooth(draws(2026))
    return 100.0 - 80.0 * DECAY + 2.4 * w[19:19 + N]


def read_capture(path):
    t, y = np.loadtxt(path, delimiter=",", skiprows=1, unpack=True)
    if not np.array_equal(t, TIME):
        raise ValueError("Use the 128 original rows in time order, 0 through 127 ms.")
    if not np.allclose(y, STEP * encode(y), rtol=0, atol=1e-8):
        raise ValueError("Expected readings in 0.2 nA steps with an upper limit of 100 nA.")
    return encode(y)


def search(codes, reference):
    """Choose an alignment using unsaturated training points only."""
    fit = (TIME < SPLIT) & (codes < round(LIMIT / STEP))
    x = BASE[fit]

    def residual(values):
        u = values[fit]
        return u - x @ np.linalg.lstsq(x, u, rcond=None)[0]

    y = STEP * codes
    r = residual(y)
    scores = []
    for k in range(KMAX + 1):
        v = residual(reference[k:k + N])
        scores.append((r @ v) / (np.linalg.norm(r) * np.linalg.norm(v)))
    k = int(np.argmax(np.abs(scores)))
    model = np.column_stack((BASE, reference[k:k + N]))
    beta = np.linalg.lstsq(model[fit], y[fit], rcond=None)[0]
    return k, scores[k], beta, model @ beta


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("capture", type=Path, nargs="?")
    parser.add_argument("--export", type=Path)
    args = parser.parse_args()
    if args.export:
        with args.export.open("x", encoding="utf-8") as output:
            np.savetxt(output, np.c_[TIME, STEP * encode(simulate())], fmt=["%d", "%.1f"],
                       header="time_ms,current_nA", delimiter=",", comments="")
    codes = read_capture(args.capture) if args.capture else encode(simulate())
    high = codes == round(LIMIT / STEP)
    test = TIME >= SPLIT
    dips = test & ~high
    print(f"Training: {sum(~high & ~test)} non-ceiling readings out of {SPLIT}")
    print(f"Always 100: {sum(high & test)}/{sum(test)} overall, 0/{sum(dips)} below ceiling")
    z = draws(2026)
    for label, ref in [("Smoothed", smooth(z)), ("Unfiltered", z[1:-1]),
                       ("Other draw", smooth(draws(91)))]:
        k, rho, beta, raw = search(codes, ref)
        hit = encode(raw) == codes
        print(f"{label}: k={k}, r={rho:.6f}, coefficients={beta}")
        print(f"  Holdout: {sum(hit & test)}/{sum(test)} overall, {sum(hit & dips)}/{sum(dips)} below ceiling")
        if label == "Smoothed":
            for i in np.flatnonzero(test & ~hit):
                print(f"  t={i} ms: predicted {raw[i]:.6f} -> {encode(raw)[i]*STEP:.1f} nA, "
                      f"recorded {codes[i]*STEP:.1f} nA")
    if not args.capture:
        for limit in (96, 98, 100, 102, 104):
            ticks = encode(simulate(), limit)
            print(f"L={limit} nA: {sum(ticks[test] == round(limit/STEP))}/{sum(test)} at ceiling")
        print(f"Simulated pre-quantization value at t=101 ms: {simulate()[101]:.6f} nA")


if __name__ == "__main__":
    main()
