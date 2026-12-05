/* v13.59: تعميق sp2 وnu10 بمصادر مقروءة: PMC3761765 وPMC6843850 وPMC7804888. */
(function(){
window.BO_VERSION="13.59";
var ADD={"sp2": {"goals": [], "terms": [], "refs": [{"t": "Reliability and Validity of a New Test of Change-of-Direction Speed for Field-Based Sports: the Change-of-Direction and Acceleration Test (CODAT) (PMC3761765)", "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3761765/"}], "add": ["<h3>اختبار تغيير الاتجاه: هل يقيس فرقًا صغيرًا فعلًا؟</h3>", "<p>اختيار الاختبار ليس مسألة ذوق. اختبار CODAT (PMC3761765) صُمم لرياضات الملعب: سرعة 5 أمتار، ثم قطع 45 درجة و90 درجة، ثم سرعتان 3 أمتار يمينًا ويسارًا، ثم 10 أمتار خطية. طُبق على 18 لاعب كرة قدم أسترالي، ومتوسط زمنه نحو 6 ثوان.</p>", "<p>الأرقام التي تهم من يقيس: معامل الارتباط داخل الصنف 0.84، ومعامل التباين 3.0%، والخطأ النموذجي 0.19 ثانية. وأصغر تغيير جدير بالاهتمام عند 0.2 من الانحراف المعياري يساوي 0.10 ثانية. أي أن الخطأ أكبر من التغيير الصغير، فالاختبار لا يكشف تحسنًا صغيرًا مهما دقّقت في الرقم. ويكشف التغيرات المتوسطة عند 0.5 من الانحراف المعياري، أي 0.25 ثانية.</p>", "<p>الصدق واضح: ارتباط شبه تام مع اختبار إلينوي للرشاقة (0.92)، وارتباط كبير جدًا مع سرعة 20 مترًا (0.75 إلى 0.76). فالاختبار يقيس تغيير الاتجاه لكنه يشترك كثيرًا مع السرعة الخطية، ومن يريد فصل القدرة على القطع عن السرعة يحتاج حساب الفارق بين زمن الاختبار وزمن العدو المكافئ.</p>"]}, "nu10": {"goals": [], "terms": [], "refs": [{"t": "Prevalence of Low Energy Availability in Competitively Trained Male Endurance Athletes (PMC6843850)", "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6843850/"}, {"t": "Prevalence of Low Energy Availability in Collegiate Women Soccer Athletes (PMC7804888)", "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7804888/"}], "add": ["<h3>انتشار نقص الطاقة: أرقام من الميدان</h3>", "<p>السؤال العملي ليس هل يوجد نقص طاقة، بل كم ينتشر. دراسة على 108 رياضي تحمل في الذكور (PMC6843850) قاست الطاقة المتاحة من سجلات ثلاث أيام: 47.2% في نطاق الخطر عند 30 سعرة أو أقل لكل كيلوغرام من الكتلة الخالية من الدهن، و33.3% في نطاق الخطر المتوسط بين 30 و45، و19.4% فقط بلا خطر. ووجدت الدراسة أن راكبي الدراجات أدنى طاقة متاحة من غيرهم.</p>", "<p>وفي كرة القدم النسائية الجامعية (PMC7804888): أداة الفرز صنّفت 56.3% في نطاق الخطر، بينما السجل الغذائي الفعلي لأربعة أيام وجد 67% تحت الحد. أي أن الأداة الموصى بها قلّلت التقدير في هذه العينة ولم تكن فعالة في تمييز المعرضين.</p>", "<p>الدرس: لا تعتمد على استبيان واحد للحكم. الأرقام تأتي من سجل غذائي مع قياس إنفاق، والانتشار نفسه مرتفع حتى عند من يتدرب بانتظام، فلا تفترض أن الرياضي المنتظم محمي.</p>"]}};
var GLOSS_NEW={};
var HO="<h"+">", H3="<h"+"3>", EH3="</h"+"3>", EH="</h"+">";
function fixH(b){ return b.split(EH).join(EH3).split(HO).join(H3); }
TRACKS.forEach(function(t){t.units.forEach(function(u){u.lessons.forEach(function(l,i){
  var a=ADD[l.id]; var b=String(l.body||"");
  if(a){
    var add=a.add.join("");
    var at=b.indexOf("<p>المصدر");
    b = at>=0 ? b.slice(0,at)+add+b.slice(at) : b+add;
    var terms=(l.terms||[]).slice(); (a.terms||[]).forEach(function(x){if(terms.indexOf(x)<0)terms.push(x)});
    var refs=(l.refs||[]).slice(); (a.refs||[]).forEach(function(r){var has=refs.some(function(q){return (q.u||q.t)===(r.u||r.t)}); if(!has)refs.push(r)});
    var goals=(l.goals||[]).slice(); (a.goals||[]).forEach(function(x){if(goals.indexOf(x)<0)goals.push(x)});
    u.lessons[i]=Object.assign({},l,{body:fixH(b),terms:terms,refs:refs,goals:goals});
  } else if(b.indexOf(HO)>=0){
    u.lessons[i]=Object.assign({},l,{body:fixH(b)});
  }
})})});
(function(){
  var have={}; (window.GLOSS||[]).forEach(function(g){have[g[0]]=1});
  GLOSS_NEW.forEach(function(g){ if(!have[g[0]]){ GLOSS.push(g); have[g[0]]=1; } });
})();
})();

document.write('<script src="d137.js"><\/script>');
