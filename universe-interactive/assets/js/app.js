/****************************************************
 * Universe Interactive Lesson (v3)
 * - Multi-images per section (gallery thumbnails)
 * - 20s timer: timeout => incorrect
 * - Detailed wrong feedback: reason + 2 bullet recap
 * - Overlay stays until user clicks Next/Retry/Back
 * - Progress lock/unlock + attempts counter
 ****************************************************/

const STORAGE_KEY = "universe_interactive_v3";

/**
 * ✅ ضع صورك داخل assets/images/ بالأسماء الإنجليزية المتفق عليها.
 * ✅ كل جزء يمكن أن يحتوي أكثر من صورة عبر images: [{src, alt}, ...]
 * ✅ جزء المراجعة النهائية بدون صور لأنك قلت مفيش صورة مراجعة.
 */
const LESSON = [
  {
    title: "1) الكون",
    textHtml: `
      <p><strong>تعريف الكون:</strong> الكون هو كل ما يحتويه الفضاء من المادة والطاقة والمجرات والنجوم والكواكب والغبار الكوني والزمن.</p>
      <p><strong>مكونات الكون:</strong></p>
      <ul>
        <li><strong>المادة المرئية:</strong> النجوم والكواكب والمجرات والسدم والكويكبات.</li>
        <li><strong>المادة المظلمة:</strong> مادة لا نراها مباشرة، لكن نلاحظ تأثيرها من خلال الجاذبية.</li>
        <li><strong>الطاقة المظلمة:</strong> تُستخدم لتفسير التوسع السريع والمتسارع للكون.</li>
      </ul>
      <p><strong>حجم الكون:</strong> واسع جدًا ويُعد لا نهائيًا تقريبًا؛ يضم مليارات المجرات، وكل مجرة تضم مليارات النجوم.</p>
      <p><strong>توسع الكون:</strong> بدأ منذ الانفجار العظيم وما زال مستمرًا حتى الآن.</p>
    `,
    images: [
      { src: "assets/images/01-universe.png", alt: "صورة توضيحية للكون" },
    ],
    question: "أي اختيار يعبّر بدقة عن تعريف الكون؟",
    options: [
      "كل ما يحتويه الفضاء من المادة والطاقة والمجرات والنجوم والكواكب والغبار الكوني والزمن",
      "مجموعة الكواكب التي تدور حول الشمس فقط",
      "المجرات المرئية فقط دون المادة والطاقة والزمن",
      "كل ما يوجد على سطح الأرض فقط"
    ],
    correct: 0,
    ok: "إجابة صحيحة ✅ ممتاز. تعريف الكون يشمل كل ما في الفضاء من مادة وطاقة وزمن.",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> اخترت تعريفًا يختزل الكون في جزء واحد (مثل النظام الشمسي أو المجرات المرئية)، بينما التعريف الصحيح يشمل <u>كل</u> ما في الفضاء بما في ذلك الزمن والطاقة.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>الكون = مادة + طاقة + أجرام (مجرات/نجوم/كواكب) + غبار كوني + زمن.</li>
        <li>لا تخلط بين “الكون” و“النظام الشمسي” أو “المجرات المرئية فقط”.</li>
      </ul>
    `
  },

  {
    title: "2) الانفجار العظيم (Big Bang)",
    textHtml: `
      <p><strong>الفكرة الأساسية:</strong> بدأ الكون من نقطة صغيرة جدًا شديدة الكثافة والحرارة، ثم حدث تمدد هائل.</p>
      <p><strong>مراحل الانفجار العظيم:</strong></p>
      <ul>
        <li><strong>النقطة البدائية:</strong> كل المادة والطاقة كانت في حجم صغير جدًا.</li>
        <li><strong>الانفجار والتوسع:</strong> بدأ الكون يتمدد بسرعة كبيرة.</li>
        <li><strong>تكوين الغازات:</strong> تشكل الهيدروجين والهيليوم.</li>
        <li><strong>ظهور النجوم الأولى:</strong> تجمعت الغازات لتكوين نجوم.</li>
        <li><strong>تكوين المجرات:</strong> تجمعت النجوم لتكوين مجرات.</li>
      </ul>
      <p><strong>دليل الانفجار العظيم:</strong> تباعد المجرات + موجات الخلفية الكونية الميكروية.</p>
    `,
    images: [
      { src: "assets/images/02-bigbang.png", alt: "صورة توضيحية للانفجار العظيم" }
    ],
    question: "ما الدليلان الأساسيان على الانفجار العظيم حسب الدرس؟",
    options: [
      "تباعد المجرات + موجات الخلفية الكونية الميكروية",
      "حدوث الفصول الأربعة + دوران الأرض",
      "وجود الكواكب الثمانية + الكسوف والخسوف",
      "زيادة لمعان الشمس + سقوط النيازك"
    ],
    correct: 0,
    ok: "إجابة صحيحة ✅ أحسنت. الدليلان الأساسيان هما تباعد المجرات والخلفية الكونية الميكروية.",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> اخترت ظواهر محلية تخص الأرض/النظام الشمسي، بينما الدليل المطلوب يجب أن يكون “كونيًا” يشمل سلوك المجرات والإشعاع الكوني.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>الدليل (1): المجرات تبتعد عن بعضها (توسع الكون).</li>
        <li>الدليل (2): وجود إشعاع الخلفية الكونية الميكروية (أثر حراري قديم للكون).</li>
      </ul>
    `
  },

  {
    title: "3) المجرات",
    textHtml: `
      <p><strong>تعريف المجرات:</strong> تجمعات ضخمة من النجوم والغازات والغبار الكوني.</p>
      <p><strong>أنواع المجرات:</strong></p>
      <ul>
        <li><strong>حلزونية:</strong> لها أذرع ملتفة مثل مجرة درب التبانة.</li>
        <li><strong>إهليلجية:</strong> شكلها بيضاوي ونجومها غالبًا قديمة.</li>
        <li><strong>غير منتظمة:</strong> لا شكل محدد ونجومها منتشرة.</li>
      </ul>
      <p><strong>درب التبانة:</strong> مجرتنا التي تضم الشمس والكواكب ومنها الأرض.</p>
    `,
    images: [
      { src: "assets/images/03-galaxies.png", alt: "صورة توضح أنواع أو شكل المجرات" },
      { src: "assets/images/03-milkyway.png", alt: "صورة توضيحية لمجرة درب التبانة" }
    ],
    question: "أي وصف يطابق المجرة الحلزونية؟",
    options: [
      "لها أذرع ملتفة (ذراعان أو أكثر) مثل مجرة درب التبانة",
      "شكلها بيضاوي ونجومها كلها حديثة",
      "لا شكل محدد ونجومها دائمًا في المركز فقط",
      "هي كوكب عملاق يدور حول نجم"
    ],
    correct: 0,
    ok: "إجابة صحيحة ✅",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> الخلط بين شكل المجرة الحلزونية (أذرع ملتفة) وبين مجرات أخرى (إهليلجية/غير منتظمة) أو بين المجرة والكوكب.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>الحلزونية = أذرع ملتفة واضحة (مثل درب التبانة).</li>
        <li>الإهليلجية = شكل بيضاوي، وغير المنتظمة = بدون شكل محدد.</li>
      </ul>
    `
  },

  {
    title: "4) النظام الشمسي",
    textHtml: `
      <p><strong>الشمس:</strong> نجم متوسط الحجم ومصدر الضوء والطاقة.</p>
      <p><strong>الكواكب (بالترتيب من الأقرب للأبعد):</strong></p>
      <ul>
        <li>عطارد — الزهرة — الأرض — المريخ — المشتري — زحل — أورانوس — نبتون.</li>
      </ul>
      <p><strong>الأجرام الصغيرة:</strong> كويكبات، مذنبات، نيازك.</p>
      <p><strong>المدارات:</strong> مسارات محددة تدور فيها الكواكب حول الشمس.</p>
    `,
    images: [
      { src: "assets/images/04-solar-system.png", alt: "صورة توضيحية للنظام الشمسي" },
      { src: "assets/images/04-solar-side.png", alt: "النظام الشمسي من منظر جانبي" },
      { src: "assets/images/04-solar-top.png", alt: "النظام الشمسي من منظر علوي" }
    ],
    question: "أي ترتيب صحيح للكواكب من الأقرب إلى الأبعد عن الشمس؟",
    options: [
      "عطارد → الزهرة → الأرض → المريخ → المشتري → زحل → أورانوس → نبتون",
      "عطارد → الأرض → الزهرة → المريخ → زحل → المشتري → أورانوس → نبتون",
      "الزهرة → عطارد → الأرض → المشتري → المريخ → زحل → أورانوس → نبتون",
      "عطارد → الزهرة → المريخ → الأرض → المشتري → زحل → نبتون → أورانوس"
    ],
    correct: 0,
    ok: "صحيح ✅ ترتيب ممتاز.",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> الخطأ هنا غالبًا سببه تبديل كوكبين قريبين (مثل الزهرة والأرض) أو تبديل ترتيب العمالقة (المشتري/زحل/أورانوس/نبتون).</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>الأقرب للشمس: عطارد ثم الزهرة ثم الأرض ثم المريخ.</li>
        <li>بعدها العمالقة: المشتري ثم زحل ثم أورانوس ثم نبتون.</li>
      </ul>
    `
  },

  {
    title: "5) توسع الكون وتباعد المجرات",
    textHtml: `
      <p><strong>مفهوم التوسع:</strong> المجرات تتحرك بعيدًا عن بعضها والكون يزداد حجمه تدريجيًا.</p>
      <p><strong>تمثيل بصري:</strong> نقاط على سطح بالون… كلما نُفخ البالون تباعدت النقاط.</p>
      <p><strong>دليل علمي:</strong> <strong>الانزياح الأحمر</strong> في الضوء القادم من المجرات البعيدة.</p>
    `,
    images: [
      { src: "assets/images/05-expansion.png", alt: "صورة توضح تباعد المجرات" }
    ],
    question: "الانزياح الأحمر يدل على أن المجرات…",
    options: [
      "تبتعد عن الراصد فيزداد الطول الموجي للضوء",
      "تقترب من الراصد فتزداد شدة الضوء",
      "تبرد نجومها فيتحول لونها للأحمر دائمًا",
      "تتوقف عن الحركة بسبب الجاذبية"
    ],
    correct: 0,
    ok: "إجابة صحيحة ✅",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> الانزياح الأحمر ليس “لون أحمر بسبب برودة النجوم”، بل هو تغير في الطيف بسبب ابتعاد المصدر (تأثير دوبلر).</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>ابتعاد المجرة ⇒ الطول الموجي يزيد ⇒ انزياح نحو الأحمر.</li>
        <li>اقتراب المجرة ⇒ يحدث انزياح نحو الأزرق (عكس الأحمر).</li>
      </ul>
    `
  },

  {
    title: "6) النجوم العابرة (Rogue Stars)",
    textHtml: `
      <p><strong>تعريفها:</strong> نجوم لا تتبع مجرة محددة، وتتحرك بحرية في الفضاء.</p>
      <p><strong>لماذا قد تظهر؟</strong> قد تكون نجومًا هربت/قُذفت من مجراتها الأصلية.</p>
      <p><strong>كيف نلاحظها؟</strong> من خطوط الحركة أو تأثيرها على الغازات حولها.</p>
    `,
    images: [
      { src: "assets/images/06-rogue-star.png", alt: "صورة توضح النجم العابر" }
    ],
    question: "أفضل وصف للنجوم العابرة هو أنها…",
    options: [
      "نجوم لا تتبع مجرة محددة وتتحرك بحرية في الفضاء",
      "نجوم تدور حول الأرض مرة كل يوم",
      "كواكب بلا ضوء تابعة للمشتري",
      "سدم غازية لا تحتوي نجومًا"
    ],
    correct: 0,
    ok: "صحيح ✅",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> النجوم العابرة “نجوم” وليست كواكب، كما أنها لا ترتبط بالأرض بدوران يومي.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>نجم عابر = لا يتبع مجرة محددة.</li>
        <li>قد يكون نجمًا طُرد من مجرته أو انفصل عنها بفعل تفاعلات جاذبية.</li>
      </ul>
    `
  },

  {
    title: "7) التلسكوب",
    textHtml: `
      <p><strong>وظيفته:</strong> تكبير الأجرام السماوية البعيدة ومراقبتها.</p>
      <p><strong>أجزاؤه:</strong> أنابيب بصرية — عدسات/مرايا — حامل — عدسات عينية وفوكس.</p>
      <p><strong>فوائده:</strong> دراسة الأجرام البعيدة، حركة النجوم والكواكب، ورصد ظواهر مثل الكسوف أو انفجارات النجوم.</p>
      <p><strong>الراديو تلسكوب:</strong> لرصد موجات الراديو القادمة من الفضاء.</p>
    `,
    images: [
      { src: "assets/images/07-telescope.png", alt: "صورة تلسكوب" },
      { src: "assets/images/07-telescope-parts.png", alt: "أجزاء التلسكوب" },
      { src: "assets/images/07-telescope-2.png", alt: "صورة إضافية للتلسكوب (بديلة عن المراجعة)" }
    ],
    question: "الوظيفة الأساسية للتلسكوب هي…",
    options: [
      "تكبير الأجرام السماوية البعيدة ومراقبتها",
      "زيادة سرعة دوران الكواكب",
      "إنتاج الطاقة المظلمة",
      "تحويل موجات الراديو إلى ضوء داخل الفضاء"
    ],
    correct: 0,
    ok: "إجابة صحيحة ✅",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> التلسكوب أداة للرصد والتكبير وليس أداة لتغيير حركة الأجرام أو إنتاج طاقة.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>وظيفة التلسكوب = رصد + تكبير للأجرام البعيدة.</li>
        <li>الراديو تلسكوب يرصد موجات راديو، والبصري يرصد الضوء المرئي.</li>
      </ul>
    `
  },

  {
    title: "8) موجات الراديو القادمة من الفضاء",
    textHtml: `
      <p><strong>تعريفها:</strong> إشعاعات كهرومغناطيسية يصدرها الفضاء.</p>
      <p><strong>مصادرها:</strong> النجوم، المجرات، المذنبات، الثقوب السوداء.</p>
      <p><strong>أهميتها:</strong> تكشف أشياء لا تُرى بصريًا مثل نجوم مخفية خلف الغبار أو غازات بعيدة.</p>
    `,
    images: [
      { src: "assets/images/08-radio-waves.png", alt: "موجات راديو قادمة من الفضاء" }
    ],
    question: "موجات الراديو القادمة من الفضاء تُعد…",
    options: [
      "إشعاعات كهرومغناطيسية من مصادر فضائية متنوعة",
      "ذبذبات ميكانيكية لا تنتقل إلا في الهواء",
      "ضوء مرئي ضعيف لا يُرصد إلا بالعين",
      "حرارة ناتجة فقط من الشمس"
    ],
    correct: 0,
    ok: "صحيح ✅",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> موجات الراديو ليست موجات ميكانيكية (لا تحتاج هواء)، بل كهرومغناطيسية تنتقل في الفراغ.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>موجات الراديو = كهرومغناطيسية وتنتقل في الفراغ.</li>
        <li>تساعدنا على دراسة أجرام لا تظهر بوضوح في التلسكوب البصري.</li>
      </ul>
    `
  },

  {
    title: "9) مراجعة نهائية",
    textHtml: `
      <ul>
        <li>الكون بدأ وفق فكرة <strong>الانفجار العظيم</strong>.</li>
        <li>الكون يتوسع باستمرار فتتباعد المجرات، ويظهر ذلك عبر <strong>الانزياح الأحمر</strong>.</li>
        <li>المجرات تجمعات ضخمة من النجوم والغازات والغبار الكوني.</li>
        <li>النظام الشمسي يتكون من الشمس وثمانية كواكب مرتبة حسب بعدها عن الشمس.</li>
        <li>التلسكوبات (البصرية والراديوية) أدوات أساسية لرصد ودراسة الكون.</li>
      </ul>
      <p><strong>تنبيه:</strong> بعد إنهاء الدرس التفاعلي، انتقل إلى “الاختبار النهائي” في الموقع.</p>
    `,
    images: [], // لا توجد صورة مراجعة نهائية عندك
    question: "أي تلخيص أدق لمحتوى الدرس؟",
    options: [
      "نشأ الكون وفق الانفجار العظيم ويتوسع باستمرار فتتباعد المجرات، وتساعدنا التلسكوبات على دراسته",
      "الكون ثابت لا يتغير والمجرات تدور حول الأرض",
      "نشأ الكون عند تكوّن الشمس أولًا ثم ظهرت المجرات لاحقًا",
      "توسع الكون يعني زيادة حجم الكواكب فقط دون تباعد المجرات"
    ],
    correct: 0,
    ok: "ممتاز ✅ أنهيت الدرس التفاعلي. الآن انتقل للاختبار النهائي.",
    badLongHtml: `
      <p><strong>إجابة غير صحيحة ❌</strong></p>
      <p><strong>سبب الخطأ:</strong> التلخيص الصحيح يجمع بين (الانفجار العظيم + التوسع + تباعد المجرات + أدوات الرصد). أي تلخيص يهمل التوسع أو يخلط مركز الكون بالأرض غير صحيح.</p>
      <p><strong>ملخص سريع:</strong></p>
      <ul>
        <li>الكون نشأ بالانفجار العظيم وما زال يتمدد.</li>
        <li>التلسكوبات تساعدنا على رصد الكون وفهم ظواهره.</li>
      </ul>
    `
  }
];

