/* v13.62: تعميق sp1 بأرقام تفصيلية من PMC11469994 (مقروء). */
(function(){
window.BO_VERSION="13.62";
var ADD={"sp1": {"goals": [], "terms": [], "refs": [{"t": "Longitudinal effects of resisted and assisted sprint training on sprint kinematics, acceleration, and maximum velocity (PMC11469994)", "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/"}], "add": ["<h3>الأرقام التفصيلية: من تحسّن ومن لم يتحسن</h3>", "<p>تحسّن زمن العشرين مترًا الأولى بالتدريب بالمقاومة جاء بأثر صغير لا كبير: Z = 2.01 وP = 0.04، ومجال الثقة 95% من 0.22 إلى 0.43 لصالح مجموعة التدريب.</p>", "<p>والتدريب بالمساعدة لم يبلغ الدلالة: Z = 1.74 وP = 0.08، فالفرق المحتمل لم يثبت في هذه المراجعة. وفي زمن العشرين مترًا كاملًا لم يفرّق أي من الأسلوبين عن العدو العادي: المقاومة Z = 1.45 وP = 0.15، والمساعدة Z = 1.18 وP = 0.24.</p>", "<p>والسرعة القصوى قيست في 186 مشاركًا فلم يتغير شيء دال مع أي طريقة: Z = 0.06 وP = 0.95 في التحليل الكلي. أما تردد الخطوة فكان للتدريب بالمساعدة أثر متوسط مقداره 0.67، وهو التغيير الحركي الوحيد الواضح في المراجعة.</p>", "<p>الخلاصة العملية: من يريد انطلاقة أولى أسرع يستخدم المقاومة بجرعة محدودة، ومن يريد تردد خطوة أعلى يستخدم المساعدة، ومن يريد سرعة قصوى أعلى لا ينتظر من أي منهما ما لا تعطيه المراجعة.</p>"]}};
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
