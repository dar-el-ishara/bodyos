window.BO_VERSION="12.61";
/* Body OS: رسوم خطوات التمارين (SVG مرسوم داخل التطبيق، يعمل بلا إنترنت) */
(function(){
  const ARD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const an=n=>String(n).split('').map(c=>ARD[+c]||c).join('');
  const D=Math.PI/180;
  const TOR=34, THI=23, SHI=23, FOO=9, UAR=18, FAR=16, HR=7.5;

  // نقطة = مركز المفصل. الزوايا بالدرجات: 0 = لأسفل، الموجب = للأمام (يمين).
  function pts(p){
    const hip=[p.hx,p.hy];
    const knee=[hip[0]+THI*Math.sin(p.th*D), hip[1]+THI*Math.cos(p.th*D)];
    const ankle=[knee[0]+SHI*Math.sin(p.sh*D), knee[1]+SHI*Math.cos(p.sh*D)];
    const toe=[ankle[0]+FOO*Math.cos(p.ft*D), ankle[1]+FOO*Math.sin(p.ft*D)];
    const sho=[hip[0]+TOR*Math.sin(p.to*D), hip[1]-TOR*Math.cos(p.to*D)];
    const elb=[sho[0]+UAR*Math.sin(p.ua*D), sho[1]+UAR*Math.cos(p.ua*D)];
    const wri=[elb[0]+FAR*Math.sin(p.fa*D), elb[1]+FAR*Math.cos(p.fa*D)];
    const head=[sho[0]+(HR+4)*Math.sin(p.to*D), sho[1]-(HR+4)*Math.cos(p.to*D)];
    return {hip,knee,ankle,toe,sho,elb,wri,head};
  }
  function lerp(a,b,t){const o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*t;return o;}

  // ثلاثة أوضاع لكل نمط حركة: بداية، منتصف، نهاية
  const P={
    squat:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:12,fa:-8},{hx:58,hy:66,to:14,th:46,sh:-12,ft:0,ua:35,fa:0},{hx:56,hy:78,to:24,th:78,sh:-23,ft:0,ua:78,fa:6}],
    hinge:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:10,fa:-4},{hx:56,hy:60,to:34,th:22,sh:-16,ft:0,ua:14,fa:2},{hx:50,hy:64,to:62,th:34,sh:-26,ft:2,ua:16,fa:4}],
    lunge:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:10,fa:-4},{hx:58,hy:62,to:10,th:36,sh:-14,ft:0,ua:16,fa:0},{hx:56,hy:70,to:12,th:52,sh:-24,ft:4,ua:20,fa:2}],
    bridge:[{hx:40,hy:92,to:96,th:70,sh:-24,ft:0,ua:86,fa:-6},{hx:42,hy:82,to:104,th:58,sh:-30,ft:0,ua:88,fa:-4},{hx:44,hy:70,to:112,th:44,sh:-34,ft:0,ua:92,fa:-2}],
    push_h:[{hx:44,hy:70,to:88,th:16,sh:4,ft:0,ua:6,fa:0},{hx:44,hy:84,to:88,th:14,sh:2,ft:0,ua:26,fa:34},{hx:44,hy:70,to:88,th:16,sh:4,ft:0,ua:6,fa:0}],
    push_v:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:16,fa:-40},{hx:62,hy:58,to:6,th:4,sh:-4,ft:0,ua:150,fa:20},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:172,fa:4}],
    pull_h:[{hx:56,hy:62,to:52,th:26,sh:-18,ft:0,ua:64,fa:-6},{hx:56,hy:62,to:52,th:26,sh:-18,ft:0,ua:74,fa:-26},{hx:56,hy:62,to:52,th:26,sh:-18,ft:0,ua:44,fa:-64}],
    pull_v:[{hx:62,hy:60,to:2,th:4,sh:-4,ft:0,ua:176,fa:0},{hx:62,hy:54,to:2,th:6,sh:-6,ft:0,ua:150,fa:22},{hx:62,hy:46,to:2,th:8,sh:-8,ft:0,ua:120,fa:50}],
    arms:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:12,fa:-6},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:34,fa:-56},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:16,fa:-18}],
    core:[{hx:46,hy:84,to:86,th:14,sh:2,ft:0,ua:4,fa:0},{hx:46,hy:84,to:80,th:12,sh:2,ft:0,ua:30,fa:16},{hx:46,hy:84,to:74,th:10,sh:2,ft:0,ua:60,fa:30}],
    cardio:[{hx:60,hy:56,to:10,th:26,sh:-8,ft:-10,ua:40,fa:-30},{hx:60,hy:58,to:12,th:-14,sh:26,ft:10,ua:-30,fa:-60},{hx:60,hy:56,to:10,th:34,sh:-14,ft:-14,ua:56,fa:-40}],
    mobility:[{hx:62,hy:56,to:6,th:2,sh:-2,ft:0,ua:14,fa:-8},{hx:62,hy:58,to:10,th:58,sh:-20,ft:0,ua:50,fa:-10},{hx:62,hy:56,to:6,th:78,sh:-10,ft:0,ua:70,fa:-6}],
    stretch:[{hx:62,hy:60,to:36,th:4,sh:-4,ft:0,ua:60,fa:-20},{hx:58,hy:66,to:58,th:6,sh:-6,ft:0,ua:78,fa:-30},{hx:54,hy:70,to:74,th:8,sh:-8,ft:0,ua:92,fa:-40}],
    calf:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:-14,ua:10,fa:-4},{hx:62,hy:48,to:4,th:2,sh:-2,ft:-30,ua:10,fa:-4},{hx:62,hy:44,to:4,th:2,sh:-2,ft:-40,ua:12,fa:-6}],
    carry:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:8,fa:-2},{hx:62,hy:58,to:8,th:8,sh:-6,ft:0,ua:10,fa:-2},{hx:62,hy:58,to:10,th:12,sh:-10,ft:0,ua:12,fa:-2}],
    plyo:[{hx:60,hy:74,to:16,th:44,sh:-34,ft:0,ua:40,fa:-20},{hx:60,hy:50,to:6,th:-6,sh:6,ft:-20,ua:120,fa:40},{hx:60,hy:60,to:10,th:26,sh:-16,ft:0,ua:70,fa:10}],
    speed:[{hx:60,hy:58,to:24,th:34,sh:-10,ft:-12,ua:56,fa:-40},{hx:60,hy:60,to:26,th:-20,sh:34,ft:12,ua:-40,fa:-70},{hx:60,hy:58,to:24,th:44,sh:-18,ft:-16,ua:70,fa:-50}],
    delt:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:14,fa:-8},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:86,fa:6},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:96,fa:2}],
    carry2:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:8,fa:-2},{hx:62,hy:58,to:8,th:8,sh:-6,ft:0,ua:10,fa:-2},{hx:62,hy:58,to:10,th:12,sh:-10,ft:0,ua:12,fa:-2}]
  };
  P.push=P.push_h; P.pull=P.pull_h; P.carry2=P.carry;

  function poseAt(pat,t){
    const k=P[pat]||P.squat;
    return t<=0.5 ? lerp(k[0],k[1],t*2) : lerp(k[1],k[2],(t-0.5)*2);
  }
  const L=(a,b)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  const G='#ff5c2b', G2='#ffa25c', SK='#ffd9c2';

  function fig(p){
    const q=pts(p);
    let s='';
    s+=`<line class="gnd" x1="8" y1="106" x2="112" y2="106"/>`;
    s+=`<g class="limb">${L(q.hip,q.knee)}${L(q.knee,q.ankle)}${L(q.ankle,q.toe)}${L(q.sho,q.hip)}${L(q.sho,q.elb)}${L(q.elb,q.wri)}</g>`;
    s+=`<circle class="hd" cx="${q.head[0].toFixed(1)}" cy="${q.head[1].toFixed(1)}" r="${HR}"/>`;
    s+=`<circle class="jt" cx="${q.hip[0].toFixed(1)}" cy="${q.hip[1].toFixed(1)}" r="2.2"/>`;
    s+=`<circle class="jt" cx="${q.sho[0].toFixed(1)}" cy="${q.sho[1].toFixed(1)}" r="2.2"/>`;
    s+=`<circle class="jt" cx="${q.knee[0].toFixed(1)}" cy="${q.knee[1].toFixed(1)}" r="2"/>`;
    return s;
  }

  function panel(pat,t,n,stepText){
    return `<figure class="astep"><div class="apanel"><svg viewBox="0 0 120 120" role="img" aria-label="رسم الخطوة ${an(n)}"><rect x="0" y="0" width="120" height="120" rx="14" class="abg"/>${fig(poseAt(pat,t))}<circle class="anum" cx="20" cy="20" r="12"/><text class="anumb" x="20" y="20">${an(n)}</text></svg></div><figcaption><b>الخطوة ${an(n)}</b><span>${stepText||''}</span></figcaption></figure>`;
  }

  window.ART={
    panel,
    steps(e){
      const st=(e.steps||[]).slice(0,6);
      if(!st.length)return '';
      const n=st.length, pat=e.pat||'squat';
      const ARC={squat:1,hinge:0,lunge:0,bridge:0,push_h:1,push_v:0,pull_h:0,pull_v:0,arms:1,core:0,cardio:1,mobility:0,stretch:0,calf:1,carry:2,plyo:1,speed:1,delt:0,push:1,pull:0};
      const arc=ARC[pat]===undefined?0:ARC[pat];
      let prev=0;
      return st.map((x,i)=>{
        const u=n>1?i/(n-1):0;
        let ph = arc===1 ? 1-Math.abs(1-2*u) : (arc===2 ? 0.4 : u);
        if(/^(حافظ|استمر|ابق|ثبّت|ابقَ)/.test(x||'')) ph=prev;
        if(i===0) ph=0;
        prev=ph;
        return panel(pat,ph,i+1,x);
      }).join('');
    },
    thumb(e){return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="0" y="0" width="120" height="120" rx="14" class="abg"/>${fig(poseAt(e.pat||'squat',0.55))}</svg>`;}
  };
})();
