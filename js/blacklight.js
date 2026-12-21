// Illustrations for Why U Need a Real Random Number Generator.
// Reference arrays come from draws(2026) and draws(91) in check_figures.py, in draw order.
// The search uses the CSV codes only. The unclipped truth is used for figures 1 and 6.
(function () {
  'use strict';
  const z = [
    -0.7931224751578991, 0.24057128353827487, -1.8963263495990657, 1.3957717101086942, 0.6382947409282153, -0.29204748521936347, -0.31194932819017573, 0.30383536777881237,
    -0.2676603022043396, -0.2259088611632136, 0.7200678200091131, 0.5147052057737699, -0.06412793563418305, -0.08547656318586194, 0.16091632266564457, -0.6140183945189056,
    -0.4037502646562769, 0.5482601802064181, -0.1304827931408637, -1.3744261756767235, -0.47727871963320684, 0.6566216052935377, -0.23228277208327797, -0.14873281023632337,
    0.6418366281712384, 1.8246103049154356, -0.7131886718682877, 1.3482068134340977, -1.2300127753398604, 0.17497762274037393, -1.1695295195123863, 1.351458184504187,
    0.8339229967182518, 1.1377167846550682, -0.8855331545554961, 0.6845550254847351, -0.5190133298294971, -0.45738531115194264, 0.5065370793987306, 0.8767181724687065,
    0.20442021540537625, -0.6279871010105986, -0.8258165208830098, 1.4443170258252331, 0.5939459107122969, 0.7197279364283922, 2.1834881427128314, -0.8158629486356607,
    2.5594577984058473, 3.15090813353985, 1.6184131202601322, 0.8271065315552476, -0.663821954890323, 0.9944856278202228, -0.4426921491035081, -0.021650789789891167,
    -0.29043317738973956, 0.2838299564910305, 1.2880777154433913, -0.5555840578664938, -0.9854038336302882, -1.0029565517494774, -0.9682773272178793, -1.4311029837963556,
    -0.9129340749393138, 1.2932656165144563, -0.5933119682389986, 0.25710765788638085, -1.216893966089114, 0.16965057990044394, -1.7407814485295512, -0.6987558974796816,
    2.25453892712826, -0.5829696909767876, 1.1199763853913791, 0.4550541251212029, -0.15298577722473797, -0.6521068213049493, 1.2869093984134494, -0.1773834594028799,
    1.527424478271748, -0.7190790299943703, 0.057338987391204396, 0.4654991267904626, 0.37316017302818355, -1.2338015118488639, -0.6640627324429782, -0.19598021336613813,
    -0.8536993093242442, 0.6773251088800409, 0.588019181358798, -1.957084454178259, -1.8052540712733376, -1.2815632768197962, 0.11725953014640239, 2.0331725300388053,
    -0.38235645046791567, 0.2506505498829739, -1.063111704919622, -1.0468362159236777, -1.9572278146894229, -0.028344247724271864, 0.9472166828226635, -0.3567143204291217,
    1.3964530866462435, 0.19785485277357148, -0.036412487563218514, 0.517253892693522, 0.48737756978225144, 1.147806370547824, -0.8019542644400708, -2.2880491588369907,
    0.11474669868174449, -0.6116751553220791, -0.02717720736553576, 1.664300022039085, -1.1028418050923654, 0.7647973366547646, 0.9458675444085191, 0.4607362389115478,
    1.1185081591709785, -0.45836227856340905, -0.6815097047368442, 1.0389827985611537, 0.7203000218578531, 1.3903781421525945, 0.21228957781149788, 1.6235631195706361,
    -0.28208026028453087, -1.0603291561656696, -2.037089197516421, -1.1014012900841277, 0.8185035060874669, -1.4649286880318764, -0.452364252194422, 2.106583957841778,
    0.8467959424820816, 1.7909845571482128, -0.9915621874627999, -2.459974971716329, 1.5163809371015524, -1.4169425374401776, 0.09092353928239366, 0.21709323165297403,
    -0.948896412364311, 1.5526330652518097, 1.5493375292731906, 0.5514441742201724, -0.02949065983512278, 0.1914368329353934, -1.095908012072798, -0.23906375766291557,
    -0.104933146540351, -0.85223285110813, 0.8492148677365117, -1.4264813946196284, -0.45341897630302874, -2.2528778145576633, 0.4968185042517295, 0.742605474146113,
    0.6212923631879371, 2.918086607753529, 0.9397910537615747, -0.9419906889401893, 2.6635402069942016, -0.920317973372787, 0.7887385690491208, 0.743127624781519,
    -0.8797230187647848, 1.3953486289845807, 0.35459371874683704, 0.5709545906528738, -0.6757329962602258, 1.302633372414052, -0.8609379626813217, -1.7791593337319125,
    1.4251269798221404, -0.42672878693962035
  ];
  const control = [
    0.12270753200673153, 0.7244880006198942, -1.3121242344129518, -0.5085528216073648, 0.5991518378102496, -0.215596401426908, -0.3042841264605309, -0.24154592636386565,
    -0.6209153385090906, -0.5923230811971889, 0.6590720511731919, 0.7402391974435752, 0.07876254290959635, 1.4088561820930752, -0.8337356349005199, 0.5983734586897698,
    0.8722845436578432, 1.8483440835780385, 0.5129315971336146, -0.14803395649907558, 0.6762484261605846, 0.07300879776944619, 0.536223259439379, 1.0261996673320541,
    0.25106252273488716, 0.00443514016721738, 0.48077753267907225, 0.4302505823694685, -0.45971079472643034, -0.7542165226585738, 1.2899913461261492, 0.814894305626709,
    0.5459787023005306, 0.5968289516257079, 1.5279445230841366, 0.4863925850624354, -0.24690144483874873, 1.0465547385810312, 0.743838367628005, 1.4382988630759312,
    1.4877102857840871, -0.160831670779697, -0.6364523459956367, -1.3037222513855788, 1.0782114557621434, -1.9902864130247395, 1.5431748870147217, -1.7182240079810955,
    0.06534987137506755, 0.3821859376581871, 1.6990227663956226, 0.6419355811972891, -1.2556802841359371, 0.6361624449940093, -1.8673605083314673, -0.24784224334276345,
    -0.8023675912009159, -0.44384475100920057, -1.200783530423025, 1.3026388684171852, 0.010797804650688825, -1.0681719167476231, -1.2763298890327388, 0.620366173120614,
    1.0965054637380653, -0.2691843186089197, -0.07991591234813054, -0.19662004930119847, 0.7166596817590122, 0.876510332312646, 1.2456232370391918, 0.657477225603097,
    0.2881224360809927, -1.3685189605978032, 1.6192276851623981, -0.7398480112905865, 0.9164426953489718, -1.5589779141681668, -0.2565669863779643, -0.2109511186132726,
    0.11213455148124499, -0.07637478244360346, -0.9040649633664005, -0.21767771931287855, 1.6949324948450828, -0.6094589641972953, -0.237826556790981, -0.427838205826571,
    1.0682886872578667, 0.5120090860131277, -0.7671518270728557, 0.41544695779146057, 0.9566205915072261, 0.0800121347529937, 1.8162966443528015, 0.10066321023970999,
    1.3131757391276158, 0.03339056914360055, 0.9853596358914366, -0.6037284083078552, -0.81175659608669, 0.9968942039713286, -0.10274317246889923, -0.9166831641064652,
    1.0493570841442614, 0.2525958030345005, 0.5039761602942089, -1.5394232311222262, -0.6390171119060958, -0.5443759070216433, 1.2375431148186928, 1.075399311025571,
    -0.4342488620554437, -1.9032585159567108, -0.1440959487373694, 0.9342187556011631, -1.1061209533441865, -0.3750327673540813, -0.5683979018477469, 0.6779223486664299,
    -0.25369775371815717, -1.3493455347237855, 1.4141168990544124, 0.7435714752574943, 2.15855427198904, 0.4807329233488186, 0.11389077601525881, -0.6041539464682049,
    2.1181746494330445, 2.5572898929160597, -2.170542410490683, -1.0989492299983046, -1.309038939831686, -0.949828867492049, 0.6474083279102634, -0.5672713053431545,
    0.658142983185947, -0.19420462285581658, 0.957835806839165, 1.5203080213703108, 0.6828170857586131, -0.36161760385628877, 1.0869078379677644, -0.183141763667823,
    -0.10793344805564459, 1.1750098375205074, 0.38884566058940667, -0.3300387434751535, 1.5799309300165905, 0.30518676873273465, 0.7516253029395447, -0.6908500826861883,
    1.1880911004371524, -0.6473678021194642, -0.6552670255177228, 0.27755120053415205, 1.3267955712575636, 0.2435340651016995, 1.7077825258739243, -0.2870846519053942,
    -0.5782063852567102, -1.2527986342098532, -0.9282564492336319, 0.6110140328547315, -0.9999452133212371, 0.744159965600363, -0.7154239684790935, 1.4816428974412665,
    -1.2696812535601318, -0.2063474864019642, -0.7880664393622623, -1.1595243143733622, -0.4535951388253888, 0.21592045673907082, 1.2115969774162094, -1.2262775465634812,
    1.2980589083991267, -1.1537720195314989
  ];
  const codes = [
    95, 134, 162, 189, 222, 247, 263, 279,
    292, 305, 324, 347, 365, 371, 376, 385,
    392, 400, 415, 425, 426, 425, 434, 449,
    456, 463, 467, 467, 484, 496, 489, 478,
    474, 477, 477, 476, 479, 486, 490, 482,
    475, 475, 475, 475, 484, 494, 492, 488,
    487, 485, 482, 492, 500, 500, 500, 500,
    495, 496, 500, 500, 500, 498, 497, 500,
    498, 490, 490, 493, 495, 500, 499, 484,
    478, 486, 500, 500, 500, 497, 491, 484,
    485, 496, 500, 500, 500, 500, 500, 500,
    500, 500, 492, 484, 492, 496, 500, 500,
    500, 500, 500, 500, 500, 498, 498, 500,
    500, 500, 500, 500, 500, 487, 481, 490,
    497, 492, 499, 500, 500, 500, 492, 487,
    497, 496, 497, 499, 500, 500, 500, 500
  ];

  const range = (n, first = 0) => Array.from({length: n}, (_, i) => first + i);
  const sum = a => a.reduce((s, x) => s + x, 0);
  const mean = a => sum(a) / a.length;
  const dot = (a, b) => sum(a.map((v, i) => v * b[i]));
  const smooth = a => a.slice(0, -2).map((v, i) => (v + 2 * a[i+1] + a[i+2]) / 4);
  const ticks = x => Math.round(Math.min(x, 100) * 5);
  const u = smooth(z);
  const candidates = [u, z.slice(1, -1), smooth(control)];
  const t = range(128), test = range(48, 80), fit = range(80).filter(i => codes[i] < 500);
  const decay = t.map(i => Math.exp(-i / 12));
  const y = codes.map(c => c / 5);
  const truth = t.map(i => 100 - 80 * decay[i] + 2.4 * u[i+19]);

  function line(a, b) {
    const x0 = mean(a), y0 = mean(b);
    const x = a.map(v => v - x0);
    const gain = dot(x, b.map(v => v - y0)) / dot(x, x);
    return {offset: y0 - gain*x0, gain};
  }
  // Regress both traces on the same constant + exponential, at the original time indices.
  function baseline(a) {
    const f = line(fit.map(i => decay[i]), fit.map(i => a[i]));
    return decay.map(x => f.offset + f.gain*x);
  }
  function residual(a) {
    const b = baseline(a);
    return fit.map(i => a[i] - b[i]);
  }
  const base = baseline(y), r = residual(y);
  function compare(reference, k) {
    const w = reference.slice(k, k+128);
    const v = residual(w);
    const score = dot(r,v) / Math.sqrt(dot(r,r) * dot(v,v));
    const gain = dot(v,r) / dot(v,v);
    const b = baseline(y.map((q,i) => q - gain*w[i]));
    const raw = b.map((p,i) => p + gain*w[i]);
    const pred = raw.map(ticks);
    const hits = test.filter(i => pred[i] === codes[i]);
    return {score, gain, raw, pred, total: hits.length, dips: hits.filter(i => codes[i] < 500).length};
  }
  const scans = candidates.map(a => range(49).map(k => compare(a, k)));
  const peak = scans.map(s => s.reduce((p, v, k) => Math.abs(v.score) > Math.abs(s[p].score) ? k : p, 0));

  const ink = '#142d40', muted = '#476275', grid = '#cfdce0', blue = '#006e79';
  const rust = '#b74522', plum = '#6045a1', light = '#f7fafb', mint = '#1bdfc4', amber = '#ffbd70';
  const fmt = x => (+x).toFixed(2).replace(/\.?0+$/, '') || '0';
  const scale = (a,b,l,r) => v => l + (v-a)/(b-a)*(r-l);
  const loc = lang => (en, zh) => lang === 'zh' ? zh : en;
  const initial = {limit:100, mode:0, offset:100, gain:2, time:25, ref:0, lag:peak[0]};
  function draw(kind, lang, width, state = initial) {
    const T = loc(lang);
    const W = Math.round(width), small = W < 470, tiny = W < 340;
    const L = small ? 36 : 48, R = W - (small ? 17 : 25);
    const H = {limit:small?258:286, restart:small?285:300, affine:small?336:353,
      drift:small?377:399, align:small?385:424, bin:small?220:238}[kind];
    const textSize = small ? 12 : 14;
    const s = ['<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" lang="'+lang+'" style="font-family:Arial,Microsoft YaHei,PingFang SC,sans-serif">'];
    function label(x,y,value,color=ink,size=textSize,anchor='start',weight=400) {
      const txt=String(value).replaceAll('&','&amp;').replaceAll('<','&lt;');
      s.push('<text x="'+fmt(x)+'" y="'+fmt(y)+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'">'+txt+'</text>');
    }
    function rect(x,y,w,h,c,opacity=1) {
      s.push('<rect x="'+fmt(x)+'" y="'+fmt(y)+'" width="'+fmt(w)+'" height="'+fmt(h)+'" fill="'+c+'" opacity="'+opacity+'"/>');
    }
    function path(points,c,sw=1,dash='',alpha=1) {
      const d=points.map(([x,y],i)=>(i?'L':'M')+fmt(x)+' '+fmt(y)).join('');
      s.push('<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'" opacity="'+alpha+'"/>');
    }
    const rule=(a,b,c,d,color,sw=1,dash='')=>path([[a,b],[c,d]],color,sw,dash);
    function dotAt(x,y,c,rad=3,stroke='none',sw=1.5) {
      s.push('<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="'+rad+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>');
    }
    function heading(y, name, right='',color=ink,rc=muted) {
      label(14,y,name,color,tiny?13:small?14:16,'start',700);
      if (right) label(W-14,y,right,rc,tiny?11:small?12:14,'end',600);
    }
    function rows(ys,sy,c=muted,g=grid) {
      for (const val of ys) {
        rule(L,sy(val),R,sy(val),g);
        label(L-6,sy(val)+4,String(val).replace('-','−'),c,textSize,'end');
      }
    }
    function axis(xs,sx,at,name,c=muted) {
      for (const val of xs) label(sx(val),at,val,c,textSize,'middle');
      label((L+R)/2,at+20,name,c,textSize,'middle',500);
    }
    function legend(px,py,color,name,dash='',textColor=muted) {
      rule(px,py-4,px+17,py-4,color,2.6,dash);
      label(px+23,py,name,textColor,textSize,'start',500);
    }
    let title, info='';
    const dark=kind==='limit';
    rect(0,0,W,H,dark?'#10283b':light);
    if(kind==='limit') {
      const limit=state.limit, v=i=>Math.round(Math.min(truth[i],limit)*5)/5;
      const n=test.filter(i=>v(i)===limit).length;
      const sx=scale(80,127,L,R), sy=scale(95.4,104.6,H-54,64);
      const c='#c7d8e5';
      title=T('At the ceiling','顶格读数')+'  '+n+' / 48';
      heading(25,title,T('Below','未顶格')+'  '+(48-n)+' / 48',amber,mint);
      legend(14,49,'#b1c3d0',T('Input','限幅前'),'4 4',c);
      legend(W*.34,49,mint,T('Readout','读数'),'',c);
      legend(W*.68,49,amber,T('Limit','量程上限'),'',c);
      rows([96,98,100,102,104],sy,c,'#2b4558');
      rect(L,sy(104.6),R-L,sy(limit)-sy(104.6),amber,.075);
      path(test.map(i=>[sx(i),sy(truth[i])]),'#b1c3d0',1.7,'3 4');
      rule(L,sy(limit),R,sy(limit),amber,1.5);
      path(test.map(i=>[sx(i),sy(v(i))]),mint,1.6);
      for(const i of test) {
        const x=sx(i),y=sy(v(i));
        if(v(i)===limit) rect(x-2.1,y-2.1,4.2,4.2,amber);
        else dotAt(x,y,mint,small?2.1:3.1);
      }
      axis([80,90,100,110,120,127],sx,H-31,T('Time (ms)   ·   Current (nA)','时间 (ms)   ·   电流 (nA)'),c);
      info=n===48?T('All 48 codes are identical. No dips survive.','48 个读数全相同，已看不到任何下凹。'):
        T('Always reporting '+limit+' nA gets '+n+' of 48 right.','一直报 '+limit+' nA 就能猜对 '+n+' 个点，共 48 个。');
    }
    if(kind==='restart') {
      const a=z.slice(0,8), b=z.slice(state.mode*8,state.mode*8+8), half=H/2;
      const equal=a.filter((v,i)=>v===b[i]).length;
      title=T('Matching draws','相同的抽样值')+'  '+equal+' / 8';
      [a,b].forEach((values,j)=>{
        const c=j?rust:blue, top=j*half;
        const name=j?(state.mode?T('B   Continue','B   接着取数'):T('B   Restart','B   重新初始化')):T('A   First eight draws','A   最初 8 个数');
        heading(top+23,name,j?equal+' / 8 '+T('equal','相同'):T('Seed 2026','种子 2026'),c,c);
        const pitch=(W-16)/8, zero=top+half*.565;
        rule(8,zero,W-8,zero,grid,1.4);
        values.forEach((v,i)=>{
          const x=8+pitch*(i+.5), h=v*20;
          const size=Math.min(24,pitch*.48);
          rect(x-size/2,Math.min(zero,zero-h),size,Math.abs(h),c);
          label(x,top+half-9,v.toFixed(2).replace('-','−'),c,tiny?10:small?11:14,'middle',600);
        });
      });
      rule(12,half+2,W-12,half+2,grid);
      info=state.mode?T('B uses draws 9–16. The generator has moved on.','前 8 个数已经用过，B 接着取第 9 至 16 个数。'):T('Both runs start at draw 1. Each column lines up.','两次都从第 1 个数开始，逐列相同。');
    }
    if(kind==='affine') {
      const raw=z.slice(0,8), a=raw.map(v=>state.offset+state.gain*v);
      const fit=line(raw,a);
      const sx=scale(0,7,L+5,R-4), sy=scale(92,108,143,42), sy2=scale(-2.25,2.25,H-48,204);
      title=T('Offset and gain','偏移与增益');
      heading(24,T('Recorded (nA)','读数 (nA)'),T('Mean line','均值线')+'  '+mean(a).toFixed(2),blue,muted);
      rows([94,100,106],sy);
      rule(L,sy(mean(a)),R,sy(mean(a)),muted,1.4,'4 4');
      path(a.map((v,i)=>[sx(i),sy(v)]),blue,2);
      a.forEach((v,i)=>dotAt(sx(i),sy(v),blue,3.6));
      heading(177,T('Recovered sequence','还原后的序列'),T('8 / 8 match','8 / 8 吻合'),ink,blue);
      legend(14,197,plum,T('Reference','原序列'));
      dotAt(W*.49+8,193,light,4.1,rust,2);
      label(W*.49+23,197,T('Recovered','还原值'),muted);
      rows([-2,0,2],sy2);
      path(raw.map((v,i)=>[sx(i),sy2(v)]),plum,2);
      a.forEach((v,i)=>dotAt(sx(i),sy2((v-fit.offset)/fit.gain),light,4.1,rust,2.1));
      axis(range(8,1),i=>sx(i-1),H-29,T('Draw number','抽样序号'));
      info=T('Fitted offset ','回归得到偏移 ')+fit.offset.toFixed(2)+' nA   ·   '+T('gain ','增益 ')+fit.gain.toFixed(2)+' nA';
    }

    if(kind==='drift') {
      const sx=scale(0,79,L,R), sy=scale(10,108,157,51), sr=scale(-4.8,7.5,H-51,216);
      const j=state.time, left=sx(j);
      title=T('Remove the rise','扣掉上升趋势');
      heading(23,T('Current (nA)','电流 (nA)'),j+' ms   ·   '+y[j].toFixed(1)+' nA');
      legend(14,45,blue,T('Readout','读数'));
      legend(W*.51,45,plum,T('Fitted rise','拟合趋势'),'5 3');
      rows([20,60,100],sy);
      path(range(80).map(i=>[sx(i),sy(y[i])]),blue,1.8);
      path(range(80).map(i=>[sx(i),sy(base[i])]),plum,2,'5 3');
      for(let i=0;i<80;i++) if(codes[i]===500) rect(sx(i)-1.7,sy(100)-2,3.4,4,rust);
      const shown=codes[j]!==500;
      heading(188,T('Residual (nA)','残差 (nA)'),shown?(y[j]-base[j]).toFixed(2)+' nA':T('At limit','顶格'),blue,shown?blue:rust);
      label(14,208,T('Orange ticks mark excluded readings','橙色短线标出跳过的顶格点'),rust);
      rows([-4,0,4],sr);
      for(let i=0;i<80;i++) {
        const x=sx(i);
        if(codes[i]===500) {rule(x,215,x,222,rust,2.1);continue;}
        const yy=sr(y[i]-base[i]);
        rule(x,sr(0),x,yy,'#99c5c8',small?1:2);
        dotAt(x,yy,blue,small?1.8:2.8);
      }
      rule(left,52,left,157,ink,1.2,'3 3');
      rule(left,215,left,H-51,ink,1.2,'3 3');
      dotAt(left,sy(y[j]),light,4.2,shown?blue:rust,2);
      if(shown)dotAt(left,sr(y[j]-base[j]),light,4.2,blue,2);
      axis([0,20,40,60,79],sx,H-29,T('Time (ms)','时间 (ms)'));
      info=shown?y[j].toFixed(1)+' − '+base[j].toFixed(3)+' = '+(y[j]-base[j]).toFixed(3)+' nA':
        T('The top code gives a lower bound. This row is omitted.','顶格读数只有下界，这一行不参与拟合。');
    }
    if(kind==='align') {
      const curve=scans[state.ref], k=state.lag, f=curve[k];
      const sx=scale(0,48,L,R),sy=scale(-1.02,1.05,154,40);
      const tx=scale(80,127,L,R),ty=scale(94,100.6,H-54,248);
      title=T('Alignment scan','逐个比较起点');
      heading(22,T('Training','拟合段')+'   ·   ρ', 'k = '+k+'    ρ = '+f.score.toFixed(4),ink,plum);
      rows([-1,0,1],sy);
      curve.forEach((f,i)=>{
        rule(sx(i),sy(0),sx(i),sy(f.score),i===k?plum:'#96acbe',small?2:3);
      });
      dotAt(sx(k),sy(f.score),plum,4);
      axis([0,12,24,36,48],sx,171,T('Starting index k','候选起点 k'));
      heading(216,T('Test (nA)','验证段 (nA)'),T('Below limit  ','未顶格  ')+f.dips+' / 20',ink,blue);
      legend(14,237,blue,T('Recorded','读数'));
      legend(W*.5,237,rust,T('Predicted','预测'),'4 3');
      rows([94,96,98,100],ty);
      path(test.map(i=>[tx(i),ty(y[i])]),blue,2.5);
      for(const i of test) dotAt(tx(i),ty(y[i]),blue,small?1.6:2.3);
      path(test.map(i=>[tx(i),ty(f.pred[i]/5)]),rust,1.6,'4 3');
      for(const i of test) if(f.pred[i]!==codes[i])dotAt(tx(i),ty(f.pred[i]/5),light,small?2.5:3,rust,1.4);
      axis([80,90,100,110,120,127],tx,H-31,T('Time (ms)','时间 (ms)'));
      info=T('All test readings  ','全部验证点  ')+f.total+' / 48   ·   '+T('Below limit  ','未顶格  ')+f.dips+' / 20';
    }
    if(kind==='bin') {
      const m=truth[101], p=scans[0][peak[0]].raw[101], mid=W/2;
      const sx=scale(99.5,99.9,25,W-25);
      title=T('101 ms, two rounding bins','101 ms 的两个舍入区间');
      heading(23,'101 ms',T('Step 0.2 nA','步长 0.2 nA'));
      const lineY=H*.5;
      const boxY=lineY+13;
      for(const j of [0,1]) {
        const val=j?p:m, pos=j?W-14:14, ax=j?'end':'start', c=j?rust:blue;
        const target=(j?mid+1:25);
        rect(target,boxY,mid-26,50,j?'#f9e4dc':'#d9eeec');
        label(pos,53,j?T('Prediction','模型预测'):T('Simulated input','模拟输入'),c,textSize,ax,600);
        label(pos,76,val.toFixed(6),c,small?17:20,ax,700);
        path([[pos+(j?-18:18),83],[pos+(j?-18:18),91],[sx(val),lineY]],c,1.6);
        label((mid+pos)/2,boxY+32,j?'99.8':'99.6',c,19,'middle',700);
        dotAt(sx(val),lineY,small?light:c,small?2:2.8,c,1.2);
      }
      rule(mid,84,mid,boxY+54,ink,1.3,'3 3');
      for(const v of [99.5,99.7,99.9]) label(sx(v),boxY+70,v,muted,textSize,'middle');
      label(mid,H-9,T('Rounding threshold (nA)','舍入分界 (nA)'),ink,textSize,'middle');
    }
    s.splice(1,0,'<title>'+title+'</title>');
    return {svg:s.join('\n')+'\n</svg>',info};
  }

  // The same renderer supplies an SVG fallback for readers without JavaScript.
  if (typeof module !== 'undefined' && module.exports && typeof document==='undefined') {
    module.exports={draw,scans,peak,initial,truth,codes};
    return;
  }
  function initialize(figure) {
    const kind=figure.dataset.bl, lang=figure.closest('.lang-zh')?'zh':'en', T=loc(lang);
    const state={...initial};
    const make=(tag,cls)=>{const e=document.createElement(tag);e.className=cls;return e;};
    const field=make('div','bl-tools'), frame=make('div','bl-chart'), info=make('output','bl-info');
    info.setAttribute('aria-live','polite');
    const refresh=[];
    function render() {
      const width=figure.clientWidth;
      if(!width)return;
      for (const update of refresh)update();
      const result=draw(kind,lang,width,state);
      frame.innerHTML=result.svg;
      info.textContent=result.info;
    }
    function choose(key,caption,items){
      const group=make('div','bl-options');
      group.setAttribute('role','group');group.setAttribute('aria-label',caption);
      items.forEach(([value,text])=>{
        const b=make('button','bl-choice');b.type='button';b.textContent=text;
        b.onclick=()=>{state[key]=value;if(key==='ref')state.lag=peak[value]; render();};
        refresh.push(()=>b.setAttribute('aria-pressed',String(value===state[key])));
        group.append(b);
      });
      field.append(group);
    }
    function slider(key,name,min,max,step,units){
      const control=make('label','bl-range'), nameEl=make('span',''), val=make('span','');
      nameEl.textContent=name;
      const el=make('input','');el.type='range';el.min=min;el.max=max;el.step=step;
      el.setAttribute('aria-label',name);
      el.oninput=()=>{state[key]=+el.value;render();};
      refresh.push(()=>{el.value=state[key];val.textContent=state[key]+units;});
      control.append(nameEl,el,val);field.append(control);
    }
    if(kind==='limit')slider('limit',T('Upper limit','量程上限'),96,104,2,' nA');
    if(kind==='restart')choose('mode',T('Second run','第二次取数'),[[0,T('Restart at 2026','重新设种子 2026')],[1,T('Continue','接着取数')]]);
    if(kind==='affine'){
      slider('offset',T('Offset','偏移'),98,102,.5,' nA');
      slider('gain',T('Gain','增益'),.5,3,.25,' nA');
    }
    if(kind==='drift')slider('time',T('Sample','采样时刻'),0,79,1,' ms');
    if(kind==='align'){
      choose('ref',T('Reference','参考序列'),[[0,T('Smoothed','平滑后')],[1,T('Raw','未平滑')],[2,T('Other seed','换种子')]]);
      slider('lag',T('Index k','起点 k'),0,48,1,'');
      const best=make('button','bl-peak');best.type='button';
      best.textContent=T('Jump to best fit','跳到最匹配的位置');
      best.onclick=()=>{state.lag=peak[state.ref];render();};field.append(best);
    }
    const picture=figure.querySelector('picture');
    picture.replaceWith(field,frame,info);
    render();
    let prev=figure.clientWidth;
    if(typeof ResizeObserver!=='undefined'){
      new ResizeObserver(()=>{
        if(figure.clientWidth!==prev){prev=figure.clientWidth;render();}
      }).observe(figure);
    } else window.addEventListener('resize',render);
  }
  document.querySelectorAll('figure[data-bl]').forEach(initialize);
})();