// =========================
// State
// =========================
function loadState(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw) return { unlocked: 1, current: 0, attempts: 0 };
  try { return JSON.parse(raw); } catch { return { unlocked: 1, current: 0, attempts: 0 }; }
}
function saveState(s){ localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
let state = loadState();

// =========================
// DOM
// =========================
const tocList = document.getElementById("tocList");
const secTitle = document.getElementById("secTitle");
const secText  = document.getElementById("secText");
const gallery  = document.getElementById("gallery");
const progressBar  = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const attemptMeta  = document.getElementById("attemptMeta");

const btnReset = document.getElementById("btnReset");
const btnPrev  = document.getElementById("btnPrev");
const btnNext  = document.getElementById("btnNext");
const btnStartQuiz = document.getElementById("btnStartQuiz");

const overlay = document.getElementById("overlay");
const btnCloseOverlay = document.getElementById("btnCloseOverlay");
const btnSubmit = document.getElementById("btnSubmit");
const btnBackToReading = document.getElementById("btnBackToReading");
const btnGoNext = document.getElementById("btnGoNext");
const btnRetry = document.getElementById("btnRetry");

const quizTitle = document.getElementById("quizTitle");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const timerEl = document.getElementById("timer");

// =========================
// Helpers
// =========================
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function updateProgressUI(){
  const unlockedCount = Math.min(state.unlocked, LESSON.length);
  const percent = Math.round(((unlockedCount-1) / LESSON.length) * 100);
  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "%";
  attemptMeta.textContent = "محاولات: " + state.attempts;
}

function renderTOC(){
  tocList.innerHTML = "";
  LESSON.forEach((sec, idx) => {
    const a = document.createElement("a");
    a.href = "javascript:void(0)";
    a.innerHTML = `<span>${sec.title}</span><span class="mini">${idx+1}</span>`;
    if(idx === state.current) a.classList.add("active");
    if(idx+1 > state.unlocked) a.classList.add("locked");
    a.onclick = () => {
      if(idx+1 > state.unlocked) return;
      state.current = idx;
      saveState(state);
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    tocList.appendChild(a);
  });
}

function renderGallery(images){
  if(!gallery) return;
  if(!images || images.length === 0){
    gallery.innerHTML = "";
    gallery.style.display = "none";
    return;
  }
  gallery.style.display = "block";

  gallery.innerHTML = `
    <div class="gallery-main">
      <img id="mainImg" src="${images[0].src}" alt="${images[0].alt || 'صورة توضيحية'}">
    </div>
    <div class="gallery-thumbs" id="thumbs"></div>
  `;

  const thumbs = document.getElementById("thumbs");
  images.forEach((im, idx) => {
    const btn = document.createElement("button");
    btn.className = idx === 0 ? "active" : "";
    btn.title = im.alt || `صورة ${idx+1}`;
    btn.innerHTML = `<img src="${im.src}" alt="${im.alt || ''}">`;
    btn.onclick = () => {
      document.getElementById("mainImg").src = im.src;
      [...thumbs.querySelectorAll("button")].forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
    thumbs.appendChild(btn);
  });
}

function renderSection(){
  const sec = LESSON[state.current];
  secTitle.textContent = sec.title;
  secText.innerHTML = sec.textHtml;

  renderGallery(sec.images);

  btnPrev.disabled = state.current === 0;
  btnNext.disabled = (state.current+1) >= state.unlocked;
}

function renderAll(){
  updateProgressUI();
  renderTOC();
  renderSection();
}

// =========================
// Quiz Overlay Logic
// =========================
let quizOrder = null;
let correctPos = null;
let countdown = null;
let remaining = 20;
let lockedByTimeout = false;

function openQuiz(){
  const sec = LESSON[state.current];
  lockedByTimeout = false;

  // reset overlay buttons
  btnGoNext.style.display = "none";
  btnRetry.style.display = "none";
  btnSubmit.style.display = "inline-block";
  btnSubmit.disabled = false;

  quizFeedback.style.display = "none";
  quizFeedback.className = "feedback";
  quizFeedback.innerHTML = "";

  // shuffle options with tracking correct
  const indexed = sec.options.map((t, i) => ({ text: t, idx: i }));
  quizOrder = shuffle(indexed);
  correctPos = quizOrder.findIndex(x => x.idx === sec.correct);

  quizTitle.textContent = "سؤال الجزء: " + sec.title;
  quizQuestion.textContent = sec.question;

  quizOptions.innerHTML = "";
  quizOrder.forEach((opt, pos) => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="quiz" value="${pos}"> ${opt.text}`;
    quizOptions.appendChild(label);
  });

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");

  startTimer(20); // ✅ 20 ثانية
}

function closeQuiz(){
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  stopTimer();
}

function startTimer(seconds){
  remaining = seconds;
  renderTimer();
  stopTimer();
  countdown = setInterval(() => {
    remaining--;
    renderTimer();
    if(remaining <= 0){
      stopTimer();
      lockedByTimeout = true;
      btnSubmit.disabled = true;

      showFeedback(false, `
        <p><strong>انتهى الوقت ⏱️</strong> سيتم اعتبار المحاولة غير صحيحة.</p>
        <p><strong>التوجيه:</strong> ارجع للشرح وأعد قراءة النقاط الأساسية ثم أعد المحاولة.</p>
        <ul>
          <li>ركّز على الكلمات المفتاحية في التعريف/الفكرة.</li>
          <li>اربط المعلومة بالصورة التوضيحية قبل اختيار الإجابة.</li>
        </ul>
      `);
    }
  }, 1000);
}
function stopTimer(){
  if(countdown) clearInterval(countdown);
  countdown = null;
}
function renderTimer(){
  const mm = String(Math.floor(remaining/60)).padStart(2,"0");
  const ss = String(remaining%60).padStart(2,"0");
  timerEl.textContent = `الوقت: ${mm}:${ss}`;
}

function getSelected(){
  const r = document.querySelector('input[name="quiz"]:checked');
  return r ? parseInt(r.value, 10) : -1;
}

function showFeedback(isCorrect, customHtml){
  const sec = LESSON[state.current];
  quizFeedback.style.display = "block";

  if(isCorrect){
    quizFeedback.className = "feedback feedback-ok";
    quizFeedback.innerHTML = customHtml || sec.ok;

    // unlock next
    state.unlocked = Math.max(state.unlocked, state.current + 2);
    saveState(state);

    // show next button; keep overlay open until click
    btnSubmit.style.display = "none";
    btnRetry.style.display = "none";
    btnGoNext.style.display = "inline-block";

  }else{
    quizFeedback.className = "feedback feedback-bad";
    quizFeedback.innerHTML = customHtml || sec.badLongHtml || "إجابة غير صحيحة.";

    // show retry button
    btnRetry.style.display = "inline-block";
  }
}

// =========================
// Events
// =========================
btnReset.onclick = () => {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

btnPrev.onclick = () => {
  if(state.current > 0){
    state.current--;
    saveState(state);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

btnNext.onclick = () => {
  if(state.current + 1 < state.unlocked){
    state.current++;
    saveState(state);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

btnStartQuiz.onclick = () => openQuiz();
btnCloseOverlay.onclick = () => closeQuiz();
btnBackToReading.onclick = () => closeQuiz();

btnSubmit.onclick = () => {
  // لو انتهى الوقت قبل الضغط
  if(lockedByTimeout) return;

  state.attempts++;
  saveState(state);
  updateProgressUI();

  const chosen = getSelected();
  if(chosen === -1){
    showFeedback(false, `
      <p><strong>لم يتم اختيار إجابة.</strong></p>
      <p>اختر إجابة ثم اضغط “تحقق من الإجابة”.</p>
      <ul>
        <li>اقرأ الخيارات جيدًا قبل الاختيار.</li>
        <li>لا تترك السؤال دون تحديد إجابة.</li>
      </ul>
    `);
    return;
  }

  stopTimer();

  if(chosen === correctPos){
    showFeedback(true);
  }else{
    showFeedback(false);
  }
};

btnRetry.onclick = () => {
  // إعادة المحاولة بنفس الجزء (مع خلط جديد للاختيارات + إعادة المؤقت)
  openQuiz();
};

btnGoNext.onclick = () => {
  // انتقال للجزء التالي بعد ما الطالب شاف النتيجة
  closeQuiz();
  if(state.current + 1 < LESSON.length){
    state.current++;
    saveState(state);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderAll();
  }
};

// First render
renderAll();