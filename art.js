window.BO_VERSION="13.48";
/* Body OS: رسوم وتحريك خطوات التمارين (SVG داخل التطبيق، يعمل بلا إنترنت) */
(function(){
  const ARD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const an=n=>String(n).split('').map(c=>ARD[+c]||c).join('');
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
    delt:[{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:14,fa:-8},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:86,fa:6},{hx:62,hy:56,to:4,th:2,sh:-2,ft:0,ua:96,fa:2}]
  };
  P.push=P.push_h; P.pull=P.pull_h;

  function poseAt(pat,t){
    const k=P[pat]||P.squat;
    return t<=0.5 ? lerp(k[0],k[1],t*2) : lerp(k[1],k[2],(t-0.5)*2);
  }
  // 1 = حركة ذهاب وعودة (سكوات، ضغط، سمانة)، 0 = تصاعد فقط، 2 = ثابتة
  const ARC={squat:1,hinge:0,lunge:0,bridge:0,push_h:1,push_v:0,pull_h:0,pull_v:0,arms:1,core:0,cardio:1,mobility:0,stretch:0,calf:1,carry:2,plyo:1,speed:1,delt:0,push:1,pull:0};
  function phases(pat,st){
    const n=st.length, arc=ARC[pat]===undefined?0:ARC[pat];
    let prev=0;
    return st.map((x,i)=>{
      const u=n>1?i/(n-1):0;
      let ph = arc===1 ? 1-Math.abs(1-2*u) : (arc===2 ? 0.4 : u);
      if(/^(حافظ|استمر|ابق|ثبّت|ابقَ)/.test(x||'')) ph=prev;
      if(i===0) ph=0;
      prev=ph;
      return ph;
    });
  }

  const f1=v=>v.toFixed(1);
  const SEGS=[["torso","sho","hip",11,"#f59e0b"],["thigh","hip","knee",8.5,"#fbbf24"],["shin","knee","ankle",6.5,"#fcd34d"],["foot","ankle","toe",4.5,"#fde68a"],["uarm","sho","elb",6,"#f59e0b"],["farm","elb","wri",4.5,"#fbbf24"],["neck","sho","head",4.5,"#f59e0b"]];
  const JTS=[["hip","hip",4.6],["sho","sho",4.8],["knee","knee",3.9],["elb","elb",3.1],["ankle","ankle",3.1],["wri","wri",2.6]];
  function segs(q,named){
    let s='';
    SEGS.forEach(function(g){const A=q[g[1]],B=q[g[2]],d=named?' data-seg="'+g[0]+'"':'',u=named?' data-seg="'+g[0]+'-u"':'';
      s+=`<line${u} x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" style="stroke:#2b1d0a;stroke-width:${g[3]+3}px;stroke-linecap:round;fill:none"/>`;
      s+=`<line${d} x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" style="stroke:${g[4]};stroke-width:${g[3]}px;stroke-linecap:round;fill:none"/>`;});
    JTS.forEach(function(j){const P=q[j[1]];if(!P)return;
      s+=`<circle${named?' data-seg="j-'+j[0]+'"':''} cx="${f1(P[0])}" cy="${f1(P[1])}" r="${j[2]}" style="fill:#fff4d6;stroke:#2b1d0a;stroke-width:1.2px"/>`;});
    s+=`<circle${named?' data-seg="head"':''} cx="${f1(q.head[0])}" cy="${f1(q.head[1])}" r="${HR}" style="fill:#fde68a;stroke:#2b1d0a;stroke-width:1.6px"/>`;
    return s;
  }
  function fig(p){
    const q=pts(p);
    let s='';
    s+=`<ellipse cx="60" cy="107" rx="30" ry="4" style="fill:rgba(245,158,11,.22)"/>`;
    s+=`<line x1="8" y1="106" x2="112" y2="106" style="stroke:#5a4630;stroke-width:1.5px;stroke-linecap:round"/>`;
    s+=segs(q,false);
    return s;
  }

  function panel(pat,t,n,stepText){
    return `<figure class="astep"><div class="apanel"><svg viewBox="0 0 120 120" role="img" aria-label="رسم الخطوة ${an(n)}"><rect x="0" y="0" width="120" height="120" rx="14" class="abg"/>${fig(poseAt(pat,t))}<circle class="anum" cx="20" cy="20" r="12"/><text class="anumb" x="20" y="20">${an(n)}</text></svg></div><figcaption><b>الخطوة ${an(n)}</b><span>${stepText||''}</span></figcaption></figure>`;
  }

  /* ===== المحرّك المتحرك ===== */
  const ease=t=>t<0.5?2*t*t:1-2*(1-t)*(1-t);
  let RAF=0, cur=null, paused=false, t0=0, phNow=0;

  function setPose(svg,pat,ph){
    const q=pts(poseAt(pat,ph));
    const g=n=>svg.querySelector('[data-seg="'+n+'"]');
    const set=(n,a,b)=>{['','-u'].forEach(function(sf){const el=g(n+sf);if(el){el.setAttribute('x1',a[0].toFixed(2));el.setAttribute('y1',a[1].toFixed(2));el.setAttribute('x2',b[0].toFixed(2));el.setAttribute('y2',b[1].toFixed(2));}});};
    SEGS.forEach(function(d){set(d[0],q[d[1]],q[d[2]]);});
    JTS.forEach(function(j){const el=g('j-'+j[0]),P=q[j[1]];if(el&&P){el.setAttribute('cx',P[0].toFixed(2));el.setAttribute('cy',P[1].toFixed(2));}});
    const hd=g('head'); if(hd){hd.setAttribute('cx',q.head[0].toFixed(2));hd.setAttribute('cy',q.head[1].toFixed(2));}
    const sh=svg.querySelector('.ash');
    if(sh){const k=Math.max(0.5,Math.min(1.1,1-(104-q.hip[1])/95));sh.setAttribute('rx',(26*k).toFixed(1));sh.setAttribute('ry',(4*k).toFixed(1));}
  }
  function mark(ph,dir){
    if(!cur||!cur.lis.length)return;
    let best=-1,bd=9;
    for(let i=0;i<cur.phs.length;i++){
      const d=Math.abs(cur.phs[i]-ph);
      if(d<bd-0.001){bd=d;best=i;}
      else if(Math.abs(d-bd)<0.001){
        if(dir>0&&cur.phs[i]>cur.phs[best])best=i;
        if(dir<0&&cur.phs[i]<cur.phs[best])best=i;
      }
    }
    cur.lis.forEach((li,i)=>li.classList.toggle('active',i===best));
  }
  function tick(now){
    if(!cur){RAF=0;return;}
    if(document.hidden){RAF=requestAnimationFrame(tick);return;}
    if(!paused){
      const cyc=3600, u=((now-t0)%cyc)/cyc;
      if(u<0.40) phNow=ease(u/0.40);
      else if(u<0.50) phNow=1;
      else if(u<0.90) phNow=1-ease((u-0.50)/0.40);
      else phNow=0;
      setPose(cur.svg,cur.pat,phNow);
      mark(phNow,u<0.45?1:-1);
    }
    RAF=requestAnimationFrame(tick);
  }
  function scan(){
    const svg=document.querySelector('.animfig');
    if(!svg){ if(cur){cur=null;cancelAnimationFrame(RAF);RAF=0;} return; }
    if(cur&&cur.svg===svg) return;
    const box=svg.closest('.animbox');
    const lis=box?[...box.querySelectorAll('.animsteps li')]:[];
    cur={svg,pat:svg.dataset.pat||'squat',box,lis,phs:lis.map(li=>parseFloat(li.dataset.ph))};
    const btn=box?box.querySelector('.animbtn'):null;
    try{ paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ paused=false; }
    if(btn){
      btn.textContent=paused?'تشغيل':'إيقاف';
      btn.setAttribute('aria-pressed',String(!paused));
      btn.onclick=()=>{ paused=!paused; btn.textContent=paused?'تشغيل':'إيقاف'; btn.setAttribute('aria-pressed',String(!paused)); if(!paused)t0=performance.now(); };
    }
    t0=performance.now();
    phNow=0;
    setPose(svg,cur.pat,0.55);
    mark(0.55,1);
    if(!RAF) RAF=requestAnimationFrame(tick);
  }
  try{ new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  if(document.readyState!=='loading') setTimeout(scan,200); else document.addEventListener('DOMContentLoaded',()=>setTimeout(scan,200));
  window.addEventListener('hashchange',()=>setTimeout(scan,120));

  window.ART={
    panel,
    phases,
    steps(e){
      const st=(e.steps||[]).slice(0,6);
      if(!st.length)return '';
      const pat=e.pat||'squat', ph=phases(pat,st);
      return st.map((x,i)=>panel(pat,ph[i],i+1,x)).join('');
    },
    anim(e){
      const st=(e.steps||[]).slice(0,6);
      if(!st.length)return '';
      const pat=e.pat||'squat', ph=phases(pat,st);
      const q=pts(poseAt(pat,0.55));
      const svg=`<svg class="animfig" data-pat="${pat}" viewBox="0 0 120 120" role="img" aria-label="حركة التمرين">
        <defs><radialGradient id="agr" cx="50%" cy="32%" r="80%"><stop offset="0" stop-color="#2a1518"/><stop offset="1" stop-color="#160d10"/></radialGradient></defs>
        <rect x="0" y="0" width="120" height="120" rx="16" fill="url(#agr)"/>
        <ellipse class="ash" cx="60" cy="107" rx="26" ry="4" style="fill:rgba(245,158,11,.22)"/>
        <line x1="8" y1="106" x2="112" y2="106" style="stroke:#5a4630;stroke-width:1.5px;stroke-linecap:round"/>
        ${segs(q,true)}
      </svg>`;
      return `<div class="animbox"><div class="animhead"><b>الحركة خطوة بخطوة</b><button type="button" class="animbtn" aria-pressed="true">إيقاف</button></div>
        <div class="animstage">${svg}</div>
        <ol class="animsteps">${st.map((x,i)=>`<li data-ph="${ph[i].toFixed(3)}">${esc(x)}</li>`).join('')}</ol></div>`;
    },
    thumb(e){return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="0" y="0" width="120" height="120" rx="14" class="abg"/>${fig(poseAt(e.pat||'squat',0.55))}</svg>`;},
    stop(){ if(cur){cur=null;cancelAnimationFrame(RAF);RAF=0;} }
  };
})();
/* v12.87 patch: إعادة تطبيق تعميق sp1 بعد طبقة d4.js التي كانت تستبدل الدرس بنسختها القديمة. */
(function(){
var P={"sp1":{"body":"<p>من الصفر: السرعة القصوى ليست قوة أكبر في نفس الحركة، بل نتيجة خطوات أسرع وتلامس أرضي أقصر وزوايا فتح في الورك أكبر. مراجعة تدريب السرعة للنخبة تصف أن السرعة الفائقة تنتج عن ارتفاع معدل الخطوات وقصر زمن التلامس الأرضي وزيادة السرعة الزاوية للورك. هذا يعني أن ما تدربه ليس \"الجري بأقصى قوة\"، بل كفاءة إنتاج القوة في زمن قصير جدًا.</p><h3>أي شدة تنفع؟</h3><p>المراجعة نفسها تشير إلى أن الشدات المتوسطة، أي نحو 70 إلى 95% من السرعة القصوى، لا تفيد كثيرًا لا في الأداء ولا في الاستشفاء، وأن المفيد هو الطرفان: جهد قريب من الأقصى 95-100%، أو جهد خفيف أقل من 70% للاستشفاء. هذا يفسر لماذا يجري كثيرون \"بسرعة متوسطة\" كل يوم ولا يتحسنون: هم في المنطقة التي لا تبني سرعة ولا تستريح.</p><h3>الراحة شرط لا خيار</h3><p>المراجعة تذكر أن جلسات السرعة المكثفة تحتاج 48 ساعة على الأقل للاستشفاء، وأن المدربين البارزين نادرًا ما يضعون جلسات سرعة في أيام متتالية. السرعة تعتمد على الجهاز العصبي أكثر من أي صفة أخرى، والجهاز العصبي يتعب قبل العضلة ويحتاج وقتًا أطول للعودة. من يجري سرعة كل يوم لا يتدرب أكثر، بل يجمع تعبًا بلا تكيف.</p><h3>المسافات والمكونات</h3><p>مراجعة النخبة تصف مسافات متنوعة تتراوح بين 30 و100 متر بحسب الهدف، مع مكونات أخرى: تدريب تقني، وقوة وقدرة، وتدريب بلايومتري. والسبب أن السرعة ليست قدرة واحدة: البداية تحتاج قوة أفقية، والوصول إلى السرعة القصوى يحتاج تقنية ومعدل خطوات، والحفاظ عليها يحتاج تحملًا عصبيًا. ولهذا فإن برنامج سرعة جيد يوزع هذه المكونات على الأسبوع بدل تكرار نفس التمرين.</p><h3>جلسة نموذجية</h3><p>الإحماء: جري خفيف، ثم حركات ديناميكية، ثم جري تعليمي قصير. الجزء الرئيسي: أربع إلى ست تكرارات لمسافة 30 مترًا بأقصى جهد، مع راحة كاملة بينها، ثم ثلاثة إلى أربعة تكرارات لمسافة 60 مترًا. الختام: جري خفيف وتمدد. المفتاح أن الراحة بين التكرارات كاملة تقريبًا، لأن الهدف جودة الحركة لا التعب. لو انخفضت الجودة في التكرار الأخير، فالأفضل إنهاء الجلسة بدل إكمالها بأداء سيئ.</p><h3>أخطاء شائعة</h3><ul><li>الاعتماد على السرعة المتوسطة كل يوم، وهي منطقة لا تبني ولا تستريح.</li><li>جلسات سرعة في يومين متتاليين بلا 48 ساعة راحة.</li><li>إضافة السرعة بعد تمرين قوة طويل في نفس الجلسة، فتصل متعبًا.</li><li>قياس السرعة بالشعور لا بالزمن، فيتحسن الإحساس ويبقى الرقم ثابتًا.</li></ul><h3>خطوات عملية</h3><h3>التقنية قبل القوة</h3><p>السرعة تتأثر بالتقنية أكثر مما يتوقع كثيرون. وضع الجسم في البداية، وميل الجذع، ومسار القدم، وحركة الذراع، كلها تحدد كم من القوة التي تنتجها العضلة يصل إلى الأرض في الاتجاه الصحيح. ومن يزيد القوة بلا تصحيح التقنية يضيف قوة تُهدر في اتجاه خاطئ. ولهذا تبدأ جلسات السرعة بجري تعليمي قصير، لا بجهد أقصى مباشرة.</p><h3>كيف تقيس التقدم؟</h3><p>قِس زمن مسافة ثابتة، مثل 30 مترًا من بداية ثابتة، في نفس المكان ونفس السطح. سجل ثلاث محاولات وخُذ الأفضل. وإذا كان الزمن يتحسن والوزن ثابتًا، فأنت تبني سرعة حقيقية. وإذا تحسن الإحساس فقط، فغالبًا تحسنت الثقة لا الميكانيكا. الرقم لا يكذب، لكنه يحتاج ظروفًا ثابتة ليصبح قابلًا للمقارنة.</p><h3>ترتيب الجلسة</h3><p>ترتيب الجلسة مهم: السرعة أولًا بعد الإحماء، لأنها تحتاج جهازًا عصبيًا منعشًا. من يضع السرعة بعد تمرين قوة ثقيل أو بعد جري طويل يحصل على أداء أقل وجودة أقل. ولهذا فإن كثيرًا من الرياضيين لا ينقصهم حجم تدريب، بل ترتيب خاطئ يجعل الجهد الصحيح يقع في الوقت الخطأ.</p><h3>السرعة ليست للجميع بنفس القدر</h3><p>الاستجابة للتدريب تختلف بين الأشخاص، والسرعة من الصفات التي تتأثر بالوراثة أكثر من التحمل. هذا لا يعني أن التدريب بلا فائدة، بل يعني أن المقارنة تكون مع نفسك لا مع زميلك. من يفهم هذا يستمر سنوات، ومن يقارن نفسه بغيره يتوقف بعد أسابيع.</p><h3>المقاومة والمساعدة: ماذا يقيسه التحليل التلوي</h3><p>تحليل تلوي (PMC11469994) جمع 21 دراسة تدريبية طولية لا تقل عن أربعة أسابيع، وقارن التدريب بالمقاومة (مزلقة أو مظلة أو صعود) والمساعدة (سحب أو نزول) والمزيج بينهما بالعدو العادي. النتيجة الوحيدة الواضحة: التدريب بالمقاومة حسّن زمن العشرين مترًا الأولى بفارق دال إحصائيًا (Z = 2.01، P = 0.04)، أي أنه يفيد التسارع لا السرعة القصوى.</p><p>أما السرعة القصوى والحركية وزمن العشرين مترًا كاملًا فلم تتغير تغيرًا دالًا مع أي من الطرق الثلاث، وهذا يعني أن العدو العادي يعطي ما تعطيه هذه الأدوات في تلك المتغيرات. والمراجعة نفسها تشير إلى أن المزيج صعودًا ونزولًا هو الأفضل للسرعة القصوى، وأن التدريب بالمساعدة هو الأفضل لزيادة تردد الخطوة.</p><ul><li>أضف المقاومة عندما تكون مشكلتك بداية الانطلاق.</li><li>استخدم المزيج أو المساعدة للسرعة القصوى، لا المزلقة الثقيلة وحدها.</li><li>قارن دائمًا بالعدو العادي، فهو ليس أقل من هذه الأدوات في أكثر المتغيرات.</li></ul><p>وكيف تُدخل المقاومة عمليًا: مجموعتان إلى أربع بمسافة عشرين إلى ثلاثين مترًا، راحة كاملة بين التكرارات حتى لا يتحول التمرين إلى تحمل، وحمل خفيف يكفي لإبطاء الزمن قليلًا دون تشويه وضعية الانطلاق. وإذا لم يتغير زمن العشرين مترًا بعد أربعة أسابيع، فالمشكلة في التقنية أو الراحة لا في الحمل.</p><p>المصدر: مراجعة تدريب السرعة للنخبة (PMC6872694): السرعة الفائقة تنتج عن معدل خطوات أعلى وزمن تلامس أرضي أقصر وسرعة زاوية أعلى للورك، والشدات المتوسطة 70-95% لا تفيد في الأداء ولا في الاستشفاء، وجلسات السرعة المكثفة تحتاج 48 ساعة على الأقل للاستشفاء، والمسافات المتنوعة 30-100 متر مع تدريب تقني وقوة/قدرة وبلايومتري. https://pmc.ncbi.nlm.nih.gov/articles/PMC6872694/</p>","goals":["فهم أن السرعة مهارة تُدرَّب لا صفة ثابتة","معرفة الشدات المفيدة والشدات غير المفيدة","تنظيم راحة كافية بين جلسات السرعة","فهم مصادر السرعة الفائقة في الميكانيكا","بناء جلسة سرعة واحدة بترتيب صحيح","مقارنة المقاومة والمساعدة بالعدو العادي","معرفة أي طريقة تفيد التسارع","اختيار الأداة بحسب الهدف"],"terms":["زمن التلامس الأرضي","السرعة الفائقة","التدريب بالمقاومة"],"refs":[{"t":"Review: training for elite sprint performance (PMC6872694)","u":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6872694/"},{"t":"Longitudinal effects of resisted and assisted sprint training on sprint kinematics, acceleration, and maximum velocity (PMC11469994)","u":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/"}],"task":"صمم جلسة سرعة واحدة بمسافتين مختلفتين وعدد تكرارات وراحة بينها، واكتب الرقم الذي ستقيسه لتعرف إن كانت الجلسة نجحت."}};
window.TRACKS.forEach(function(t){t.units.forEach(function(u){u.lessons.forEach(function(l,i){var p=P[l.id]; if(!p) return; u.lessons[i]=Object.assign({},l,p); });});});
})();
/* Body OS goals-fix v2: no semantic duplicates in lesson goals, max 8 per lesson */
(function(){try{
var LEAD=/^(التمييز بين|التفريق بين|معرفة أن|فهم أن|معرفة|فهم|قراءة|حساب|ربط|تسجيل|اتباع|تجنب|اختيار|مقارنة|ملاحظة|تحليل|شرح|التعرف على|التعرف المبكر على|استخدام|اتخاذ|قياس|ضبط|إدارة|تطبيق|إقناع|سؤال|مراقبة|مواصلة|وضع|تحديد|بناء|تقدير|تعديل|تمييز|تفريق|حفظ|توزيع|توثيق|تنفيذ|تفسير|تصنيف|وصف|إدراك|تعريف|تتبع|كتابة|ترتيب|الانتباه ل|طلب|تقييم|اختيار|تعداد|تأكيد)\s+/;
var STOP={"في":1,"من":1,"على":1,"أن":1,"إلى":1,"عن":1,"مع":1,"و":1,"ما":1,"هل":1,"أو":1,"بين":1,"عند":1,"هذا":1,"التي":1,"الذي":1,"لا":1,"كل":1,"بعد":1,"قبل":1,"حسب":1,"بحسب":1,"بدل":1,"ثم":1};
var DROP={
"فهم أن الالتزام شرط الأثر":1,"الالتزام بالبرنامج طوال الموسم":1,
"توزيع ثلاثة أنواع على الأسبوع":1,"توزيع الشدة بين سهل ومتوسط وعالٍ":1,"توثيق الدقائق والجهد من 1 إلى 10":1,
"كتابة البرنامج بالعناصر الستة":1,"تقدير المسار الطبيعي بلا علاج":1,"مقارنة أي علاج بالانتظار الواعي":1,
"بناء اختبار عودة متعدد العناصر":1,"فهم أن الجراحة لتسريع العودة بلا دليل قاطع":1,
"فهم أن الالتزام أهم من تعقيد البرنامج":1,"توحيد تطبيق الاختبار":1,"استخدام الأرقام في الإقناع بلا مبالغة":1,
"حفظ فئات الدوحة الخمس":1,"التعرف على العلامات الحمراء التي توقف التدريب":1,"ربط سبب ألم الظهر بالعمر":1,
"معرفة وزن إصابات اليد من كل الإصابات الرياضية":1,"معرفة ما يفعله المدرب في الدقائق الأولى":1,"ربط الإصابة السابقة بأولوية الجرعة":1};
function norm(s){return String(s).replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\u064B-\u0652\u0640]/g,"")}
function toks(s){s=norm(s).replace(LEAD,"");var o={};s.split(/[^\u0600-\u06FFA-Za-z0-9.%]+/).forEach(function(w){if(!w||STOP[w])return;w=w.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3,})/,"");if(w.length>2)o[w]=1});return o}
function nums(s){return (norm(s).match(/[0-9]+(?:[.,][0-9]+)*/g)||[]).map(function(x){return x.replace(/,/g,"")}).filter(function(x){return x.length>1})}
function shared(a,b){var n=0,k;for(k in a)if(b[k])n++;return n}
function wc(s){return String(s).split(/\s+/).length}
function fix(g){var out=[],tk=[],nm=[];
 g.forEach(function(x){if(DROP[x])return;var t=toks(x),n=nums(x),hit=-1;
  for(var i=0;i<out.length&&hit<0;i++){if(n.some(function(v){return nm[i].indexOf(v)>=0})||shared(t,tk[i])>=2)hit=i}
  if(hit<0){out.push(x);tk.push(t);nm.push(n)}
  else if(wc(x)>wc(out[hit])){out[hit]=x;tk[hit]=t;nm[hit]=n}
 });
 if(out.length>8)out=out.slice(0,5).concat(out.slice(out.length-3));
 return out}
(window.TRACKS||[]).forEach(function(t){(t.units||[]).forEach(function(u){(u.lessons||[]).forEach(function(l){if(l&&l.goals&&l.goals.length){var f=fix(l.goals);if(f.length!==l.goals.length)l.goals=f}})})});
}catch(e){}})();

/* v13.47b: لا إنجليزية في الواجهة: «Body Academy» تصبح «أكاديمية الجسم» (اسم التطبيق Body OS يبقى كما اختاره صاحبه). */
(function(){
  var busy=false;
  function fx(){
    if(busy||!document.body) return; busy=true;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while((n=w.nextNode())){ if(n.nodeValue.indexOf("Body Academy")>=0) n.nodeValue=n.nodeValue.split("Body Academy").join("أكاديمية الجسم"); }
    busy=false;
  }
  fx();
  document.addEventListener("DOMContentLoaded",fx);
  window.addEventListener("hashchange",function(){setTimeout(fx,50)});
  window.addEventListener("load",fx);
  new MutationObserver(function(){ if(!busy) setTimeout(fx,0); }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* v13.48: الشريط السفلي: مساحة آمنة أكبر وارتفاع يستوعب السطر كاملًا، ومسافة أسفل المحتوى كي لا يُقطع. */
(function(){
  var s=document.createElement("style");
  s.textContent="nav.tab{padding-bottom:max(env(safe-area-inset-bottom),14px)!important}nav.tab a{min-height:64px!important;padding:8px 2px 6px!important;line-height:1.35!important}nav.tab a span{font-size:.75rem!important;line-height:1.4!important;padding-bottom:2px}main,#app,.wrap{padding-bottom:110px}";
  (document.head||document.documentElement).appendChild(s);
})();

/* v13.48: أيقونات الشريط السفلي SVG داخل التطبيق (لا اعتماد على خط رموز قد يكون ناقصًا). */
(function(){
  var P={
    "#/":'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    "#/academy":'<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7"/><path d="M20 4v14h-7"/>',
    "#/library":'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
    "#/lab":'<circle cx="12" cy="13" r="7.5"/><path d="M12 13V9M9.5 3h5"/>',
    "#/profile":'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'
  };
  function ic(){
    var as=document.querySelectorAll("nav.tab a");
    as.forEach(function(a){
      if(a.getAttribute("data-ic")) return;
      var d=P[a.getAttribute("href")]; if(!d) return;
      var n=a.firstChild; if(n&&n.nodeType===3) a.removeChild(n);
      var w=document.createElement("i"); w.style.cssText="display:block;font-style:normal;line-height:0;margin-bottom:3px";
      w.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
      a.insertBefore(w,a.firstChild); a.setAttribute("data-ic","1");
    });
  }
  ic(); document.addEventListener("DOMContentLoaded",ic); window.addEventListener("load",ic);
})();
