/* دفعة الناشئين: دروس بأسلوبنا من صفحتي CDC اللتين قرأناهما فعلًا. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('youth',[
L('yo3','ما الذي يُحتسب نشاطًا للأطفال والمراهقين (CDC)',['حفظ توصية 6 إلى 17 سنة','التفريق بين الهوائي والعضلي والعظمي','مثال لكل نوع'],[
'بحسب CDC يحتاج من هم بين 6 و17 سنة 60 دقيقة نشاطًا على الأقل كل يوم، تشمل نشاطًا هوائيًا متوسطًا أو عاليًا يوميًا، وتمارين تقوية العضلات والعظام 3 أيام أسبوعيًا على الأقل. كثير من الأنشطة تجمع الأنواع الثلاثة. اختبار الحديث ينطبق عليهم: في المتوسط يتكلم الطفل ولا يغني، وفي العالي لا يقول إلا كلمات قليلة.',
['ul',['هوائي متوسط: مشي سريع، ركوب دراجة على أرض شبه مستوية، سباحة، هايكنج.','هوائي عالٍ: جري، دراجة مع مرتفعات، ألعاب مطاردة، نط الحبل، فنون قتالية، كرة قدم وسلة وتنس.','تقوية عضلات: شد الحبل، تمارين وزن الجسم أو أربطة المقاومة، التسلق، بعض اليوغا، وللمراهقين أيضًا أجهزة وأوزان يدوية.','تقوية عظام: نط وقفز ونط الحبل والجري ورياضات القفز وتغيير الاتجاه السريع.']],
'اختر أي نشاط يحبه الطفل ويناسب عمره ومهارته بأمان. للأعمار 3 إلى 5: نشاط طوال اليوم ولعب نشط متنوع.',
'المصدر: CDC، ما الذي يُحتسب للأطفال والمراهقين.'],{task:'جدول أسبوع يحقق 60 دقيقة يوميًا و3 أيام تقوية عضلات وعظام.'}),
L('yo4','فوائد النشاط للأطفال',['معرفة فوائد النشاط الصحية والعقلية'],[
'بحسب CDC (المأخوذ من إرشادات النشاط البدني الأمريكية، الطبعة الثانية) من فوائد النشاط للأطفال:',
['ul',['تحسين الانتباه والذاكرة.','تقليل خطر الاكتئاب.','بناء عضلات قوية وتحمل.','تحسين ضغط الدم واللياقة الهوائية.','المحافظة على مستويات سكر طبيعية.','تقليل خطر أمراض مزمنة منها السكري من النوع الثاني والسمنة.','تقوية العظام وتنظيم الوزن ودهون الجسم.']],
'هذه فوائد عامة على مستوى المجموعات. للطفل الذي لديه حالة صحية استشر طبيبه قبل برنامج جديد.',
'المصدر: CDC، فوائد النشاط البدني للأطفال.'],{task:'اذكر فائدتين تهمان مدرب ناشئين وكيف تشرحهما لولي الأمر.'})],
[{q:'كم يوم تقوية عضلات وعظام أسبوعيًا للأعمار 6 إلى 17 بحسب CDC؟',o:['يوم','3 أيام على الأقل','يومان','لا يلزم'],a:1,why:'3 أيام على الأقل.'},
{q:'أي نشاط يقوي العظام؟',o:['القفز','الجلوس','الاستلقاء','المشاهدة'],a:0,why:'النط والقفز والجري.'}]);
window.SOURCES=window.SOURCES||[];
SOURCES.push({t:'CDC: What Counts for Children and Teens',u:'https://www.cdc.gov/physical-activity-basics/adding-children-adolescents/what-counts.html'},{t:'CDC: Health Benefits of Physical Activity for Children',u:'https://www.cdc.gov/physical-activity-basics/health-benefits/children.html'});
})();

/* دفعة البروتين والنوم والمرونة: دروس بأسلوبنا من صفحات NHS التي قرأناها فعلًا. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('nutrition',[L('nu9','البروتين: مصادره واختياراته',['معرفة وظيفة البروتين','معرفة مصادره الحيوانية والنباتية','اختيارات أصح'],[
'بحسب NHS البروتين موجود في كل خلية ويلزم للنمو والإصلاح. عند الهضم يتحلل إلى أحماض أمينية تبني الجسم منها بروتينات جديدة، بعضها يصنعه الجسم وبعضها لا يأتي إلا من الغذاء.',
['ul',['حيواني: لحوم وأسماك وبيض وألبان.','نباتي: بذور ومكسرات وبقوليات (فاصوليا، عدس، حمص).','البقوليات منخفضة الدهون وغنية بالألياف والبروتين والفيتامينات والمعادن، وغالبًا أرخص من اللحم.','السمك الأبيض بروتين قليل الدهون، والسمك الدهني (سلمون، ماكريل) يعطي أوميغا 3.','الألبان مصدر للبروتين والكالسيوم لكنها قد تكون عالية الدهون والسكر، فاختر الأقل منهما.','قلل اللحوم الحمراء والمصنعة (بيكون، سجق) لأنها قد تحوي دهونًا مشبعة وملحًا كثيرًا.']],
'لا تعطي الصفحتان رقمًا لعدد الجرامات اليومية، ولذلك لا أذكر رقمًا هنا. لا تبدأ نظامًا عالي البروتين أو مكملات دون استشارة مختص، خاصة إن كان لديك مرض كلوي أو حالة صحية.',
'المصدران: NHS، دليل Eatwell، وصفحة البروتين في NHS لندن.'],{task:'اكتب مصدر بروتين نباتي وآخر حيواني في كل وجبة رئيسية اليوم.'})],
[{q:'ما الذي يتكون منه البروتين؟',o:['أحماض أمينية','سكريات','معادن','ألياف'],a:0,why:'الأحماض الأمينية.'},
{q:'أي مصدر نباتي للبروتين تذكره NHS؟',o:['العدس والحمص والفاصوليا','الملح','السكر','الزيوت فقط'],a:0,why:'البقوليات.'}]);
add('recovery',[L('rc4','عادات النوم الجيد (Sleep hygiene)',['تطبيق ست نصائح عملية للنوم'],[
'تعرض NHS (Every Mind Matters) نصائح مبسطة لتحسين النوم:',
['ul',['روتين نوم منتظم: نم واستيقظ في أوقات متقاربة حتى في الإجازة.','استرخِ قبل النوم، وتجنب الهاتف والشاشات قبل ساعة لأن الضوء الأزرق قد يصعّب النوم.','أدر القلق: اكتب همومك أو قائمة مهام الغد قبل النوم.','الأكل والشرب: الوجبات الكبيرة قرب النوم والكافيين والكحول والنيكوتين قد تفسد النوم. تجنب الكحول والنيكوتين قبل النوم بساعة إلى ساعتين.','غرفة هادئة ومظلمة وباردة.','لا تفرض النوم: إن بقيت مستيقظًا نحو 20 دقيقة فقم لنشاط هادئ ثم عد حين تنعس.']],
'النشاط البدني المنتظم يحسّن النوم أيضًا، لكن بعض الناس يتأثر نومهم بالتمرين قرب وقت النوم، فتمرّن أبكر في هذه الحالة.',
'إن استمرت مشكلة النوم فاستشر طبيبًا.',
'المصدر: NHS Every Mind Matters، كيف تنام أسرع وأفضل.'],{task:'اختر عادتين من الست وطبقهما أسبوعًا.'})],
[{q:'متى تنصح NHS بالقيام من السرير إن لم تنم؟',o:['بعد نحو 20 دقيقة','فور الاستلقاء','بعد 5 ساعات','أبدًا'],a:0,why:'بعد نحو 20 دقيقة.'}]);
add('mobility',[L('mo5','تمارين مرونة منزلية بسيطة',['تنفيذ أربعة تمارين مرونة','معرفة التكرار والتكرار الأسبوعي'],[
'تقترح NHS تمارين لطيفة في المنزل، مرتين أسبوعيًا على الأقل، وتُدمج مع تمارين الجلوس والتوازن والقوة. ارتدِ ملابس مريحة وزد التكرارات تدريجيًا.',
['ul',['دوران الرقبة: اجلس معتدلًا، أدر رأسك نحو كتفك بقدر ما يريحك، ثبّت 5 ثوانٍ، 3 مرات لكل جهة.','تمدد الرقبة: أمسك كتفك لأسفل بيدك المقابلة وأمِل الرأس للجانب الآخر، ثبّت 5 ثوانٍ، 3 مرات لكل جهة.','الانحناء الجانبي: قف وقدماك بعرض الورك، ازلق ذراعك على جانب جسمك بقدر ما يريحك مع شعور بتمدد في الورك المقابل، ثبّت ثانيتين، 3 مرات لكل جهة.','تمدد السمانة: يداك على الحائط، ساق خلفية مستقيمة وكعبها على الأرض، 3 مرات لكل ساق.']],
'لا تتجاوز حدود الراحة. استشر مختصًا إن كانت لديك إصابة.',
'المصدر: NHS، تمارين المرونة.'],{task:'نفّذ التمارين الأربعة مرتين هذا الأسبوع.'})],
[{q:'كم مرة أسبوعيًا على الأقل تنصح NHS بتمارين المرونة المنزلية؟',o:['مرتين','مرة شهريًا','يوميًا 3 ساعات','لا تنصح'],a:0,why:'مرتين على الأقل.'}]);
window.SOURCES=window.SOURCES||[];
SOURCES.push({t:'NHS: The Eatwell Guide',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/'},{t:'NHS (London): Protein',u:'https://www.myhealthlondon.nhs.uk/be-healthier/nutrition-hub/protein/'},{t:'NHS Every Mind Matters: Fall asleep faster and sleep better',u:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/'},{t:'NHS: Flexibility exercises',u:'https://www.nhs.uk/live-well/exercise/flexibility-exercises/'});
})();

/* دفعة القياسات والبرامج والناشئين: ملخصات بأسلوبنا من مصادر قرأناها فعلًا. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('testing',[L('te3','أي الاختبارات الميدانية صالحة؟ ما تقوله المراجعات',['معرفة الاختبارات ذات الصلاحية القوية','معرفة حدود اختبار الجلوس والوصول','الحذر عند التفسير'],[
'راجع باحثون 101 دراسة أصلية (50 منها عالية الجودة) عن صلاحية الاختبارات الميدانية للبالغين من 19 إلى 64 سنة بلا أمراض معروفة. النتائج بحسب الملخص:',
['ul',['أدلة قوية على صلاحية اختبارات تقدير اللياقة الهوائية: الجري المكوكي 20 م، 1.5 ميل، الجري/المشي 12 دقيقة، خطوة YMCA، مشي 2 كم، ومشي 6 دقائق.','قوة القبضة صالحة لقياس أقصى قوة ثابتة لليد.','اختبار Biering-Sørensen صالح لتحمل عضلات الورك والظهر.','اختبار الجلوس والوصول ونسخه واختبار لمس الأصابع غير صالحة لتقييم مرونة الفخذ الخلفية وأسفل الظهر.']],
'مراجعة ثانية للجدوى والأمان وجدت أن مشي 2 كم هو الاختبار الوحيد بأدلة قوية على الأمان للبالغين، وأن الأدلة مجتمعة (الصلاحية والموثوقية والجدوى والأمان) محدودة للبالغين.',
'معنى هذا لك: استخدم الاختبارات لمقارنة نفسك مع نفسك، ولا تحكم بها على صحتك، واجعل الأمان أولًا.',
'المصادر: مراجعتان منهجيتان في PMC: PMC8397016 وPMC11759754.'],{task:'اختر اختبارًا واحدًا صالحًا من القائمة وسجله مرة كل 4 أسابيع.'})],
[{q:'أي اختبار غير صالح لتقييم مرونة الفخذ الخلفية بحسب المراجعة؟',o:['الجلوس والوصول','قوة القبضة','مشي 6 دقائق','الجري المكوكي'],a:0,why:'وجدت المراجعة أنه غير صالح لذلك.'}]);
add('programming',[L('pr3','إطار FITT-VP لوصف البرنامج',['تحليل برنامج بستة عناصر','تطبيقها على برنامجك'],[
'يذكر ACSM أن البرامج تُبنى عادة بتعديل عناصر إطار FITT-VP: التكرار (Frequency)، الشدة (Intensity)، الزمن (Time)، النوع (Type)، الحجم (Volume)، النمط (Pattern)، التدرج (Progression).',
['ul',['التكرار: كم يوم أسبوعيًا (الإرشادات العامة تقول يومين فأكثر للمقاومة).','الشدة: الحمل أو الجهد، مثل النسبة من أقصى تكرار واحد أو سلّم الجهد.','الزمن والحجم: مدة الحصة وعدد المجموعات والتكرارات.','النوع: أي تمرين ولأي عضلات.','النمط: ترتيب الأيام والراحة.','التدرج: كيف ترفع الحمل بمرور الأسابيع.']],
'مثال تعليمي: اكتب برنامجك في ست خانات بحسب العناصر، ثم راجع هل كل عنصر محدد بوضوح. الملخص يقول أيضًا إن مجموعات ثلاث أو أقل وحصتين أسبوعيًا وتمارين رئيسية في بداية الحصة ارتبطت بتحسن القوة.',
'المصدر: ACSM Position Stand، PMC12965823.'],{task:'أعد كتابة برنامجك الحالي بعناصر FITT-VP الستة.'})],
[{q:'ما معنى حرف P الثاني في FITT-VP؟',o:['التدرج (Progression)','السرعة','البروتين','الوضعية'],a:0,why:'VP: الحجم والنمط والتدرج، وكلمة Progression هي آخر العناصر.'}]);
add('youth',[L('yo5','توصيات WHO للأطفال والمراهقين',['حفظ توصيات WHO 2020 للأعمار 5 إلى 17','فهم تعديل "متوسط 60 دقيقة"','الحد من الجلوس والشاشات'],[
'بحسب إرشادات منظمة الصحة العالمية 2020 للأعمار 5 إلى 17:',
['ul',['متوسط 60 دقيقة يوميًا على الأقل من نشاط متوسط إلى عالٍ، أغلبه هوائي، على مدار الأسبوع.','أنشطة عالية الشدة وأنشطة تقوي العضلات والعظام 3 أيام أسبوعيًا على الأقل.','قلل الجلوس، خاصة وقت الشاشات الترفيهي.']],
'عدّلت WHO صياغة 60 دقيقة لتكون «متوسطًا» على مدار الأسبوع وليست حدًا أدنى لكل يوم، لأن الأدلة اعتمدت متوسطًا. وتقول الإرشادات: أي نشاط أفضل من لا شيء، وابدأ بكميات صغيرة وزد التكرار والشدة والمدة تدريجيًا.',
'درجة اليقين: متوسطة لفوائد اللياقة والقلب والعظام والمعرفة، ومنخفضة لوزن الجسم ولمخاطر النشاط الموصى به.',
'المصدر: WHO Guidelines on Physical Activity and Sedentary Behaviour (NCBI Bookshelf NBK566046).'],{task:'احسب متوسط دقائق نشاط أسبوعك واقسمه على 7.'})],
[{q:'كيف عدّلت WHO صياغة الستين دقيقة؟',o:['حد أدنى لكل يوم','متوسط على مدار الأسبوع','ثلاثون دقيقة','ساعتان'],a:1,why:'متوسط 60 دقيقة يوميًا خلال الأسبوع.'}]);
window.SOURCES=window.SOURCES||[];
SOURCES.push({t:'Criterion-Related Validity of Field-Based Fitness Tests in Adults (PMC)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8397016/'},{t:'Feasibility and Safety of Field-Based Physical Fitness Tests (PMC)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11759754/'},{t:'WHO Guidelines on Physical Activity and Sedentary Behaviour: Recommendations',u:'https://www.ncbi.nlm.nih.gov/books/NBK566046/'});
})();

/* دفعة الميكانيكا والسرعة والاستشفاء: ملخصات بأسلوبنا من صفحات قرأناها فعلًا. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
const AP='OpenStax: Anatomy and Physiology 2e';
add('biomechanics',[
L('bm3','العضلة المحركة والمضادة والمساندة',['تعريف agonist وantagonist وsynergist وfixator','فهم الأصل والارتكاز'],[
'لتحريك العظم يجب أن تتصل العضلة بجزء ثابت من الهيكل. الطرف المتحرك المتصل بالعظم الذي يُسحب يسمى الارتكاز (Insertion)، والطرف المتصل بالعظم الثابت يسمى الأصل (Origin).',
['ul',['العضلة الرئيسية في الحركة تسمى المحرك الرئيسي (Agonist)، مثل ذات الرأسين في ثني الساعد.','العضلة المساندة (Synergist) تساعد المحرك الرئيسي، مثل العضدية. وقد تكون مثبتة (Fixator) تثبت العظم الذي ينشأ منه المحرك.','العضلة المضادة (Antagonist) لها فعل معاكس، وتحافظ على وضعية الجسم وتتحكم في الحركات السريعة.']],
'أزواج: ذات الرأسين تثني الساعد وثلاثية الرؤوس تمدّه. الفخذ الخلفية تثني الركبة والرباعية الأمامية تمدّها. وتنعكس الأدوار حين تنعكس الحركة.',
'يذكر الكتاب أيضًا أن الإحماء والإطالة يزيدان تدفق الدم للعضلات، وأن غيابهما قد يجعل الألياف أو الوتر عرضة للتمزق.',
'المصدر: '+AP+'، القسم 11.1.'],{task:'حدد المحرك الرئيسي والمضاد في أول ثلاثة تمارين من برنامجك.'}),
L('bm4','قوى العضلات والمفاصل',['فهم أن العضلة تبذل قوة أكبر من الحمل الخارجي','فهم أهمية قرب اتصال العضلة من المفصل'],[
'بحسب كتاب College Physics: العضلات لا تستطيع إلا الانقباض، ولذلك تأتي في أزواج: ذات الرأسين تثني الطرف وثلاثية الرؤوس تفرده.',
'معظم العضلات تتصل بالعظم عبر أوتار قريبة من المفاصل، فتكون الميزة الميكانيكية للنظام أقل بكثير من 1. النتيجة أن العضلات تبذل داخل الجسم قوى أكبر بكثير من القوى التي تطبقها الأطراف على الخارج، فهي أقوى مما نتخيل.',
'ربط تعليمي منا: هذا يفسر لماذا يحتاج حمل خفيف نسبيًا في اليد إلى شد كبير من العضلة، ولماذا تحتاج المفاصل والأوتار إلى تدرج وإحماء.',
'المصدر: OpenStax College Physics 2e، القسم 9.6 (قرأت المقدمة والفكرة العامة فقط، دون الأمثلة الحسابية).'],{task:'ارسم ذراعك كرافعة: المحور الكوع، وحدد موضع اتصال العضلة.'}),
L('bm5','الاتزان ومركز الثقل',['تعريف أنواع الاتزان','فهم دور قاعدة الدعم'],[
'تذكر OpenStax ثلاثة أنواع من الاتزان: مستقر (يعود النظام عند إزاحته)، وغير مستقر (يبتعد أكثر)، ومحايد. الشخص الواقف في اتزان مستقر لكنه يصبح غير مستقر لإزاحات جانبية صغيرة نسبيًا.',
'النقطة الحرجة هي حين لا يعود مركز الثقل فوق قاعدة الدعم. شرطا الاتزان: القوة الخارجية الصافية صفر، والعزم الصافي صفر.',
['ul',['وسّع القاعدة لتزيد الثبات.','اخفض مركز الثقل بثني الركبتين.','في تمارين الوقوف على قدم واحدة تقل قاعدة الدعم فتصعب.']],
'المصدر: OpenStax College Physics 2e، القسم 9.3. النصائح العملية ربط تعليمي منا.'],{task:'قف على قدم واحدة 30 ثانية ثم على قدمين متقاربتين، ولاحظ الفرق.'})],
[{q:'العضلة التي لها فعل معاكس للمحرك الرئيسي تسمى:',o:['Synergist','Antagonist','Fixator','Origin'],a:1,why:'Antagonist.'},
{q:'متى يفقد الشخص اتزانه؟',o:['حين يخرج مركز الثقل عن قاعدة الدعم','حين يتنفس','حين يغمض عينيه فقط','أبدًا'],a:0,why:'عندما لا يكون مركز الثقل فوق القاعدة.'}]);
add('speed',[L('sp4','ما تقوله المراجعات عن الجري المقاوم والبلايومترك',['فهم الجري المقاوم','فهم نتائج مراجعة البلايومترك'],[
'مراجعة منهجية بتحليل تجميعي على 21 دراسة (4 أسابيع فأكثر) قارنت الجري المقاوم (أثقال، مظلات، صعود) والمساعد (سحب، نزول) والمشترك بالجري العادي. الاستنتاجات:',
['ul',['الجري المقاوم وحده ارتبط بتحسن معنوي في زمن 10 م (التسارع).','لم تظهر فروق معنوية في زمن 20 م أو السرعة القصوى أو الميكانيكا بين الأنواع.','هناك تأثيرات متوسطة داخل المجموعات تدل على أن أنواع التدريب قد تفيد أجزاء مختلفة من الجري.']],
'ومراجعة شاملة (Umbrella) لـ 29 تحليلًا تجميعيًا عن البلايومترك خلصت إلى أنه يحسّن أغلب مؤشرات اللياقة والأداء، مع تحذير: معظم التحليلات لم تضم مجموعة ضابطة، فتُفسَّر النتائج بحذر.',
'تنبيه: الدراسات على رياضيين ومشاركين في تجارب، وليست وصفة لك.',
'المصدران: PMC11469994 وPMC9832201.'],{task:'سجّل زمن 10 م وزمن 30 م في مختبر الاختبارات وقارنهما بعد 6 أسابيع.'})],
[{q:'أي نوع جري ارتبط بتحسن معنوي في زمن 10 م؟',o:['المقاوم','المساعد','العادي فقط','لا شيء'],a:0,why:'الجري المقاوم.'}]);
add('recovery',[L('rc5','الاستشفاء بين حصص المقاومة',['ربط الحجم والفشل العضلي بحاجة الاستشفاء','البدء بحجم قليل ومراقبة الاستشفاء'],[
'راجع باحثون 24 دراسة عن الاستشفاء بين حصص تدريب المقاومة. الخلاصة بحسب الملخص:',
['ul',['التدريب حتى الفشل العضلي قد يطيل زمن الاستشفاء ويضعف الأداء، لكنه قد يناسب إن استُخدم بحساب وبوجود استشفاء كافٍ بين الحصص المتشابهة.','الأحجام الأعلى ترفع الحاجة للاستشفاء، خاصة مع الفشل.','استجابات الأفراد متباينة، فيقترح الملخص البدء بحجم أقل ومراقبة الاستشفاء وزيادة الحجم تدريجيًا عند اللزوم.','التمارين التي تركز على الجزء السفلي من الجسم، والمتعددة المفاصل، وذات التجنيد الأكبر، والانقباضات اللامركزية، ووضع العضلة المطولة قد تحتاج استشفاء أطول.']],
'للنوم عادات عملية في rc4 ومرجع النوم الموصى به في rc3.',
'المصدر: مراجعة The Importance of Recovery in Resistance Training Microcycle Construction (PMC11057610).'],{task:'سجّل الإحساس بالتعب قبل كل حصة من 0 إلى 10 لأسبوعين.'})],
[{q:'ما الاقتراح عند عدم اليقين بحجم التدريب بحسب المراجعة؟',o:['البدء بحجم أقل ومراقبة الاستشفاء','أعلى حجم ممكن','لا راحة','الفشل دائمًا'],a:0,why:'ابدأ أقل وراقب.'}]);
window.SOURCES=window.SOURCES||[];
SOURCES.push({t:'OpenStax A&P 2e: 11.1 Interactions of Skeletal Muscles and Lever Systems',u:'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems'},{t:'OpenStax College Physics 2e: 9.6 Forces and Torques in Muscles and Joints',u:'https://openstax.org/books/college-physics-2e/pages/9-6-forces-and-torques-in-muscles-and-joints'},{t:'OpenStax College Physics 2e: 9.3 Stability',u:'https://openstax.org/books/college-physics-2e/pages/9-3-stability'},{t:'Resisted and Assisted Sprint Training meta-analysis (PMC)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/'},{t:'Effects of Plyometric Training on Physical Performance: An Umbrella Review (PMC)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9832201/'},{t:'The Importance of Recovery in Resistance Training Microcycle Construction (PMC)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11057610/'});
})();

/* دفعة مستويات الدليل: كل اختبار في المختبر عليه الآن وسم لمستوى دليله ومصدره. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('testing',[L('te4','مستويات الدليل: كيف نقرأ قوة المصدر',['التمييز بين قوي ومحدود وضعيف','فهم الفرق بين الارتباط والصلاحية','قراءة وسوم الاختبارات في المختبر'],[
'ليست كل المصادر بقوة واحدة. في المراجعات المنهجية تُجمع الدراسات ثم تُقيَّم جودتها، ويُبنى الحكم على عدد الدراسات وجودتها. في مراجعة صلاحية الاختبارات الميدانية (PMC8397016) صُنّفت الأدلة إلى مستويات، منها: قوي عندما تتفق دراسات عالية الجودة، ومحدود عندما تدعمها دراسة واحدة، وضعيف أو معدوم عندما لا توجد دراسة عالية الجودة أصلًا.',
['ul',['قوي: دراسات عالية الجودة متعددة تتفق، مثل صلاحية الجري/المشي 12 دقيقة لتقدير اللياقة الهوائية.','محدود: دراسة واحدة تدعم الاستخدام، مثل اختبار الجسر الأمامي (البلانك) واختبار Sargent للقفز.','ضعيف: لا توجد دراسة عالية الجودة، مثل اختبارات السرعة والرشاقة والتوازن الميدانية.','وقد تجد المراجعة دليلًا قويًا على أن اختبارًا غير صالح، كما حدث مع الجلوس والوصول لمرونة الفخذ الخلفية.']],
'انتبه أيضًا للفرق بين نوعين من الدليل: دراسة رصدية تجد ارتباطًا (مثل ارتباط أداء البوش أب بصحة القلب في رجال الإطفاء) لا تثبت أن الاختبار يقيس بدقة، بل أن الرقم يرتبط بشيء آخر. أما دراسة الصلاحية فتقارن الاختبار بقياس مرجعي مباشر. لهذا وسمنا البوش أب «ضعيف كقياس» رغم أن دراسته مثيرة للاهتمام.',
'في مختبر الاختبارات داخل التطبيق تجد الآن على كل اختبار وسمًا صريحًا: قوي أو محدود أو ضعيف أو بروتوكول موثّق (طريقة قياس من جهة رسمية وليست دراسة صلاحية) أو «ما لقيتش دراسة». أي اختبار مهما كان مستوى دليله يبقى مفيدًا لمقارنة نفسك عبر الزمن إذا ثبّت شروطه.',
'المصادر: PMC8397016 (صلاحية الاختبارات الميدانية للبالغين)، PMC11759754 (الجدوى والأمان)، PMC6484614 (البوش أب والقلب).'],{task:'افتح المختبر واقرأ وسم الدليل على ثلاثة اختبارات، ورتّبها من الأقوى إلى الأضعف.'})],
[{q:'ماذا يعني وسم «محدود» على اختبار؟',o:['دراسة واحدة تدعم استخدامه','دراسات كثيرة قوية','لا يوجد أي دليل','الاختبار ممنوع'],a:0,why:'محدود يعني أن دراسة واحدة تدعمه، فيُستخدم بحذر.'},
 {q:'دراسة وجدت ارتباطًا بين أداء اختبار وصحة القلب. هل هذا يثبت صلاحية الاختبار؟',o:['لا، الارتباط لا يثبت الصلاحية','نعم دائمًا','نعم إذا كانت العينة كبيرة','نعم إذا نُشرت في مجلة'],a:0,why:'الارتباط الرصدي لا يساوي صلاحية القياس أمام مرجع مباشر.'}]);
})();

/* دفعة التنفس والإرشادات العمرية: من OpenStax 22.6 وWHO 2020 وNHS - كلها صفحات قُرئت فعلًا. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('physiology',[L('ph8','التنفس أثناء التمرين وعند الارتفاعات',['التمييز بين فرط التهوية الطبيعي وفرط التنفس المرضي','فهم لماذا يزيد التنفس مع بداية التمرين','معرفة تأثير الارتفاع والتأقلم معه'],[
'فرط التهوية (Hyperpnea) هو زيادة عمق التنفس ومعدله لتلبية حاجة الخلايا للأكسجين، كما يحدث في التمرين، دون تغيير كبير في مستويات الأكسجين وثاني أكسيد الكربون بالدم. يختلف هذا عن فرط التنفس المرضي (Hyperventilation) الذي يزيد التهوية بغض النظر عن حاجة الخلايا فيخفض ثاني أكسيد الكربون ويرفع قلوية الدم.',
'المفاجأة التي يذكرها الكتاب: زيادة التهوية مع بداية التمرين تحدث قبل أن ينخفض الأكسجين في العضلات، فهي مدفوعة أساسًا بعوامل عصبية: القرار الواعي بالتمرين، وتنشيط الخلايا العصبية الحركية المغذية للعضلات، ومنبهات المستقبلات الحسية العميقة في العضلات والمفاصل والأوتار. ولذلك تنخفض التهوية فور توقف التمرين عندما تزول هذه المنبهات العصبية.',
'عند الارتفاعات ينخفض الضغط الجوي فينخفض الضغط الجزئي للأكسجين رغم بقاء نسبته 21 بالمئة، فيقل تشبع الهيموغلوبين (نحو 67 بالمئة عند 19000 قدم مقابل 98 بالمئة عند مستوى البحر). يعوّض الجسم بإطلاق نسبة أكبر من الأكسجين للأنسجة وبزيادة مادة BPG في كريات الدم الحمراء.',
'داء المرتفعات الحاد (AMS) قد يحدث فوق 2400 متر تقريبًا: غثيان وقيء وإرهاق ودوار وارتباك وتسارع النبض ونزيف أنف، وفي الحالات الشديدة وذمة رئوية أو دماغية. العلاج الوحيد هو النزول، والوقاية بالصعود التدريجي وشرب الماء. مع التأقلم المزمن تفرز الكلى هرمون EPO فيزيد عدد كريات الدم الحمراء والهيموغلوبين فيتحسن حمل الأكسجين رغم قلة تشبعه.',
'المصدر: OpenStax Anatomy and Physiology 2e، قسم 22.6 (Modifications in Respiratory Functions).'],{task:'راقب تنفسك في أول دقيقة من الإحماء: هل بدأ يزيد قبل أن تشعر بالتعب؟ سجل ملاحظتك.'})],
[{q:'ما الذي يدفع زيادة التهوية في بداية التمرين قبل نقص الأكسجين؟',o:['عوامل عصبية: قرار التمرين والعصبونات الحركية والمستقبلات الحسية','نقص الأكسجين في الدم','ارتفاع حرارة الجسم','نقص الجلوكوز'],a:0,why:'الكتاب يذكر أن التهوية تزيد قبل نقص الأكسجين بدافع عصبي.'},
 {q:'ما العلاج الأساسي لداء المرتفعات الحاد؟',o:['النزول إلى ارتفاع أقل','شرب القهوة','التنفس السريع','الراحة في نفس الارتفاع'],a:0,why:'العلاج الوحيد هو النزول، والوقاية بالصعود التدريجي.'}]);
add('training-science',[L('ts5','إرشادات WHO للبالغين 18–64 (2020)',['حفظ أرقام التوصيات الأسبوعية','فهم مستويات قوة التوصية','تطبيق «بعض النشاط أفضل من لا شيء»'],[
'توصيات منظمة الصحة العالمية 2020 للبالغين من 18 إلى 64 سنة:',
['ul',['150 إلى 300 دقيقة أسبوعيًا من نشاط هوائي متوسط الشدة، أو 75 إلى 150 دقيقة عالي الشدة، أو مزيج مكافئ (توصية قوية بيقين متوسط).','أنشطة تقوية عضلية بشدة متوسطة فأكثر لكل المجموعات العضلية الكبرى يومين أسبوعيًا على الأقل (توصية قوية بيقين متوسط).','يمكن تجاوز 300 دقيقة متوسطة أو 150 عالية لفوائد إضافية (توصية مشروطة بيقين متوسط).']],
'الفوائد الموثقة عند البالغين تشمل انخفاض الوفيات العامة والقلبية الوعائية، وخفض حدوث ارتفاع الضغط والسكري النوع الثاني وبعض السرطانات، وتحسن الصحة النفسية والمعرفية والنوم. ويذكر الدليل أن أي مستوى وأي شدة من النشاط، حتى الخفيف، ارتبطت بانخفاض خطر الوفاة مقارنة بأقل الناس نشاطًا.',
'قواعد عملية من نفس المصدر: بعض النشاط أفضل من لا شيء؛ وإن لم تبلغ التوصيات فأي نشاط ينفعك؛ ابدأ بكميات صغيرة وزد التكرار والشدة والمدة تدريجيًا. ويذكر الدليل أن مخاطر الأحداث الضارة منخفضة جدًا مع الشدة المتوسطة والتدرج البطيء.',
'المصدر: WHO Guidelines on Physical Activity and Sedentary Behaviour 2020 (NCBI Bookshelf NBK566046)، قسم التوصيات للبالغين.'],{task:'احسب دقائق نشاطك الأسبوعية الحالية وقارنها بالنطاق 150–300.'})],
[{q:'كم دقيقة نشاط متوسط الشدة توصي WHO البالغين أسبوعيًا؟',o:['150–300 دقيقة','30 دقيقة فقط','500 دقيقة','60 دقيقة يوميًا إلزامًا'],a:0,why:'150–300 متوسطة أو 75–150 عالية أو مزيج مكافئ.'}]);
add('training-science',[L('ts6','إرشادات النشاط لكبار السن 65+ (NHS)',['معرفة توصيات 65+','فهم دور التوازن والمرونة في الوقاية من السقوط','تطبيق قاعدة تقليل الجلوس'],[
'بحسب صفحة NHS لإرشادات كبار السن (65 سنة فأكثر): نشاط بدني يومي ولو خفيفًا؛ أنشطة تحسّن القوة والتوازن والمرونة يومين أسبوعيًا على الأقل؛ 150 دقيقة متوسطة الشدة أسبوعيًا أو 75 دقيقة عالية لمن اعتاد النشاط أو مزيج منهما؛ وتقليل فترات الجلوس والاستلقاء وتقطيع الطويل منها بنشاط.',
'النشاط الخفيف يحسب أيضًا: المشي البطيء، التحرك في البيت، الوقوف، الأعمال المنزلية. ولمعرفة الشدة المتوسطة عمليًا: تقدر أن تتكلم لكن لا أن تغني، أما العالية فلا تستطيع قول أكثر من كلمات دون التوقف لالتقاط النفس.',
'لمن سقط من قبل أو يخاف السقوط، تمارين القوة والتوازن والمرونة تحديدًا تجعله أقوى وأكثر ثقة على قدميه. وتنصح الصفحة باستشارة الطبيب أولًا إذا كان الشخص لم يتمرن منذ فترة أو لديه حالات صحية.',
'تنبيه: هذه إرشادات هيئة الصحة البريطانية لعموم السكان هناك، وليست وصفة فردية؛ حالتك الصحية وبلدك قد يغيّران ما يناسبك.',
'المصدر: NHS: Physical activity guidelines for older adults.'],{task:'إن كان في أسرتك من تجاوز 65: ناقش معه فكرة «يومان للقوة والتوازن» أسبوعيًا.'})],
[{q:'ما الذي يميز توصيات 65+ عن البالغين الأصغر؟',o:['إضافة أنشطة التوازن والمرونة مع القوة يومين أسبوعيًا','لا يحتاجون نشاطًا أسبوعيًا','300 دقيقة إلزامية','المشي فقط'],a:0,why:'تضيف NHS التركيز على القوة والتوازن والمرونة يومين على الأقل.'}]);
window.SOURCES=window.SOURCES||[];
SOURCES.push({t:'OpenStax Anatomy and Physiology 2e: 22.6 Modifications in Respiratory Functions',u:'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-6-modifications-in-respiratory-functions'},{t:'NHS: Physical activity guidelines for older adults',u:'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/'});
})();

/* دفعة التوثيق والنوم ونقص الطاقة: درسان جديدان + إضافة مراجع مقروءة فعلًا لدروس قديمة كانت بلا نسبة. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
add('recovery',[L('rc6','النوم والأداء الرياضي',['معرفة كم ينام الرياضيون فعلًا','فهم أثر نقص النوم على الأداء والإصابة','تطبيق توصية اللجنة الأولمبية للنوم'],[
'تراجع دراسة في طب النوم (نُشرت في Sleep Medicine Clinics) أدلة النوم عند الرياضيين. النتيجة المكررة: الرياضيون ينامون أقل وكفاءة نومهم أدنى من غير الرياضيين. في قياسات بالأكتيغراف بلغ متوسط نوم الرياضيين نحو 6.5 ساعة ليلًا، وفي عينة أكبر أفاد 39.1 بالمئة منهم بنوم أقل من 7 ساعات.',
'يؤثر نقص النوم على الأداء بعدة طرق موثقة في المراجعة: انخفاض أزمنة العدو ودقة الإرسال في التنس والقوة الثابتة، وتراجع المسافة المقطوعة في الجري دون الأقصى، وارتفاع الإحساس بالجهد لنفس التمرين. الجهود الطويلة نسبيًا (كالجري) تتأثر بالحرمان الكامل أكثر من الجهود القصوى القصيرة (كرفع الأثقال).',
'العلاقة بالإصابة مباشرة: أدلة متزايدة على أن النوم السيئ مؤشر جيد للإصابات ومنها الارتجاج، والرياضيون النائمون أقل من 7 ساعات ليلًا يؤدون أسوأ في اختبارات ما بعد الارتجاج، واستمرار اضطراب النوم بعد الارتجاج ينبئ بتعافٍ أطول. وتنبّه المراجعة أن رياضي القوة والاحتكاك أصحاب الأجسام الضخمة أكثر عرضة لانقطاع النفس الانسدادي النومي.',
'تعتبر اللجنة الأولمبية الدولية صحة النوم عنصرًا أساسيًا في الأداء والصحة النفسية للرياضي، وتعرف كفايته بما لا يقل عن 7 ساعات للبالغ مع انتظام التوقيت وجودة النوم وغياب الاضطرابات. أي: النوم ليس رفاهية خارج التدريب، بل جزء منه.',
'المصدر: Sleep and Athletic Performance (مراجعة في Sleep Medicine Clinics، PMC9960533).'],{task:'سجل ساعات نومك أسبوعًا كاملًا في صفحة الاستشفاء وقارن متوسطك بسبع ساعات.'})],
[{q:'كم ساعة ينام الرياضيون في المتوسط بحسب قياسات الأكتيغراف في المراجعة؟',o:['نحو 6.5 ساعة','9 ساعات','8.5 ساعة','5 ساعات'],a:0,why:'المتوسط الموثق نحو 6.5 ساعة، و39.1 بالمئة ينامون أقل من 7.'},
 {q:'ماذا يحدث للإحساس بالجهد بعد تقييد النوم؟',o:['يرتفع لنفس التمرين','ينخفض','لا يتغير','يزول'],a:0,why:'نقص النوم يرفع الإحساس بالجهد.'}]);
add('nutrition',[L('nu10','نقص الطاقة المتاحة (RED-S)',['تعريف الطاقة المتاحة','معرفة أثر النقص المزمن على الجسم','تطبيق التزود قبل التمرين وبعده'],[
'متلازمة نقص الطاقة المتاحة في الرياضة (RED-S) تحدث عندما لا يأكل الشخص ما يكفي لتغطية تمرينه ووظائف جسمه معًا: الطاقة المتاحة = الطاقة الداخلة ناقص طاقة التمرين. وقد يحدث النقص دون قصد مع زيادة التدريب.',
'عند استمرار النقص يبدأ الجسم بتوفير الطاقة بإبطاء أو إيقاف وظائف غير ضرورية للبقاء الفوري: الهرمونات، صحة العظام، المناعة، المزاج، صحة الأمعاء، والأداء الرياضي نفسه. تخيل الأمر كتشغيل هاتف على بطارية منخفضة دائمًا.',
'الوقاية عملية: ابدأ التمرين مزودًا بوجبة أو سناك غني بالكربوهيدرات (توست بالمربى، موز، شوفان)، وعوّض مباشرة بعد التمرين بوجبة أو سناك يجمع بروتينًا وكربوهيدرات (زبادي مع فواكه، جبن على توست)، وكل في مواعيد منتظمة.',
'التشخيص والعلاج يحتاجان مختصين، فإن لاحظت إرهاقًا مستمرًا أو تراجع أداء أو توقف دورة شهرية فهذه إشارات تستحق مراجعة طبيب أو أخصائي تغذية رياضية، لا مزيدًا من الحمية.',
'المصدر: دليل مريض RED-S من مستشفيات جامعة أكسفورد (NHS).'],{task:'خطط وجبة ما قبل تمرين الغد وبعده: كربوهيدرات قبل، وبروتين مع كربوهيدرات بعد.'})],
[{q:'ما تعريف الطاقة المتاحة؟',o:['الطاقة الداخلة ناقص طاقة التمرين','مجموع السعرات اليومية','طاقة التمرين فقط','سعرات البروتين'],a:0,why:'الطاقة المتاحة = المدخول ناقص ما صرفه التمرين.'}]);
/* توثيق الدروس القديمة بمراجع قُرئت فعلًا */
const R=(id,refs)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l){l.refs=(l.refs||[]).concat(refs)}}))};
const OS='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
R('an1',[{t:'OpenStax A&P 2e: 11.1 Interactions of Skeletal Muscles',u:OS+'11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems'}]);
R('an2',[{t:'OpenStax A&P 2e: 9.5 Types of Body Movements',u:OS+'9-5-types-of-body-movements'}]);
R('an3',[{t:'OpenStax A&P 2e: 7.3 The Vertebral Column',u:OS+'7-3-the-vertebral-column'}]);
R('ph1',[{t:'OpenStax A&P 2e: 10.3 Muscle Fiber Contraction and Relaxation',u:OS+'10-3-muscle-fiber-contraction-and-relaxation'}]);
R('ph2',[{t:'OpenStax A&P 2e: 10.5 Types of Muscle Fibers',u:OS+'10-5-types-of-muscle-fibers'}]);
R('ph3',[{t:'OpenStax A&P 2e: 19.4 Cardiac Physiology',u:OS+'19-4-cardiac-physiology'},{t:'CDC: How to Measure Physical Activity Intensity',u:'https://www.cdc.gov/physical-activity-basics/measuring/index.html'}]);
const ACSM={t:'ACSM Position Stand: Resistance Training Prescription (Overview of Reviews)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/'};
R('st1',[ACSM]);R('st3',[ACSM]);R('ts2',[ACSM]);R('ts3',[ACSM]);
R('nu1',[{t:'NHS: The Eatwell Guide',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/'},{t:'NHS: Starchy foods and carbohydrates',u:'https://www.nhs.uk/live-well/eat-well/food-types/starchy-foods-and-carbohydrates/'}]);
R('nu2',[{t:'NHS: Water, drinks and nutrition',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/'},{t:'دليل RED-S (NHS أكسفورد): التزود قبل التمرين وبعده',u:'https://www.ouh.nhs.uk/media/0f2nd3pe/115727energy.pdf'}]);
R('nu3',[{t:'NHS: Vitamin D',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/'},{t:'NHS: Iron',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/iron/'}]);
/* ملاحظة صدق لدرس التدوير: المراجعة الحديثة لم تجد أثرًا ثابتًا للتدوير */
TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id==='ts3');if(l&&l.body.indexOf('لم تجد أثرًا ثابتًا')<0){l.body+='<p>ملاحظة تحديث من مراجعة ACSM الحديثة (137 مراجعة منهجية): التدوير كمتغير لم يؤثر بثبات على نتائج التدريب في المراجعات المشمولة، فالأهم هو التدرج في الحمل والحجم. يبقى تنظيم الصعب والسهل مفيدًا عمليًا، لكن الدليل عليه ليس قاطعًا.</p>'}}));
window.SOURCES=window.SOURCES||[];
const have=new Set(SOURCES.map(s=>s.u));
[{t:'Sleep and Athletic Performance (PMC9960533)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9960533/'},{t:'Relative Energy Deficiency in Sport (RED-S) - Oxford University Hospitals NHS',u:'https://www.ouh.nhs.uk/media/0f2nd3pe/115727energy.pdf'},{t:'OpenStax A&P 2e: 9.5 Types of Body Movements',u:OS+'9-5-types-of-body-movements'},{t:'OpenStax A&P 2e: 7.3 The Vertebral Column',u:OS+'7-3-the-vertebral-column'},{t:'OpenStax A&P 2e: 19.4 Cardiac Physiology',u:OS+'19-4-cardiac-physiology'},{t:'NHS: Water, drinks and nutrition',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/'},{t:'NHS: Vitamin D',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/'},{t:'NHS: Iron',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/iron/'}].forEach(s=>{if(!have.has(s.u))SOURCES.push(s)});
})();

/* دفعة المراجعة الشاملة: مصطلحات ناقصة في المسرد + إكمال توثيق دروس مصادرها مقروءة. */
(function(){
/* 36 مصطلحًا كانت الدروس تشير إليها دون وجودها في المسرد */

/* توثيق دروس مصادرها مقروءة فعلًا في هذه الجلسة */
const R=(id,refs)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l){l.refs=(l.refs||[]).concat(refs)}}))};
R('ph8',[{t:'OpenStax A&P 2e: 22.6 Modifications in Respiratory Functions',u:'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-6-modifications-in-respiratory-functions'}]);
R('ts5',[{t:'WHO Guidelines on Physical Activity 2020 (NBK566046)',u:'https://www.ncbi.nlm.nih.gov/books/NBK566046/'}]);
R('ts6',[{t:'NHS: Physical activity guidelines for older adults',u:'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/'}]);
R('te3',[{t:'Validity of field-based fitness tests (PMC8397016)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8397016/'},{t:'Feasibility and safety of field-based tests (PMC11759754)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11759754/'}]);
R('te4',[{t:'Validity of field-based fitness tests (PMC8397016)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8397016/'},{t:'Feasibility and safety (PMC11759754)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11759754/'},{t:'Push-up capacity and cardiovascular events (PMC6484614)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6484614/'}]);
R('yo5',[{t:'WHO Guidelines on Physical Activity 2020 (NBK566046)',u:'https://www.ncbi.nlm.nih.gov/books/NBK566046/'}]);
R('pr3',[{t:'ACSM Position Stand: Resistance Training Prescription',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/'}]);
R('rc6',[{t:'Sleep and Athletic Performance (PMC9960533)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9960533/'}]);
R('nu10',[{t:'RED-S patient guide - Oxford University Hospitals NHS',u:'https://www.ouh.nhs.uk/media/0f2nd3pe/115727energy.pdf'}]);
})();

/* v2.6: توثيق الدروس الـ56 الناقصة وتوسيع الـ29 درسًا القصيرة، كلها من مصادر مقروءة فعلًا. */
(function(){
const R=(id,refs)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l){l.refs=(l.refs||[]).concat(refs)}}))};
const X=(id,mark,paras)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l&&!l.body.includes(mark)){l.body+='<hr>'+paras}}))};
const OS='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const CP='https://openstax.org/books/college-physics-2e/pages/';

/* ==== 1) توثيق الدروس الناقصة (كل مرجع مقروء) ==== */
R('an4',[{t:'OpenStax A&P 2e: 10.6 Exercise and Muscle Performance',u:OS+'10-6-exercise-and-muscle-performance'},{t:'ACSM: Resistance Training Prescription - Overview of Reviews (PMC12965823)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/'}]);
R('an5',[{t:'OpenStax A&P 2e: 10.5 Types of Muscle Fibers',u:OS+'10-5-types-of-muscle-fibers'}]);
R('an6',[{t:'OpenStax A&P 2e: 9.5 Types of Body Movements',u:OS+'9-5-types-of-body-movements'}]);
R('an7',[{t:'OpenStax A&P 2e: 7.3 The Vertebral Column',u:OS+'7-3-the-vertebral-column'}]);
R('an8',[{t:'OpenStax A&P 2e: 6.6 Exercise, Nutrition, Hormones, and Bone Tissue',u:OS+'6-6-exercise-nutrition-hormones-and-bone-tissue'}]);
R('ph4',[{t:'OpenStax A&P 2e: 10.3 Muscle Fiber Contraction and Relaxation',u:OS+'10-3-muscle-fiber-contraction-and-relaxation'}]);
R('ph5',[{t:'OpenStax A&P 2e: 19.4 Cardiac Physiology',u:OS+'19-4-cardiac-physiology'}]);
R('ph6',[{t:'OpenStax A&P 2e: 10.6 Exercise and Muscle Performance',u:OS+'10-6-exercise-and-muscle-performance'}]);
R('ph7',[{t:'OpenStax A&P 2e: 22.3 The Process of Breathing',u:OS+'22-3-the-process-of-breathing'}]);
R('ts4',[{t:'ACSM: Resistance Training Prescription - Overview of Reviews (PMC12965823)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/'}]);
R('fc1',[{t:'CDC: Adult Activity Overview',u:'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html'}]);
R('fc2',[{t:'Validity of field-based fitness tests (PMC8397016)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8397016/'}]);
R('fc3',[{t:'WHO: Physical activity fact sheet',u:'https://www.who.int/news-room/fact-sheets/detail/physical-activity'},{t:'CDC: Adult Activity Overview',u:'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html'}]);
R('st4',[{t:'NHS: How to improve your strength and flexibility',u:'https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/'},{t:'CDC: What counts as physical activity (adults)',u:'https://www.cdc.gov/physical-activity-basics/adding-adults/what-counts.html'}]);
R('st5',[{t:'OpenStax A&P 2e: 10.6 Exercise and Muscle Performance',u:OS+'10-6-exercise-and-muscle-performance'}]);
R('en2',[{t:'WHO Guidelines on Physical Activity 2020 (NBK566046)',u:'https://www.ncbi.nlm.nih.gov/books/NBK566046/'}]);
R('en3',[{t:'CDC: Measuring Physical Activity Intensity',u:'https://www.cdc.gov/physical-activity-basics/measuring/index.html'}]);
R('sp1',[{t:'Resisted and Assisted Sprint Training: Systematic Review and Meta-analysis (PMC11469994)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/'}]);
R('sp2',[{t:'Effect of Training Forms on Change of Direction Ability (PMC6923302)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6923302/'}]);
R('sp3',[{t:'Effect of Training Forms on Change of Direction Ability (PMC6923302)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6923302/'}]);
R('sp4',[{t:'Resisted and Assisted Sprint Training (PMC11469994)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/'},{t:'Flywheel training systematic review (PMC9832201)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9832201/'}]);
R('mo1',[{t:'NHS: Flexibility exercises',u:'https://www.nhs.uk/live-well/exercise/flexibility-exercises/'}]);
R('mo2',[{t:'NHS: How to warm up before exercising',u:'https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/'}]);
R('mo3',[{t:'NHS: How to stretch after exercising',u:'https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/how-to-stretch-after-exercising/'}]);
R('mo4',[{t:'NHS: Flexibility exercises',u:'https://www.nhs.uk/live-well/exercise/flexibility-exercises/'}]);
R('mo5',[{t:'NHS: Flexibility exercises',u:'https://www.nhs.uk/live-well/exercise/flexibility-exercises/'}]);
R('bm1',[{t:'OpenStax College Physics 2e: 9.5 Simple Machines',u:CP+'9-5-simple-machines'}]);
R('bm2',[{t:'OpenStax College Physics 2e: 9.5 Simple Machines',u:CP+'9-5-simple-machines'}]);
R('bm3',[{t:'OpenStax A&P 2e: 11.1 Interactions of Skeletal Muscles and Lever Systems',u:OS+'11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems'}]);
R('bm4',[{t:'OpenStax College Physics 2e: 9.6 Forces and Torques in Muscles and Joints',u:CP+'9-6-forces-and-torques-in-muscles-and-joints'}]);
R('bm5',[{t:'OpenStax College Physics 2e: 9.3 Stability',u:CP+'9-3-stability'}]);
R('nu4',[{t:'NHS: Water, drinks and hydration',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/'}]);
R('nu5',[{t:'NHS: The Eatwell Guide',u:'https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/'},{t:'NHS: Eight tips for healthy eating',u:'https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/eight-tips-for-healthy-eating/'}]);
R('nu6',[{t:'NHS: Starchy foods and carbohydrates',u:'https://www.nhs.uk/live-well/eat-well/food-types/starchy-foods-and-carbohydrates/'}]);
R('nu7',[{t:'NHS: Fat - the facts',u:'https://www.nhs.uk/live-well/eat-well/food-types/different-fats-nutrition/'}]);
R('nu8',[{t:'NHS: Iron',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/iron/'},{t:'NHS: Vitamin D',u:'https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/'}]);
R('nu9',[{t:'MyHealth London NHS: Protein',u:'https://www.myhealthlondon.nhs.uk/be-healthier/nutrition-hub/protein/'}]);
R('rc2',[{t:'The Importance of Recovery in Resistance Training Microcycle Construction (PMC11057610)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11057610/'}]);
R('rc3',[{t:'CDC: About Sleep',u:'https://www.cdc.gov/sleep/about/index.html'},{t:'NHS Every Mind Matters: How to fall asleep faster',u:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/'}]);
R('rc4',[{t:'NHS Every Mind Matters: How to fall asleep faster',u:'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/'}]);
R('rc5',[{t:'Recovery in Resistance Training Microcycle Construction (PMC11057610)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11057610/'}]);
R('in1',[{t:'Prevention of Injuries and Overuse in Sports (كتاب من مكتبتك على Google Drive)'}]);
R('in2',[{t:'NHS: Sprains and strains',u:'https://www.nhs.uk/conditions/sprains-and-strains/'}]);
R('in3',[{t:'NHS: How to warm up before exercising',u:'https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/'}]);
R('in4',[{t:'NHS: Sprains and strains',u:'https://www.nhs.uk/conditions/sprains-and-strains/'}]);
R('in5',[{t:'NHS: Shin splints',u:'https://www.nhs.uk/conditions/shin-splints/'}]);
R('in6',[{t:'NHS: Knee pain and other running injuries',u:'https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/'}]);
R('te1',[{t:'Validity of field-based fitness tests (PMC8397016)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8397016/'}]);
R('te2',[{t:'CDC: Measuring Physical Activity Intensity',u:'https://www.cdc.gov/physical-activity-basics/measuring/index.html'}]);
R('yo1',[{t:"NSCA's Essentials of Training Special Populations - Chapter 11 (كتاب من مكتبتك على Google Drive)"},{t:'NHS: Physical activity guidelines for children and young people',u:'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-children-and-young-people/'}]);
R('yo2',[{t:'NHS: Physical activity guidelines for children and young people',u:'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-children-and-young-people/'},{t:'CDC: Health benefits of physical activity for children',u:'https://www.cdc.gov/physical-activity-basics/health-benefits/children.html'}]);
R('yo3',[{t:'CDC: What counts for children and adolescents',u:'https://www.cdc.gov/physical-activity-basics/adding-children-adolescents/what-counts.html'}]);
R('yo4',[{t:"NSCA's Essentials of Training Special Populations - Chapter 11 (كتاب من مكتبتك على Google Drive)"},{t:'WHO Guidelines on Physical Activity 2020 (NBK566046)',u:'https://www.ncbi.nlm.nih.gov/books/NBK566046/'}]);
R('pr1',[{t:'ACSM: Resistance Training Prescription - Overview of Reviews (PMC12965823)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/'}]);
R('pr2',[{t:'CDC: Adult Activity Overview',u:'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html'},{t:'NHS: Physical activity guidelines for adults 19-64',u:'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-for-adults-aged-19-to-64/'}]);

/* ==== 2) توسيع الدروس القصيرة الـ29 (فقرات من مصادر مقروءة) ==== */
X('an4','مراجعة ACSM الشاملة','<p>وجدت مراجعة ACSM الحديثة (نظرة شاملة على 137 مراجعة وأكثر من 30 ألف مشارك) أن تدريب المقاومة يحسّن القوة والحجم العضلي والقدرة الانفجارية، وأن التضخم يزداد بوضوح مع حجم تدريب أعلى (10 مجموعات أسبوعية أو أكثر لكل عضلة مقارنة بأقل من 5).</p>');
X('an8','الإجهاد الميكانيكي على العظام','<p>يوضح OpenStax (6.6) أن الإجهاد الميكانيكي يحفّز ترسيب الأملاح المعدنية وألياف الكولاجين في العظم، وأن غيابه (كما لدى رواد الفضاء الذين يفقدون نحو 1-2% من كتلة عظامهم شهريًا) يضعفه. لذلك يمتلك من يتمرنون بانتظام عظامًا أسمك. الوقاية من هشاشة العظام تبدأ مبكرًا: غذاء كافٍ من الكالسيوم وفيتامين د مع تمارين حاملة للوزن لبناء أقصى كتلة عظمية قبل سن الثلاثين تقريبًا.</p>');
X('fc1','توصيات CDC للبالغين','<p>بحسب CDC يحتاج البالغون 150 دقيقة أسبوعيًا على الأقل من نشاط هوائي متوسط الشدة (أو 75 دقيقة عالي الشدة) مع تمارين تقوية عضلية يومين أسبوعيًا أو أكثر. الفوائد الموثقة تشمل تحسين صحة القلب والدماغ والنوم وتقليل خطر أمراض مزمنة.</p>');
X('fc2','دليل الاختبارات الميدانية','<p>بحسب مراجعة منهجية لاختبارات اللياقة الميدانية (PMC8397016) تُستخدم اختبارات السرعة والرشاقة والتوازن والتوافق على نطاق واسع، لكن الأدلة عالية الجودة على صدق بعضها محدودة؛ لذا اختر اختبارًا موثقًا وثبّت ظروفه عند المقارنة بين محاولاتك.</p>');
X('fc3','فوائد النشاط البدني الموثقة','<p>تذكر منظمة الصحة العالمية أن النشاط البدني المنتظم يقلل خطر أمراض القلب والسكري من النوع الثاني وبعض السرطانات والاكتئاب، وأن أي قدر من النشاط أفضل من لا شيء. وبحسب CDC يكفي للبالغين 150 دقيقة أسبوعيًا من نشاط متوسط الشدة مع يومين من تمارين القوة.</p>');
X('st3','تفاصيل التدرج من ACSM','<p>في مراجعة ACSM الشاملة: لزيادة القوة القصوى يُنصح بأحمال 80% من التكرار الأقصى فأكثر، بمجموعتين إلى ثلاث لكل تمرين وجلستين أسبوعيًا على الأقل، مع التدرج في الحمل كلما تحسنت القدرة.</p><p>تبني البرامج عادة على إطار FITT-VP (التواتر، الشدة، الزمن، النوع، الحجم، النمط، التدرج). وفي المقارنات بين الوصفات المختلفة أثّرت في القوة إيجابًا: تواتر الجلسات والحمل والحجم وترتيب التمارين، بينما لم يؤثر التدريب حتى الفشل أو الاختيار بين الأجهزة والأوزان الحرة.</p>');
X('en1','قياس الشدة عمليًا','<p>بحسب CDC: في الشدة المتوسطة تستطيع الكلام دون الغناء، وفي العالية لا تقول أكثر من كلمات قليلة قبل أن تلتقط نفسك. وعلى مقياس الجهد المُدرَك من 0 إلى 10، المتوسطة 5-6 والعالية تبدأ من 7-8.</p>');
X('en2','دليل WHO على المتقطع','<p>في إرشادات WHO 2020 وجدت مراجعة شاملة أن التدريب المتقطع عالي الشدة (HIIT) له أثر نافع معتدل على اللياقة القلبية التنفسية مقارنة بالتدريب المستمر متوسط الشدة (SMD = 0.51)، مع ملاحظة أن الأدلة ما زالت تتراكم.</p>');
X('sp1','نتائج مراجعة السبرينت','<p>مراجعة منهجية مع تحليل إحصائي (21 دراسة، PMC11469994) وجدت أن تدريب السبرينت بالمقاومة هو الوحيد الذي حسّن تسارع أول 10 أمتار بشكل دال (انخفاض دال في زمن 10 أمتار)، بينما لم تُظهر الطرق الأخرى تفوقًا دالًا على الجري العادي في زمن 20 مترًا أو السرعة القصوى. التدريب المدمج (صعود/نزول منحدر) بدا الأنسب لتحسين السرعة القصوى، والتدريب المُعان لزيادة تردد الخطوة.</p>');
X('sp2','نتائج مراجعة تغيير الاتجاه','<p>مراجعة منهجية (74 دراسة، 1652 مشاركًا، PMC6923302) فحصت أثر أنواع التدريب المختلفة (بليومترك، قوة، سبرينت، تدريب تغيير اتجاه محدد، أو دمجها) على قدرة تغيير الاتجاه. الخلاصة: كل الأنواع حسّنت الأداء بدرجات متفاوتة من أحجام أثر صغيرة إلى كبيرة، دون إجماع واضح على نوع واحد مثالي؛ لذا ادمج أكثر من نوع في برنامجك.</p>');
X('mo1','إرشادات NHS للمرونة','<p>تنصح NHS بأداء تمارين المرونة مرتين أسبوعيًا على الأقل، بحركات هادئة داخل نطاق مريح، والزيادة التدريجية في عدد التكرارات مع الوقت. ارتدِ ملابس مريحة ولا تدفع المفصل إلى ألم.</p>');
X('mo4','إرشادات NHS للمرونة','<p>تنصح NHS بأداء تمارين المرونة مرتين أسبوعيًا على الأقل ودمجها مع تمارين القوة والتوازن، مع البدء بلطف والزيادة التدريجية في التكرارات.</p><p>مثال من صفحة NHS: تدوير الرقبة — اجلس معتدلًا والكتفان منخفضان، أدر رأسك ببطء نحو كتفك الأيسر بقدر ما يريحك وثبّت 5 ثوانٍ ثم عد، وكرر على الجهة اليمنى، بمعدل 3 تدويرات لكل جهة.</p>');
X('bm1','الميزة الميكانيكية','<p>في فيزياء OpenStax (9.5): الآلة البسيطة تضاعف القوة المطبقة غالبًا على حساب المسافة، والميزة الميكانيكية (MA) هي نسبة القوة الناتجة إلى القوة الداخلة. في الرافعة تعتمد الميزة على أطوال ذراعي القوة والمقاومة حول نقطة الارتكاز؛ فكلما طال ذراع القوة قلّت القوة اللازمة.</p>');
X('bm4','قوى العضلات أضخم مما تظن','<p>يوضح OpenStax College Physics (9.6) أن معظم العضلات الهيكلية تبذل داخل الجسم قوى أكبر بكثير من القوة التي يطبقها الطرف على العالم الخارجي، لأن الأوتار تتصل بالعظام قريبًا من المفاصل فتكون الميزة الميكانيكية أقل من واحد. العضلات تنقبض فقط، لذلك تعمل في أزواج (قابضة/باسطة) مثل العضدية ذات الرأسين والثلاثية.</p>');
X('bm5','الاتزان المستقر وغير المستقر','<p>بحسب OpenStax College Physics (9.3): الجسم في اتزان مستقر إذا أحدث إزاحته قوة أو عزمًا يعيدانه لوضعه (كرة في قاع وعاء)، وغير مستقر إذا أبعدته إزاحة صغيرة عن وضعه (كرة فوق قمة تل). كلما انخفض مركز الجاذبية واتسعت قاعدة الارتكاز زادت الاستقرارية.</p>');
X('nu2','سوائل الجسم بحسب NHS','<p>توضح NHS أن الماء خيار صحي ورخيص للترطيب، وأن المشروبات الأخرى وبعض السوائل في الطعام تُحتسب ضمن مدخولك اليومي من السوائل. انتبه لعلامات العطش ولون البول الغامق كمؤشر على الحاجة للشرب.</p>');
X('nu3','فيتامين د والحديد بحسب NHS','<p>بحسب NHS: فيتامين د ينظم الكالسيوم والفوسفات الضروريين لصحة العظام والأسنان والعضلات، ونقصه يسبب كساح الأطفال وآلام العظام عند البالغين؛ وتنصح الحكومة البريطانية بمكمل يومي في الخريف والشتاء (هذه توصية بريطانية تتعلق بقلة الشمس هناك، وفي مصر التعرض للشمس متاح أكثر). أما الحديد فضروري لتكوين خلايا الدم الحمراء التي تحمل الأكسجين، ونقصه يسبب فقر الدم؛ مصادره الجيدة: اللحوم الحمراء والبقول والمكسرات والفواكه المجففة والحبوب المدعمة، ويحتاج الرجل البالغ 8.7 ملغ يوميًا.</p>');
X('nu4','الماء والترطيب بحسب NHS','<p>توضح NHS أن الماء خيار صحي ورخيص للترطيب، وأن المشروبات الأخرى وسوائل الطعام تُحتسب أيضًا. راقب علامات الجفاف مثل البول الداكن.</p>');
X('nu5','طبق Eatwell بحسب NHS','<p>بحسب دليل Eatwell: الفواكه والخضروات ينبغي أن تشكل أكثر من ثلث طعامنا اليومي قليلًا، بهدف 5 حصص متنوعة على الأقل يوميًا، وهي مصدر جيد للفيتامينات والمعادن والألياف.</p>');
X('rc1','ساعات النوم الموصى بها بحسب CDC','<p>بحسب CDC تتغير الحاجة للنوم مع العمر: طالب المدرسة (6-12 سنة) 9-12 ساعة، والمراهق (13-17 سنة) 8-10 ساعات، والبالغ (18-60 سنة) 7 ساعات فأكثر كل ليلة.</p>');
X('rc2','الاستشفاء داخل الأسبوع التدريبي','<p>مراجعة (PMC11057610) عن بناء الدورة الأسبوعية لتدريب المقاومة: التدريب حتى الفشل قد يطيل زمن الاستشفاء ويضعف الأداء لاحقًا، فاستخدمه باستراتيجية مع كفاية من الراحة بين جلسات العضلات نفسها. الأحجام الكبيرة ترفع متطلبات الاستشفاء؛ ابدأ بحجم أقل وراقب استشفاءك ثم زد تدريجيًا. التمارين السفلية والمركبة واللامركزية تحتاج عادة زمن استشفاء أطول.</p>');
X('rc3','ساعات النوم بحسب العمر','<p>جدول CDC الكامل: طفل الحضانة (3-5 سنوات) 10-13 ساعة، طالب المدرسة (6-12) 9-12، المراهق (13-17) 8-10، البالغ (18-60) 7 ساعات فأكثر، ومن 61-64 سنة 7-9 ساعات، ومن هم 65 فأكثر 7-8 ساعات. وتذكر CDC أن كفاية النوم تساعد على تقليل المرض والحفاظ على وزن صحي وتحسين المزاج وصحة القلب وتقليل خطر السكري من النوع الثاني وارتفاع الضغط.</p><p>من نصائح NHS (Every Mind Matters) للنوم الأفضل: حافظ على روتين نوم منتظم حتى في إجازاتك، واسترخِ قبل النوم، وتجنب الهواتف والأجهزة اللوحية والحواسيب لمدة ساعة قبل النوم لأن ضوء الشاشات الأزرق يصعّب النوم.</p>');
X('in1','مغلف الوظيفة والتدريب العصبي العضلي','<p>من كتاب Prevention of Injuries and Overuse in Sports: نموذج «مغلف الوظيفة» لـ Dye يصف أربع مناطق لتحميل الأنسجة: الحمل ضمن قدرة الأنسجة يحافظ عليها ويطورها، وتجاوزه المتكرر يسبب إصابات الإفراط. كما تُظهر الأدلة (تحليل Hubsche وآخرين لسبع دراسات عالية الجودة) أن التدريب العصبي العضلي الوقائي يقلل وقوع الإصابات لدى الرياضيين المراهقين وصغار البالغين في الرياضات المحورية (كرة القدم وكرة السلة وغيرهما).</p>');
X('in2','متى تطلب مساعدة طبية','<p>بحسب NHS في صفحة الالتواءات والشد: اطلب مساعدة عاجلة إذا لم تستطع تحميل الطرف أو كان شكله مشوهًا أو شعرت بتنميل، وراجع طبيبًا إذا لم يتحسن الألم خلال أيام أو كان شديدًا؛ فقد تحتاج أشعة سينية.</p>');
X('in3','روتين إحماء NHS','<p>تقترح NHS روتين إحماء لا يقل عن 6 دقائق يبدأ بالمشي في المكان 3 دقائق ثم حركات كعب وقرفصاء جزئية ورفع ركب، لرفع حرارة الجسم وتجهيز المفاصل. ملاحظة من كتاب NSCA للفئات الخاصة (فصل الناشئين): الإطالة الساكنة مباشرة قبل التمرين قد تؤثر سلبًا في الأداء ولا تثبت فائدة دالة في منع الإصابة؛ فخففها قبل الجهد واجعلها بعده.</p>');
X('te1','الصدق والثبات','<p>بحسب مراجعة اختبارات اللياقة الميدانية (PMC8397016): الصدق (Validity) يعني أن الاختبار يقيس فعلًا الصفة المقصودة، والثبات (Reliability) يعني تطابق النتائج عند التكرار في الظروف نفسها. المراجعة وجدت أدلة قوية على صدق بعض الاختبارات ومحدودة لأخرى؛ لذلك وحّد ظروف اختبارك دائمًا.</p>');
X('te2','مقياس الجهد المُدرَك RPE','<p>بحسب CDC يُقاس الجهد على مقياس من 0 إلى 10: 0 جهد الجلوس و10 أقصى جهد ممكن. الشدة المتوسطة 5-6 والعالية تبدأ من 7-8. سجّل قراءتك بعد كل اختبار لتتابع تطورك.</p><p>انتبه أن الشدة نسبية: نشاط يعد عالي الشدة لشخص متوسط اللياقة قد يكون متوسطًا فقط لشخص عالي اللياقة، لذلك قِس جهدك أنت ولا تعتمد على جهد غيرك (CDC). من أمثلة CDC للمتوسطة: المشي السريع وقيادة الدراجة الهادئة، وللعالية: الجري والسباحة السريعة.</p>');
X('yo4','إرشادات NSCA لتدريب الناشئين','<p>من كتاب NSCA لتدريب الفئات الخاصة (الفصل 11): الأنشطة الهوائية وألعاب المهارات يوميًا بشدة متوسطة إلى عالية لما لا يقل عن 60 دقيقة؛ تدريب المقاومة 2-3 مرات أسبوعيًا يبدأ بحمل خفيف (40-60% من التكرار الأقصى) على تمارين متنوعة ثم يرتفع مع إتقان التقنية، لمدة 20-40 دقيقة؛ تمارين المرونة 2-3 مرات أسبوعيًا لمدة 5-10 دقائق. ويلاحظ الكتاب أن مكاسب اللياقة الهوائية من التدريب عند الأطفال (نحو 5-10%) أقل منها عند الأكبر سنًا لأن التكيفات تعتمد على النضج، وأن مكاسب القوة النسبية قد تصل لنحو 30% في البرامج القصيرة المصممة جيدًا بإشراف مؤهل.</p>');
X('pr2','إطار CDC/NHS للبالغين','<p>اجعل برنامجك يحقق حدًا أدنى موثقًا: 150 دقيقة أسبوعيًا من نشاط هوائي متوسط الشدة (أو 75 عالي الشدة) موزعة على الأسبوع، مع تمارين قوة تشمل العضلات الكبرى يومين أسبوعيًا على الأقل (CDC وNHS للبالغين 19-64).</p>');

/* ==== 3) إضافة المصادر الجديدة لقائمة المصادر ==== */
window.SOURCES=window.SOURCES||[];
const have=new Set(SOURCES.map(s=>s.u||s.t));
[{t:'OpenStax A&P 2e: 6.6 Exercise, Nutrition, Hormones, and Bone Tissue',u:OS+'6-6-exercise-nutrition-hormones-and-bone-tissue'},
{t:'OpenStax A&P 2e: 10.5 Types of Muscle Fibers',u:OS+'10-5-types-of-muscle-fibers'},
{t:'OpenStax A&P 2e: 10.6 Exercise and Muscle Performance',u:OS+'10-6-exercise-and-muscle-performance'},
{t:'OpenStax A&P 2e: 22.3 The Process of Breathing',u:OS+'22-3-the-process-of-breathing'},
{t:'Resisted and Assisted Sprint Training: Systematic Review (PMC11469994)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11469994/'},
{t:'Effect of Training Forms on Change of Direction Ability (PMC6923302)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6923302/'},
{t:'Recovery in Resistance Training Microcycle Construction (PMC11057610)',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11057610/'},
{t:'Prevention of Injuries and Overuse in Sports (كتاب من مكتبة المستخدم على Google Drive)'},
{t:"NSCA's Essentials of Training Special Populations (كتاب من مكتبة المستخدم على Google Drive)"}].forEach(s=>{if(!have.has(s.u||s.t))SOURCES.push(s)});
})();

/* v2.7: توثيق آخر درس بلا مرجع (st2) من مصادر مقروءة: كتاب NSCA (بروتوكول الإحماء لقياس 1RM) وصفحة NHS للقوة. */
(function(){
const R=(id,refs)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l){l.refs=(l.refs||[]).concat(refs)}}))};
const X=(id,mark,paras)=>{TRACKS.forEach(t=>t.units.forEach(u=>{const l=u.lessons.find(x=>x.id===id);if(l&&!l.body.includes(mark)){l.body+='<hr>'+paras}}))};
R('st2',[{t:"NSCA's Essentials of Training Special Populations - بروتوكول اختبار 1RM (كتاب من مكتبتك على Google Drive)"},{t:'NHS: How to improve your strength and flexibility',u:'https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/'}]);
X('st2','بروتوكول الإحماء الموثق','<p>يصف كتاب NSCA لتدريب الفئات الخاصة بروتوكول الإحماء لاختبار التكرار الأقصى: ابدأ بإحماء خاص بالتمرين من 5-10 تكرارات بحمل خفيف إلى متوسط، ثم مجموعتين إحماء أثقل على الأقل من 2-5 تكرارات بنحو 60-80% من الحد الأقصى التقديري، مع زيادة الحمل تدريجيًا بأسلوب متحفظ وراحة 2-4 دقائق بين المحاولات ووجود مساعد (Spotter)، ولا يُقبل التكرار إلا بتقنية سليمة دون مساعدة. وبحسب NHS لتمارين القوة: اعمل حتى يصعب إتمام تكرار آخر دون مساعدة، بهدف 8-12 تكرارًا للمجموعة ومجموعتين على الأقل (وثلاث لمزيد من الفائدة).</p>');
})();

/* v2.8: أربعة دروس جديدة من كتاب NSCA (الفصلان 11 و12 وبروتوكول الجلوس والوصول من الفصل 2) — مصادر مقروءة فعلًا من مكتبة المستخدم. */
(function(){
const L=window.LS;
const add=(tid,lessons,quiz)=>{const t=TRACKS.find(x=>x.id===tid);const u=t.units[0];lessons.forEach(l=>u.lessons.push(l));(quiz||[]).forEach(q=>u.quiz.push(q));};
const NSCA="NSCA's Essentials of Training Special Populations (كتاب من مكتبتك على Google Drive)";

add('training-science',[
L('ts7','تدريب القوة لكبار السن: الإرشادات الموثقة',['معرفة جرعة تدريب المقاومة الموصى بها لكبار السن','فهم كيفية التدرج الآمن في الحمل','تطبيق قاعدة الزيادة 5 بالمئة'],[
'يقدم كتاب NSCA لتدريب الفئات الخاصة (الفصل 12) إرشادات واضحة لتدريب المقاومة لكبار السن: التدريب يومين أو ثلاثة أيام غير متتالية أسبوعيًا، والبدء بمجموعة واحدة لكل تمرين ثم الزيادة عند الرغبة مع راحة 2-3 دقائق بين المجموعات في البروتوكولات متعددة المجموعات.',
'التكرارات: البدء بـ 10 إلى 15 تكرارًا، ثم الانتقال تدريجيًا إلى تكرارات أقل بأحمال أثقل عند الرغبة (مثل 8-12 تكرارًا أو 4-8). الحمل: البدء بنسبة 40 إلى 60 بالمئة من أقصى تكرار واحد، والتقدم إلى 60-70 بالمئة لأداء 10-15 تكرارًا، ويمكن لاحقًا الانتقال إلى 70-80 بالمئة (8-12 تكرارًا) أو 80-90 بالمئة (4-8 تكرارات).',
'قاعدة التدرج: عندما تستطيع إكمال الحد الأعلى لعدد التكرارات بتقنية سليمة، زد المقاومة بنحو 5 بالمئة فقط. هذه القاعدة البسيطة تحمي من القفزات الكبيرة في الحمل.',
'المصدر: NSCA Essentials of Training Special Populations، الفصل 12 (كبار السن) — كتاب من مكتبتك على Drive.'],
{task:'صمم جلسة قوة لشخص فوق الستين من عائلتك: 8 تمارين، مجموعة واحدة، 10-15 تكرارًا، بأحمال خفيفة.',terms:['أقصى تكرار واحد','التدرج'],refs:[{t:NSCA}]}),
L('ts8','العضلات والتقدم في السن: لماذا تدريب المقاومة؟',['فهم علاقة فقدان العضلات بالصحة','معرفة أثر تدريب المقاومة على كتلة العضل والأيض','إدراك أن الفائدة تأتي في كل الأعمار'],[
'يرتبط فقدان العضلات مع التقدم في السن (ساركوبينيا) ارتباطًا وثيقًا بفقدان العظام، وقد يزيد خطر السكري من النوع الثاني وأمراض القلب؛ فالنسيج العضلي هو الموقع الرئيس للتخلص من الجلوكوز والدهون الثلاثية في الجسم، بحسب الفصل 12 من كتاب NSCA.',
'الخبر الجيد: تدريب المقاومة المنتظم يبطئ فقدان العضلات في كل الأعمار. في دراسة ضمت أكثر من 1600 مشارك (21-80 سنة)، أنتجت عشرة أسابيع من تدريب المقاومة القياسي (مجموعة واحدة من 12 تمرينًا على أجهزة، يومين أو ثلاثة أسبوعيًا) زيادة متوسطة 1.4 كغ في الوزن العضلي، وكانت الاستجابة متشابهة في كل الفئات العمرية من العشرينات حتى السبعينات.',
'وللتدريب أثر أيضي موثق: عدة دراسات أظهرت ارتفاع معدل الأيض أثناء الراحة بنحو 7 بالمئة في المتوسط بعد أسابيع من تدريب المقاومة، وجلسة مقاومة واحدة قد ترفع الإنفاق الطاقي الراحي 5-9 بالمئة لمدة 72 ساعة بعد التمرين.',
'المصدر: NSCA Essentials of Training Special Populations، الفصل 12 — كتاب من مكتبتك على Drive.'],
{task:'احسب: إذا كان أيضك الراحي 1600 سعرة، كم سعرة إضافية تقريبًا يحرقها ارتفاع قدره 7 بالمئة يوميًا؟',terms:['معدل الأيض الأساسي'],refs:[{t:NSCA}]})
],[
{q:'كم مرة أسبوعيًا توصي إرشادات NSCA بتدريب المقاومة لكبار السن؟',o:['يومان أو ثلاثة أيام غير متتالية','خمسة أيام متتالية','يوم واحد فقط','يوميًا'],a:0,why:'يومان أو ثلاثة أيام غير متتالية أسبوعيًا.'},
{q:'بأي نسبة يبدأ كبير السن حمل التدريب بحسب NSCA؟',o:['40-60 بالمئة من 1RM','90 بالمئة من 1RM','أقصى وزن ممكن','بلا وزن نهائيًا'],a:0,why:'البداية 40-60 بالمئة من 1RM ثم التدرج.'},
{q:'كم كانت الزيادة المتوسطة في الوزن العضلي بعد 10 أسابيع في دراسة الـ1600 مشارك؟',o:['1.4 كغ','7 كغ','0.1 كغ','4.5 كغ'],a:0,why:'متوسط 3.1 أرطال (1.4 كغ)، ومتشابهة عبر كل الفئات العمرية.'}
]);

add('youth',[
L('yo6','كيف يستجيب الناشئون للتدريب؟',['فهم أن الاستجابة للتدريب تعتمد على النضج','معرفة حجم مكاسب القوة واللياقة المتوقعة','تجنب المقارنات المباشرة مع البالغين'],[
'يوضح الفصل 11 من كتاب NSCA أن مكاسب اللياقة الهوائية من التدريب عند الأطفال تبلغ نحو 5-10 بالمئة فقط في ذروة استهلاك الأكسجين، وهي أقل بوضوح من مكاسب الفئات الأكبر سنًا؛ لأن التكيفات الفسيولوجية للتدريب الهوائي تعتمد على النضج. لهذا قد يتحسن أداء الطفل في اختبار الجري الميداني بينما يبقى استهلاك الأكسجين شبه ثابت خلال سنوات النمو.',
'أما القوة فالقصة مختلفة: بعد المشاركة المنتظمة في برنامج مقاومة مصمم ومنفذ جيدًا، يستطيع الأطفال والمراهقون تحسين قوتهم وأدائهم الحركي فوق ما يحققه النمو وحده، وتصل مكاسب القوة النسبية النمطية نحو 30 بالمئة في البرامج القصيرة المدروسة.',
'الخلاصة العملية: لا تقس ناشئًا بمقاييس البالغين؛ قيّم التقنية والاستمرارية والمتعة أولًا، وتوقع مكاسب قوة كبيرة نسبيًا ومكاسب هوائية متواضعة حتى النضج.',
'المصدر: NSCA Essentials of Training Special Populations، الفصل 11 — كتاب من مكتبتك على Drive.'],
{task:'قارن بين توقع مكاسب طفل في العاشرة وبالغ في الثلاثين لنفس برنامج الجري، واكتب سبب الفرق.',terms:['النوعية'],refs:[{t:NSCA}]})
],[
{q:'ما حجم مكاسب اللياقة الهوائية النمطية من التدريب عند الأطفال بحسب NSCA؟',o:['نحو 5-10 بالمئة','نحو 50 بالمئة','نحو 25 بالمئة','صفر دائمًا'],a:0,why:'نحو 5-10 بالمئة؛ التكيفات الهوائية تعتمد على النضج.'},
{q:'كم تبلغ مكاسب القوة النسبية النمطية عند الناشئين في البرامج القصيرة المصممة جيدًا؟',o:['نحو 30 بالمئة','نحو 2 بالمئة','نحو 100 بالمئة','لا توجد مكاسب'],a:0,why:'نحو 30 بالمئة فوق مكاسب النمو، مع برنامج مُشرف عليه.'}
]);

add('testing',[
L('te5','اختبار الجلوس والوصول (Sit-and-Reach)',['معرفة بروتوكول الاختبار الصحيح','فهم أهمية الإحماء وتوحيد الظروف','تنفيذ القياس بدون جهاز'],[
'اختبار الجلوس والوصول هو الاختبار الشائع لمرونة أسفل الظهر ومفصل الورك. يصف كتاب NSCA بروتوكوله: أولًا إحماء 3-5 دقائق (مشي أو جري خفيف) يشمل الفخذين الخلفيين وأسفل الظهر، يليه تناوب عدة مرات بين الانحناء للأمام نحو أصابع القدمين والمد للأعلى نحو السقف بحركة متصلة دون ارتجاج. سجّل روتين الإحماء نفسه لتكراره في الاختبارات القادمة ضمانًا لثبات النتائج.',
'باستخدام صندوق القياس: اجلس حافيًا مواجهًا للصندوق والركبتان ممدودتان تمامًا والقدمان على قاعدته متباعدتين 15 سم. مدّ الذراعين كاملًا واليدان متداخلتان، وانحنِ ببطء من الوركين دافعًا أطراف الأصابع على المسطرة، وثبّت أقصى وضع نحو ثانيتين. الزفير أثناء الوصول يعظم الإطالة.',
'بدون صندوق: ثبّت شريط قياس على الأرض وقطعة لاصقة بطول 61 سم بزاوية قائمة عند علامة 38 سم. اجلس حافيًا والشريط بين الساقين ونهايته الصفرية نحو جسمك والقدمان متباعدتين نحو 30 سم، ثم نفّذ الوصول نفسه وسجل أقصى نقطة.',
'المصدر: NSCA Essentials of Training Special Populations، بروتوكول تقييم المرونة (الفصل 2) — كتاب من مكتبتك على Drive.'],
{task:'نفّذ الاختبار بنسخة الشريط اللاصق بعد إحماء 5 دقائق وسجل رقمك في صفحة الاختبارات.',terms:['ثبات الاختبار','صدق الاختبار'],refs:[{t:NSCA}]})
],[
{q:'كم مدة الإحماء الموصى بها قبل اختبار الجلوس والوصول؟',o:['3-5 دقائق','30 دقيقة','لا يحتاج إحماء','دقيقة واحدة'],a:0,why:'مشي أو جري 3-5 دقائق ثم إطالات تناوبية، مع تسجيل روتين الإحماء لتوحيد الاختبارات القادمة.'},
{q:'كم تثبت على أقصى وضع وصول في الاختبار؟',o:['نحو ثانيتين','30 ثانية','لا ثبات','10 ثوانٍ'],a:0,why:'الثبات نحو ثانيتين عند أقصى مدى مع الزفير.'}
]);

/* مصطلحات جديدة في المسرد */
window.GLOSS=window.GLOSS||[];
const have=new Set(GLOSS.map(g=>g[0]));
[['ساركوبينيا','Sarcopenia','فقدان كتلة العضلات وقوتها المرتبط بالتقدم في السن.'],
['ذروة استهلاك الأكسجين','Peak VO2','أعلى معدل لاستهلاك الأكسجين عند الجهد القصوى؛ مقياس اللياقة الهوائية لدى الناشئين.'],
['معدل الأيض أثناء الراحة','REE','الطاقة التي يحرقها الجسم أثناء الراحة التامة، وترتفع مع زيادة الكتلة العضلية.']
].forEach(g=>{if(!have.has(g[0]))GLOSS.push(g)});
})();

window.GLOSS=[
["أيض (ميتابوليزم)","Metabolism","مجموع التفاعلات الكيميائية التي تحوّل الغذاء إلى طاقة وتبني الأنسجة."],
["معدل الأيض الأساسي","BMR","الطاقة التي يحتاجها الجسم في الراحة للحفاظ على وظائفه الحيوية."],
["إجمالي الإنفاق اليومي للطاقة","TDEE","الطاقة الكلية المستهلكة يوميًا: الأيض الأساسي + النشاط + الهضم."],
["مؤشر كتلة الجسم","BMI","الوزن (كغ) مقسومًا على مربع الطول (م). رقم إرشادي لا يميز العضل من الدهن."],
["أقصى تكرار واحد","1RM","أقصى وزن يمكن رفعه مرة واحدة بأسلوب سليم."],
["الجهد المدرك","RPE","مقياس من 1 إلى 10 لصعوبة المجموعة كما يشعر بها المتدرب."],
["تكرارات احتياطية","RIR","عدد التكرارات التي كان يمكن إضافتها قبل الفشل العضلي."],
["الحمل الزائد","Overload","تعريض الجسم لحمل أكبر قليلًا من المعتاد لتحفيز التكيف."],
["التدرج","Progression","زيادة الحمل أو الصعوبة بالتدريج."],
["النوعية","Specificity","التكيف يكون في اتجاه نوع التدريب المنفذ."],
["الارتداد","Reversibility","فقدان المكاسب عند التوقف الطويل."],
["حجم التدريب","Volume","كمية العمل: المجموعات × التكرارات × الوزن."],
["الشدة","Intensity","ثقل الحمل بالنسبة للقدرة، غالبًا كنسبة من 1RM."],
["التكرار (تواتر التدريب)","Frequency","عدد مرات التدريب في الأسبوع."],
["أسبوع التخفيف","Deload","أسبوع يقل فيه الحجم لإتاحة التعافي."],
["التدوير","Periodization","تنظيم التدريب عبر فترات زمنية متتابعة."],
["تضخم عضلي","Hypertrophy","زيادة حجم الألياف العضلية."],
["فشل عضلي","Muscular failure","نقطة لا يمكن عندها إكمال تكرار آخر بأسلوب سليم."],
["انقباض متحرك","Isotonic","انقباض مع تغير طول العضلة."],
["انقباض ثابت","Isometric","انقباض دون تغير طول العضلة، مثل البلانك."],
["انقباض مركزي","Concentric","انقباض تقصر فيه العضلة أثناء الغلبة على الحمل."],
["انقباض لا مركزي","Eccentric","انقباض تتحكم فيه العضلة أثناء استطالتها، مثل النزول."],
["عضلة محركة","Agonist","العضلة الرئيسية التي تقود الحركة."],
["عضلة مضادة","Antagonist","العضلة التي تعاكس المحركة وتتحكم بالحركة."],
["عضلة مثبتة","Stabilizer","عضلة تثبّت جزءًا من الجسم أثناء الحركة."],
["وحدة حركية","Motor unit","عصب حركي مع الألياف العضلية التي يغذيها."],
["الألم العضلي المتأخر","DOMS","ألم يظهر بعد 24–72 ساعة من جهد جديد أو شديد."],
["ثني","Flexion","تقليل الزاوية بين عظمتين."],
["فرد","Extension","زيادة الزاوية بين عظمتين."],
["تبعيد","Abduction","ابتعاد الطرف عن منتصف الجسم."],
["تقريب","Adduction","اقتراب الطرف من منتصف الجسم."],
["المستوى السهمي","Sagittal plane","مستوى يقسم الجسم يمينًا ويسارًا، وفيه الثني والفرد."],
["المستوى الجبهي","Frontal plane","مستوى يقسم الجسم أمامًا وخلفًا، وفيه التبعيد والتقريب."],
["وضع محايد للعمود الفقري","Neutral spine","الحفاظ على الانحناءات الطبيعية للعمود الفقري."],
["تثبيت الجذع","Bracing","شد عضلات الجذع كاسطوانة قبل الحمل."],
["مناورة فالسالفا","Valsalva maneuver","زفير ضد مجرى هواء مغلق لتثبيت الجذع، تُستخدم لثوانٍ قصيرة."],
["الناتج القلبي","Cardiac output","كمية الدم التي يضخها القلب في الدقيقة."],
["حجم الضربة","Stroke volume","كمية الدم في كل ضربة قلب."],
["أقصى استهلاك للأكسجين","VO2max","أقصى معدل يستهلك به الجسم الأكسجين أثناء الجهد."],
["أقصى معدل نبض","HRmax","أعلى معدل نبض يمكن للقلب الوصول إليه."],
["نبض الراحة","Resting heart rate","معدل نبض القلب في الراحة."],
["اختبار الحديث","Talk test","طريقة بسيطة لتقدير الشدة من القدرة على الكلام."],
["نظام الفوسفاجين","ATP-PC system","نظام طاقة فوري وقصير يعتمد على فوسفات الكرياتين."],
["نظام جلايكولي","Glycolytic system","نظام لاهوائي يحلل الجلوكوز لطاقة سريعة."],
["ATP","ATP","أدينوسين ثلاثي الفوسفات: العملة الكيميائية للطاقة في الخلية."],
["هوائي","Aerobic","يعتمد على الأكسجين."],
["لاهوائي","Anaerobic","لا يعتمد مباشرة على الأكسجين."],
["تدريب متقطع","Interval training","تناوب فترات جهد وراحة."],
["قدرة عضلية","Power","القوة × السرعة."],
["رشاقة","Agility","تغيير الاتجاه بسرعة وتحكم."],
["توازن","Balance","القدرة على الحفاظ على ثبات الجسم."],
["مرونة","Flexibility","مدى حركة المفصل."],
["حركية","Mobility","قدرة التحكم بالحركة في مدى المفصل."],
["إطالة ثابتة","Static stretching","تثبيت وضع إطالة لعشرات الثواني."],
["إطالة حركية","Dynamic stretching","حركات متحكمة تزيد المدى تدريجيًا."],
["عزم الدوران","Torque","القوة × ذراع العزم."],
["مركز الثقل","Center of mass","النقطة التي يتركز عندها وزن الجسم نظريًا."],
["ماكرو","Macronutrients","المغذيات الكبرى: البروتين والكربوهيدرات والدهون."],
["مغذيات دقيقة","Micronutrients","الفيتامينات والمعادن."],
["سعرة حرارية","Calorie (kcal)","وحدة قياس الطاقة في الغذاء."],
["ترطيب","Hydration","الحفاظ على توازن سوائل الجسم."],
["استشفاء","Recovery","عودة الجسم للتكيف والإصلاح بعد الجهد."],
["إفراط في التدريب","Overreaching/Overtraining","تراكم حمل يفوق التعافي ويؤدي لتراجع الأداء."],
["إحماء","Warm-up","تحضير الجسم للتمرين برفع الحرارة وتنشيط الحركة."],
["تهدئة","Cool-down","خفض تدريجي للشدة بعد التمرين."],
["الاختبار القياسي","Standardized test","اختبار بإجراءات ثابتة تسمح بالمقارنة."],
["ثبات الاختبار","Reliability","تقارب النتائج عند تكرار الاختبار بنفس الظروف."],
["صدق الاختبار","Validity","قياس الاختبار لما يدّعي قياسه."],
["الناشئون","Youth athletes","الأطفال والمراهقون المشاركون في التدريب الرياضي."]
,
['وتر','Tendon','نسيج ضام يربط العضلة بالعظم وينقل قوة انقباضها.'],
['وضع محايد','Neutral spine','الحفاظ على الانحناءات الطبيعية للعمود الفقري أثناء الحركة دون تسطيح أو مبالغة.'],
['ألياف سريعة','Fast-twitch fibers','ألياف عضلية (النوع II) سريعة الانقباض وقوية لكنها تتعب أسرع من البطيئة.'],
['VO2max','VO2max','أعلى معدل يستطيع الجسم استهلاك الأكسجين به أثناء الجهد، ومؤشر على اللياقة الهوائية.'],
['حمل زائد','Overload','تعريض الجسم لحمل أعلى من المعتاد لتحفيز التكيف، وهو أساس تقدم التدريب.'],
['نوعية','Specificity','مبدأ أن التكيف يخص نوع التدريب المنفذ: تتحسن فيما تدربت عليه.'],
['RPE','RPE','سلم من 1 إلى 10 لتقييم صعوبة المجموعة كما يشعر بها المتدرب.'],
['RIR','RIR','عدد التكرارات التي كنت تستطيع إضافتها قبل الفشل العضلي.'],
['تدوير','Periodization','تنظيم التدريب في فترات متتابعة بأهداف وأحمال مختلفة للوصول لذروة الأداء.'],
['تخفيف','Deload','أسبوع مخفف الحجم أو الشدة يتيح للجسم التعافي واستيعاب التدريب.'],
['تحمل عضلي','Muscular endurance','قدرة العضلة على تكرار انقباضها أو الاستمرار فيه لفترة طويلة.'],
['قدرة','Power','إنتاج قوة كبيرة في زمن قصير: القوة × السرعة.'],
['تضخم','Hypertrophy','زيادة حجم ألياف العضلة نتيجة التدريب والتغذية والتعافي.'],
['حمل تدريجي','Progressive overload','زيادة الحمل أو الصعوبة ببطء مع الوقت لاستمرار التحسن.'],
['مساعد (Spotter)','Spotter','شخص يراقب الرفع الثقيل ويتدخل لحمايتك عند الفشل.'],
['فالسالفا','Valsalva maneuver','حبس النفس مع شد الجذع لزيادة ثبات الجسم أثناء الرفع الثقيل لثوانٍ قليلة.'],
['تدرج مزدوج','Double progression','زيادة التكرارات ضمن نطاق أولًا ثم زيادة الوزن والعودة لبداية النطاق.'],
['منطقة 2','Zone 2','شدة هوائية مريحة يمكن معها الكلام، تبني القاعدة الهوائية.'],
['HRmax','HRmax','أعلى معدل نبض تقديري، يقدَّر غالبًا بمعادلات مثل 208 − 0.7 × العمر، وهو تقدير لا قيمة مطلقة.'],
['MET','MET','وحدة لقياس شدة النشاط؛ 1 MET يساوي استهلاك الطاقة في الراحة.'],
['تسارع','Acceleration','زيادة السرعة من الثبات أو من سرعة أقل، وهي مهارة أساسية في العدو.'],
['سرعة قصوى','Max velocity','أعلى سرعة جري يصل إليها اللاعب، وتُدرب بأجزاء قصيرة وراحة كاملة.'],
['تغيير اتجاه','Change of direction','التحرك بسرعة مع تعديل الاتجاه، ويتطلب قوة وفرملة ودفعًا جانبيًا.'],
['عزم','Torque','القوة الدورانية حول محور، وتساوي القوة × ذراع العزم.'],
['رافعة','Lever','العظمة كعصاة تدور حول مفصل بفعل قوة عضلية على مسافة من المحور.'],
['سعرة','Calorie','وحدة قياس طاقة الغذاء؛ الكيلو سعرة هي المستخدمة على الملصقات الغذائية.'],
['TDEE','TDEE','مجموع الطاقة المصروفة يوميًا: الأيض الأساسي والنشاط والهضم.'],
['توقيت الوجبات','Nutrient timing','ترتيب الأكل حول التمرين: كربوهيدرات قبله وبروتين وكربوهيدرات بعده.'],
['DOMS','DOMS','ألم وتيبس يظهر بعد 24 إلى 72 ساعة من تدريب غير معتاد، ويخف خلال أيام.'],
['تدرج','Gradual progression','الزيادة البطيئة في الحجم أو الشدة مع الوقت لتقليل خطر الإصابة.'],
['إصابة','Injury','ضرر في الأنسجة يتطلب تعديل التدريب أو إيقافه، والألم الحاد إشارة توقف.'],
['ثبات','Reliability','أن يعطي الاختبار نتائج متقاربة عند تكراره في نفس الظروف.'],
['صدق','Validity','أن يقيس الاختبار فعلًا ما صُمم لقياسه.'],
['ناشئين','Youth','الأطفال والمراهقون في سن التدريب، وتنطبق عليهم تعديلات خاصة في الحمل والأحمال القصوى.'],
['تقسيم','Split','توزيع التمارين على أيام الأسبوع، مثل تقسيم علوي وسفلي أو دفع وسحب وأرجل.'],
['حجم','Volume','كمية العمل الكلية في التدريب: المجموعات × التكرارات × الحمل.']];

window.VIDEOS=[
 {
  "id": "LIYmWBqR5sc",
  "title": "تمرين السكوات الطريقة الصحيحة والآمنة",
  "channel": "كابتن انور Captain Anwar",
  "url": "https://www.youtube.com/watch?v=LIYmWBqR5sc",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "K7djsmyX7sw",
  "title": "كيفية تنفيذ تمرين التقبين ( ديد ليفت) / How to perform the deadlift exercise",
  "channel": "AtoBe_fit",
  "url": "https://www.youtube.com/watch?v=K7djsmyX7sw",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "-nLgdzS6444",
  "title": "كيفية استعمال الورك في تمرين الديدليفت - كيفية تقليل الضغط على أسفل الظهر",
  "channel": "د. ميثم الأستاذ",
  "url": "https://www.youtube.com/watch?v=-nLgdzS6444",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "SjM1qZluOUo",
  "title": "شرح بالتشريح والاداء الصحيح لرفرفه جانبى DUMBBELL LATERAL RAISE",
  "channel": "Mokhtar Hamed",
  "url": "https://www.youtube.com/watch?v=SjM1qZluOUo",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "O-fTAiNCuGo",
  "title": "تمرين الضغط المائل Incline Push Ups",
  "channel": "Fit Signal",
  "url": "https://www.youtube.com/watch?v=O-fTAiNCuGo",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "TldvfwHQ0lw",
  "title": "تمرين البلانك plank exercise - تمرين فى السليم",
  "channel": "muscle clinic - ماسل كلينك",
  "url": "https://www.youtube.com/watch?v=TldvfwHQ0lw",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "cP3ZPygxH5Q",
  "title": "تمرين بلانك بدون معدات ، آمن تماما للمبتدئين والمتقدمين وبيضغط أقل على الظهر",
  "channel": "Fitness Egypt",
  "url": "https://www.youtube.com/watch?v=cP3ZPygxH5Q",
  "lang": "العربية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "WDIpL0pjun0",
  "title": "How to do a Push-Up | Proper Form & Technique | NASM",
  "channel": "National Academy of Sports Medicine (NASM)",
  "url": "https://www.youtube.com/watch?v=WDIpL0pjun0",
  "lang": "الإنجليزية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "Dy28eq2PjcM",
  "title": "How to Perform the Squat - Proper Squats Form & Technique",
  "channel": "Buff Dudes",
  "url": "https://www.youtube.com/watch?v=Dy28eq2PjcM",
  "lang": "الإنجليزية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "RClKKQqsvXA",
  "title": "How to Perform the Bodyweight Squat - Exercise Tutorial",
  "channel": "Buff Dudes Workouts",
  "url": "https://www.youtube.com/watch?v=RClKKQqsvXA",
  "lang": "الإنجليزية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "ZaTM37cfiDs",
  "title": "How To Deadlift With Perfect Technique (Step By Step)",
  "channel": "Jeff Nippard",
  "url": "https://www.youtube.com/watch?v=ZaTM37cfiDs",
  "lang": "الإنجليزية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "ZEnWV4kguKc",
  "title": "How to do romanian deadlifts safely",
  "channel": "Jack Hanrahan Fitness ",
  "url": "https://www.youtube.com/watch?v=ZEnWV4kguKc",
  "lang": "الإنجليزية",
  "cat": "شرح التمارين",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "V0vj-YVybTg",
  "title": "إطالة بعد التمرين | 10 دقائق علوي وسفلي لراحة العضلات وتحسين المرونة",
  "channel": "Sara PopFit",
  "url": "https://www.youtube.com/watch?v=V0vj-YVybTg",
  "lang": "العربية",
  "cat": "المرونة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "EK1NtfErlWw",
  "title": "تمارين إطالة عضلات الساقين (leg stretches)",
  "channel": "عشتارهوم يوغا",
  "url": "https://www.youtube.com/watch?v=EK1NtfErlWw",
  "lang": "العربية",
  "cat": "المرونة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "R3WDe7byUXo",
  "title": "15 Minute Full Body Mobility Routine (FOLLOW ALONG)",
  "channel": "Tom Merrick",
  "url": "https://www.youtube.com/watch?v=R3WDe7byUXo",
  "lang": "الإنجليزية",
  "cat": "المرونة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "eKIHUAgO_mE",
  "title": "FULL BODY WARMUP | Guided Mobility Routine",
  "channel": "LeanBeefPatty",
  "url": "https://www.youtube.com/watch?v=eKIHUAgO_mE",
  "lang": "الإنجليزية",
  "cat": "المرونة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "maYLWDShlUA",
  "title": "How to warmup in one minute تسخين العضلات استعداد للتمرين في دقيقة واحدة اتمرن رغم كورونا",
  "channel": "Mo naga",
  "url": "https://www.youtube.com/watch?v=maYLWDShlUA",
  "lang": "العربية",
  "cat": "المرونة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "5awYq8YPmvk",
  "title": "كيف تحسب احتياجك بسهولة...شرح كامل ومختصر",
  "channel": "Ahmad Fitness_أحمد فتنس",
  "url": "https://www.youtube.com/watch?v=5awYq8YPmvk",
  "lang": "العربية",
  "cat": "التغذية",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "xLlCbbSLzXw",
  "title": "التقلص العضلي",
  "channel": "svtweb",
  "url": "https://www.youtube.com/watch?v=xLlCbbSLzXw",
  "lang": "العربية",
  "cat": "الفسيولوجيا",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "cHzWtkQIff0",
  "title": "Energy System Interplay EXPLAINED for beginners! (Also Called Energy Continuum)",
  "channel": "PE Buddy",
  "url": "https://www.youtube.com/watch?v=cHzWtkQIff0",
  "lang": "الإنجليزية",
  "cat": "الفسيولوجيا",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "9aaqfQQDE2w",
  "title": "دروس أفكر # بنية وفوق بنية العضلة الهيكلية المخططة",
  "channel": "EspaceSVT",
  "url": "https://www.youtube.com/watch?v=9aaqfQQDE2w",
  "lang": "العربية",
  "cat": "التشريح",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "5V-l0H2au-M",
  "title": "لازم تنام!!| ساموي",
  "channel": "Sam Samouy",
  "url": "https://www.youtube.com/watch?v=5V-l0H2au-M",
  "lang": "العربية",
  "cat": "الاستشفاء",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "NmkYMixhKlo",
  "title": "ازاي تعمل Recovery لابنك او اللاعب الي معاك ..الجزء الاول",
  "channel": "P2 Center",
  "url": "https://www.youtube.com/watch?v=NmkYMixhKlo",
  "lang": "العربية",
  "cat": "الاستشفاء",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "0dU8i5kE88w",
  "title": "56 The Sleep Series 1: Wake-Up Call About Sleep - سلسلة النوم ج١: نداء يقظة حول النوم",
  "channel": "Dr. Reham Awad Jarjour",
  "url": "https://www.youtube.com/watch?v=0dU8i5kE88w",
  "lang": "العربية",
  "cat": "الاستشفاء",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "C6SvuP_Do9s",
  "title": "1️⃣5️⃣ Best Exercises/Speed - Agility Ladder - coordination أفضل التمارين مع سلم السرعة(الرشاقة)",
  "channel": "CAPTAIN MASSOUD كابتن مسعود ",
  "url": "https://www.youtube.com/watch?v=C6SvuP_Do9s",
  "lang": "العربية",
  "cat": "السرعة والرشاقة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "13Np9NzsZ9w",
  "title": "تدرب مع مدرب كرة قدم خاص لتحسين الرشاقة وسرعة القدمين | اليوم السادس عشر",
  "channel": "KHALED RAMADAN ",
  "url": "https://www.youtube.com/watch?v=13Np9NzsZ9w",
  "lang": "العربية",
  "cat": "السرعة والرشاقة",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "7YhHg1wwa1I",
  "title": "FitnessGram 20-Meter PACER Test by The Cooper Institute",
  "channel": "The  Kenneth H. Cooper Institute",
  "url": "https://www.youtube.com/watch?v=7YhHg1wwa1I",
  "lang": "الإنجليزية",
  "cat": "الاختبارات",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 },
 {
  "id": "9mMsuQ8X0mw",
  "title": "¿Cómo saber tu VO2MAX con un test de Cooper?",
  "channel": "Planeta Triatlón",
  "url": "https://www.youtube.com/watch?v=9mMsuQ8X0mw",
  "lang": "لغة أخرى (إسبانية/فرنسية)",
  "cat": "الاختبارات",
  "desc": "فيديو بعنوانه الظاهر أعلاه. تحققنا من وجوده وتوفره فقط، ولم نراجع كل محتواه علميًا، فاستخدمه مع دروس التطبيق.",
  "level": "غير محدد",
  "ok": true,
  "checked": "2026-12-01"
 }
];
