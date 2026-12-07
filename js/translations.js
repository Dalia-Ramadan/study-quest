import * as Storage from './storage.js';
export const dict = {
  en: {
    'app.name': 'Study Quest', 'nav.overview': 'Overview', 'nav.quests': 'My Quests', 'nav.generator': 'AI Quest Generator',
    'nav.materials': 'Study Materials', 'nav.focus': 'Focus Room', 'nav.achievements': 'Achievements', 'nav.stats': 'Statistics', 'nav.settings': 'Settings',
    'top.level': 'Level {n}', 'top.xp': '{a} / {b} XP', 'top.notifications': 'Notifications', 'top.language': 'Switch language', 'top.langName': 'العربية',
    'top.profile': 'Profile', 'top.menu': 'Open menu', 'top.guest': 'Adventurer', 'notif.none': 'No new notifications.',
    'common.ok': 'OK', 'common.cancel': 'Cancel', 'common.confirm': 'Confirm',
    'dash.title': 'Foundation ready', 'dash.desc': 'Shared layout, language, and storage are working. The dashboard is built in Phase 3.',
    'dash.toast': 'Send test toast', 'dash.toastMsg': 'Toasts work.', 'dash.state': 'Saved language: {l} · Level {n} · {x} XP'
  },
  ar: {
    'app.name': 'ستادي كويست', 'nav.overview': 'نظرة عامة', 'nav.quests': 'مهامي', 'nav.generator': 'مولّد المهام الذكي',
    'nav.materials': 'المواد الدراسية', 'nav.focus': 'غرفة التركيز', 'nav.achievements': 'الإنجازات', 'nav.stats': 'الإحصائيات', 'nav.settings': 'الإعدادات',
    'top.level': 'المستوى {n}', 'top.xp': '{a} من {b} نقطة', 'top.notifications': 'الإشعارات', 'top.language': 'تغيير اللغة', 'top.langName': 'English',
    'top.profile': 'الملف الشخصي', 'top.menu': 'فتح القائمة', 'top.guest': 'مغامر', 'notif.none': 'لا توجد إشعارات جديدة.',
    'common.ok': 'حسنًا', 'common.cancel': 'إلغاء', 'common.confirm': 'تأكيد',
    'dash.title': 'الأساس جاهز', 'dash.desc': 'التصميم المشترك واللغة والتخزين يعملون. لوحة التحكم تُبنى في المرحلة الثالثة.',
    'dash.toast': 'إرسال إشعار تجريبي', 'dash.toastMsg': 'الإشعارات تعمل.', 'dash.state': 'اللغة المحفوظة: {l} · المستوى {n} · {x} نقطة'
  }
};
export const lang = () => Storage.get().prefs.language;
export function t(key, vars = {}) {
  const s = dict[lang()]?.[key] ?? dict.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}
export function applyLang() {
  const l = lang();
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-placeholder]').forEach(e => e.setAttribute('placeholder', t(e.dataset.i18nPlaceholder)));
}
export function setLang(l) { Storage.update(s => { s.prefs.language = l; }); applyLang(); }
Object.assign(dict.en, {
  'err.required': 'This field is required.', 'err.minutes': 'Enter a number from 10 to 240.',
  'ob.title': 'Begin your journey', 'ob.sub': 'Tell us about your studies so your first quests fit you.', 'ob.name': 'Student name', 'ob.major': 'University major',
  'ob.goals': 'Study goals', 'ob.duration': 'Preferred study session (minutes)', 'ob.challenges': 'Current challenges', 'ob.start': 'Start your quest',
  'ch.procrastination': 'Procrastination', 'ch.phone': 'Phone distractions', 'ch.time': 'Poor time management', 'ch.consistency': 'Staying consistent', 'ch.understanding': 'Understanding study material',
  'cat.studying': 'Studying', 'cat.revision': 'Revision', 'cat.assignments': 'Assignments', 'cat.reading': 'Reading', 'cat.programming': 'Programming', 'cat.personal': 'Personal Development', 'cat.detox': 'Digital Detox',
  'diff.easy': 'Easy', 'diff.medium': 'Medium', 'diff.hard': 'Hard', 'st.pending': 'Active', 'st.done': 'Completed',
  'q.minutes': '{n} min', 'q.xp': '+{n} XP', 'q.steps': 'Steps', 'q.complete': 'Complete quest', 'q.completed': 'Completed',
  'q.done': 'Quest complete! +{n} XP', 'q.levelup': 'Level up! You reached level {n}.', 'ach.unlocked': 'Achievement unlocked: {name}',
  'ach.first': 'First Quest', 'ach.early': 'Early Bird', 'ach.focus': 'Focus Master', 'ach.consistency': 'Consistency', 'ach.hunter': 'Quest Hunter', 'ach.scholar': 'Scholar',
  'dash.title': 'Overview', 'dash.hello': 'Welcome back, {name}', 'dash.motivation': 'One focused quest today beats a perfect plan tomorrow.', 'dash.today': "Today's quests",
  'dash.week': 'XP in the last 7 days', 'dash.streak': 'Streak', 'dash.best': 'Longest streak', 'dash.completed': 'Completed quests', 'dash.totalxp': 'Total XP', 'dash.level': 'Level',
  'dash.empty': 'No active quests. Generate some to begin.', 'days': '{n} days',
  'qa.generate': 'Generate new quest', 'qa.focus': 'Start focus session', 'qa.upload': 'Upload study material', 'qa.ach': 'View achievements',
  'qp.title': 'My Quests', 'qp.empty': 'No quests match these filters.', 'f.all': 'All', 'f.category': 'Category', 'f.difficulty': 'Difficulty', 'f.status': 'Status',
  'f.sort': 'Sort by', 'f.none': 'Newest', 'f.duration': 'Duration', 'f.xp': 'XP reward',
  'gen.title': 'AI Quest Generator', 'gen.demo': 'Demo generator: it builds quests from rule-based templates. It is not connected to a real AI service.',
  'gen.subject': 'Subject', 'gen.goal': 'Study goal', 'gen.time': 'Available time (minutes)', 'gen.count': 'Number of quests', 'gen.type': 'Challenge type', 'gen.any': 'Any',
  'gen.btn': 'Generate quests', 'gen.saved': '{n} quests added to My Quests.', 'gen.view': 'View My Quests'
});
Object.assign(dict.ar, {
  'err.required': 'هذا الحقل مطلوب.', 'err.minutes': 'أدخل رقمًا من 10 إلى 240.',
  'ob.title': 'ابدأ رحلتك', 'ob.sub': 'عرّفنا بدراستك لتناسبك مهامك الأولى.', 'ob.name': 'اسم الطالب', 'ob.major': 'التخصص الجامعي',
  'ob.goals': 'أهداف الدراسة', 'ob.duration': 'مدة جلسة المذاكرة المفضلة (دقائق)', 'ob.challenges': 'التحديات الحالية', 'ob.start': 'ابدأ مهمتك',
  'ch.procrastination': 'التسويف', 'ch.phone': 'تشتت الهاتف', 'ch.time': 'ضعف تنظيم الوقت', 'ch.consistency': 'الاستمرارية', 'ch.understanding': 'فهم المواد الدراسية',
  'cat.studying': 'مذاكرة', 'cat.revision': 'مراجعة', 'cat.assignments': 'واجبات', 'cat.reading': 'قراءة', 'cat.programming': 'برمجة', 'cat.personal': 'تطوير شخصي', 'cat.detox': 'تقليل الشاشات',
  'diff.easy': 'سهل', 'diff.medium': 'متوسط', 'diff.hard': 'صعب', 'st.pending': 'نشطة', 'st.done': 'مكتملة',
  'q.minutes': '{n} دقيقة', 'q.xp': '+{n} نقطة', 'q.steps': 'الخطوات', 'q.complete': 'أكمل المهمة', 'q.completed': 'مكتملة',
  'q.done': 'اكتملت المهمة! +{n} نقطة', 'q.levelup': 'ارتقيت! وصلت إلى المستوى {n}.', 'ach.unlocked': 'إنجاز جديد: {name}',
  'ach.first': 'أول مهمة', 'ach.early': 'الطائر المبكر', 'ach.focus': 'سيد التركيز', 'ach.consistency': 'المواظبة', 'ach.hunter': 'صائد المهام', 'ach.scholar': 'العالِم',
  'dash.title': 'نظرة عامة', 'dash.hello': 'أهلًا بعودتك، {name}', 'dash.motivation': 'مهمة واحدة مركّزة اليوم أفضل من خطة مثالية غدًا.', 'dash.today': 'مهام اليوم',
  'dash.week': 'النقاط في آخر 7 أيام', 'dash.streak': 'التتابع', 'dash.best': 'أطول تتابع', 'dash.completed': 'المهام المكتملة', 'dash.totalxp': 'إجمالي النقاط', 'dash.level': 'المستوى',
  'dash.empty': 'لا توجد مهام نشطة. ولّد بعضها لتبدأ.', 'days': '{n} أيام',
  'qa.generate': 'ولّد مهمة جديدة', 'qa.focus': 'ابدأ جلسة تركيز', 'qa.upload': 'ارفع مادة دراسية', 'qa.ach': 'عرض الإنجازات',
  'qp.title': 'مهامي', 'qp.empty': 'لا توجد مهام تطابق هذه التصفية.', 'f.all': 'الكل', 'f.category': 'الفئة', 'f.difficulty': 'الصعوبة', 'f.status': 'الحالة',
  'f.sort': 'ترتيب حسب', 'f.none': 'الأحدث', 'f.duration': 'المدة', 'f.xp': 'مكافأة النقاط',
  'gen.title': 'مولّد المهام الذكي', 'gen.demo': 'مولّد تجريبي: يبني المهام من قوالب بقواعد ثابتة، وليس متصلًا بخدمة ذكاء اصطناعي حقيقية.',
  'gen.subject': 'المادة', 'gen.goal': 'هدف الدراسة', 'gen.time': 'الوقت المتاح (دقائق)', 'gen.count': 'عدد المهام', 'gen.type': 'نوع التحدي', 'gen.any': 'أي نوع',
  'gen.btn': 'ولّد المهام', 'gen.saved': 'أُضيفت {n} مهام إلى مهامي.', 'gen.view': 'عرض مهامي'
});
Object.assign(dict.en, {
  'l.title': 'Your Studies. Your Quests. Your Next Level.', 'l.desc': 'Turn your everyday study routine into an adventure. Complete quests, earn XP, unlock achievements, and become the best version of yourself.',
  'l.cta': 'Start Your Journey', 'l.explore': 'Explore Features', 'l.open': 'Open dashboard', 'l.how': 'How it works', 'l.features': 'Main features',
  'l.s1': 'Set your goals', 'l.s1d': 'Tell us your major, goals and challenges.', 'l.s2': 'Generate personalized quests', 'l.s2d': 'Get missions that fit your subject and time.',
  'l.s3': 'Complete study missions', 'l.s3d': 'Work through steps and focus sessions.', 'l.s4': 'Earn XP and level up', 'l.s4d': 'Build streaks and unlock achievements.',
  'l.f1': 'AI-style study quests', 'l.f1d': 'Rule-based demo generator, ready for a real AI backend.', 'l.f2': 'Smart study materials', 'l.f2d': 'Upload PDF, TXT or DOCX files.',
  'l.f3': 'Focus timer', 'l.f3d': 'Pomodoro sessions that reward you.', 'l.f4': 'Gamification', 'l.f4d': 'XP, levels, streaks and achievements.',
  'l.f5': 'Progress tracking', 'l.f5d': 'Statistics from your real activity.', 'l.f6': 'Digital detox challenges', 'l.f6d': 'Quests that keep your phone away.',
  'l.final': 'Ready for your first quest?', 'l.foot': 'Study Quest · a gamified study platform for university students.',
  'ap.title': 'Achievements', 'ap.unlocked': 'Unlocked', 'ap.locked': 'Locked', 'ap.count': '{a} of {b} unlocked',
  'ach.first.d': 'Complete your first quest.', 'ach.early.d': 'Complete a quest in the morning (before 12:00).', 'ach.focus.d': 'Complete 5 focus sessions.',
  'ach.consistency.d': 'Reach a 3-day streak.', 'ach.hunter.d': 'Complete 10 quests.', 'ach.scholar.d': 'Complete 25 quests.'
});
Object.assign(dict.ar, {
  'l.title': 'دراستك. مهامك. مستواك التالي.', 'l.desc': 'حوّل روتين مذاكرتك اليومي إلى مغامرة. أنجز المهام، اكسب النقاط، افتح الإنجازات، وكن أفضل نسخة من نفسك.',
  'l.cta': 'ابدأ رحلتك', 'l.explore': 'استكشف المزايا', 'l.open': 'افتح لوحة التحكم', 'l.how': 'كيف يعمل', 'l.features': 'المزايا الرئيسية',
  'l.s1': 'حدد أهدافك', 'l.s1d': 'أخبرنا بتخصصك وأهدافك وتحدياتك.', 'l.s2': 'ولّد مهامًا مخصصة', 'l.s2d': 'مهام تناسب مادتك ووقتك.',
  'l.s3': 'أنجز مهام المذاكرة', 'l.s3d': 'اتبع الخطوات وجلسات التركيز.', 'l.s4': 'اكسب النقاط وارتقِ', 'l.s4d': 'ابنِ تتابعًا وافتح الإنجازات.',
  'l.f1': 'مهام دراسية ذكية', 'l.f1d': 'مولّد تجريبي بقواعد ثابتة، جاهز لربطه بذكاء اصطناعي حقيقي.', 'l.f2': 'مواد دراسية ذكية', 'l.f2d': 'ارفع ملفات PDF أو TXT أو DOCX.',
  'l.f3': 'مؤقت التركيز', 'l.f3d': 'جلسات بومودورو تكافئك.', 'l.f4': 'التلعيب', 'l.f4d': 'نقاط ومستويات وتتابع وإنجازات.',
  'l.f5': 'تتبع التقدم', 'l.f5d': 'إحصائيات من نشاطك الفعلي.', 'l.f6': 'تحديات تقليل الشاشات', 'l.f6d': 'مهام تُبعد هاتفك عنك.',
  'l.final': 'جاهز لأول مهمة؟', 'l.foot': 'ستادي كويست · منصة مذاكرة بطابع الألعاب لطلاب الجامعات.',
  'ap.title': 'الإنجازات', 'ap.unlocked': 'مفتوح', 'ap.locked': 'مقفل', 'ap.count': 'تم فتح {a} من {b}',
  'ach.first.d': 'أكمل أول مهمة لك.', 'ach.early.d': 'أكمل مهمة في الصباح (قبل 12:00).', 'ach.focus.d': 'أكمل 5 جلسات تركيز.',
  'ach.consistency.d': 'حقق تتابع 3 أيام.', 'ach.hunter.d': 'أكمل 10 مهام.', 'ach.scholar.d': 'أكمل 25 مهمة.'
});
Object.assign(dict.en, {
  'mat.title': 'Study Materials', 'mat.drop': 'Drag a file here, or press to choose one', 'mat.formats': 'PDF, TXT or DOCX · up to 5 MB',
  'mat.err.type': 'Unsupported file type. Use PDF, TXT or DOCX.', 'mat.err.size': 'The file is larger than 5 MB.', 'mat.err.empty': 'The file is empty.',
  'mat.err.noText': 'No text could be extracted (it may be a scanned PDF).', 'mat.err.read': 'Could not read this file.',
  'mat.reading': 'Reading {name}…', 'mat.extracted': 'Text extracted', 'mat.remove': 'Remove', 'mat.removed': 'File removed.', 'mat.words': '{n} words',
  'mat.preview': 'Text preview', 'mat.list': 'Your materials', 'mat.empty': 'No materials uploaded yet.',
  'mat.ai': 'Summaries, flashcards, quizzes and study quests need AI analysis through a secure backend, which is not connected in this version. Only text extraction runs here.',
  'fo.title': 'Focus Room', 'fo.focus': 'Focus', 'fo.short': 'Short break', 'fo.long': 'Long break', 'fo.start': 'Start', 'fo.pause': 'Pause', 'fo.resume': 'Resume', 'fo.reset': 'Reset',
  'fo.sessions': 'Focus sessions today', 'fo.minutes': 'Focus minutes today', 'fo.phone': 'Keep your phone out of reach during focus sessions.', 'fo.done': 'Focus session complete! +{n} XP',
  'sp.title': 'Statistics', 'sp.hours': 'Study hours', 'sp.rate': 'Quest completion rate', 'sp.focus': 'Focus sessions', 'sp.weekly': 'Study minutes in the last 7 days',
  'se.title': 'Settings', 'se.profile': 'Profile', 'se.prefs': 'Preferences', 'se.appearance': 'Appearance', 'se.notif': 'Notifications', 'se.data': 'Data', 'se.save': 'Save changes', 'se.saved': 'Settings saved.',
  'se.dark': 'Dark theme (the only theme in this version)', 'se.lang': 'Language', 'se.toasts': 'Show toast notifications', 'se.reset': 'Reset demo data',
  'se.resetConfirm': 'This deletes all your progress and settings. This cannot be undone.', 'se.diff': 'Default difficulty', 'se.reset.done': 'Data reset.'
});
Object.assign(dict.ar, {
  'mat.title': 'المواد الدراسية', 'mat.drop': 'اسحب ملفًا هنا، أو اضغط لاختياره', 'mat.formats': 'PDF أو TXT أو DOCX · حتى 5 ميجابايت',
  'mat.err.type': 'نوع الملف غير مدعوم. استخدم PDF أو TXT أو DOCX.', 'mat.err.size': 'حجم الملف أكبر من 5 ميجابايت.', 'mat.err.empty': 'الملف فارغ.',
  'mat.err.noText': 'تعذّر استخراج نص (ربما هو ملف PDF ممسوح ضوئيًا).', 'mat.err.read': 'تعذّرت قراءة هذا الملف.',
  'mat.reading': 'جارٍ قراءة {name}…', 'mat.extracted': 'تم استخراج النص', 'mat.remove': 'حذف', 'mat.removed': 'تم حذف الملف.', 'mat.words': '{n} كلمة',
  'mat.preview': 'معاينة النص', 'mat.list': 'موادك', 'mat.empty': 'لم تُرفع مواد بعد.',
  'mat.ai': 'الملخصات والبطاقات والاختبارات والمهام الدراسية تحتاج تحليلًا بالذكاء الاصطناعي عبر خادم آمن، وهو غير متصل في هذه النسخة. هنا يعمل استخراج النص فقط.',
  'fo.title': 'غرفة التركيز', 'fo.focus': 'تركيز', 'fo.short': 'استراحة قصيرة', 'fo.long': 'استراحة طويلة', 'fo.start': 'ابدأ', 'fo.pause': 'إيقاف مؤقت', 'fo.resume': 'استئناف', 'fo.reset': 'إعادة ضبط',
  'fo.sessions': 'جلسات التركيز اليوم', 'fo.minutes': 'دقائق التركيز اليوم', 'fo.phone': 'أبعد هاتفك عن متناولك أثناء جلسات التركيز.', 'fo.done': 'اكتملت جلسة التركيز! +{n} نقطة',
  'sp.title': 'الإحصائيات', 'sp.hours': 'ساعات المذاكرة', 'sp.rate': 'نسبة إنجاز المهام', 'sp.focus': 'جلسات التركيز', 'sp.weekly': 'دقائق المذاكرة في آخر 7 أيام',
  'se.title': 'الإعدادات', 'se.profile': 'الملف الشخصي', 'se.prefs': 'التفضيلات', 'se.appearance': 'المظهر', 'se.notif': 'الإشعارات', 'se.data': 'البيانات', 'se.save': 'حفظ التغييرات', 'se.saved': 'تم حفظ الإعدادات.',
  'se.dark': 'السمة الداكنة (السمة الوحيدة في هذه النسخة)', 'se.lang': 'اللغة', 'se.toasts': 'إظهار الإشعارات المنبثقة', 'se.reset': 'إعادة ضبط البيانات التجريبية',
  'se.resetConfirm': 'سيؤدي هذا إلى حذف كل تقدمك وإعداداتك، ولا يمكن التراجع عنه.', 'se.diff': 'الصعوبة الافتراضية', 'se.reset.done': 'تمت إعادة ضبط البيانات.'
});

export const daysText = n => lang() === 'ar' ? (n === 0 ? '0 يوم' : n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : n <= 10 ? `${n} أيام` : `${n} يومًا`) : `${n} ${n === 1 ? 'day' : 'days'}`;
Object.assign(dict.en, {
  'lv.title': 'LEVEL UP!', 'lv.sub': 'You reached level {n}', 'lv.go': 'Keep going', 'mas.label': 'Tip from {name}',
  'mas.t0': '{name} here! No active quests right now. Generate a new one and let us go.', 'mas.t1': '{name} here! You have {n} active quests. Pick one and finish it today.',
  'mas.t2': '{xp} XP to reach level {n}. You can do it!', 'mas.t3': 'Put your phone in another room for one focus session.',
  'mas.t4': 'Short sessions count. Even 25 focused minutes earns XP.', 'mas.t5': 'Stuck? Do just the first step of the quest.', 'mas.t6': 'Your streak is {n} days. Keep it alive!'
});
Object.assign(dict.ar, {
  'lv.title': 'مستوى جديد!', 'lv.sub': 'وصلت إلى المستوى {n}', 'lv.go': 'كمّل', 'mas.label': 'نصيحة من {name}',
  'mas.t0': 'أنا {name}! مفيش مهام نشطة دلوقتي. ولّدي مهمة جديدة وهيّا بينا.', 'mas.t1': 'أنا {name}! عندك {n} مهام نشطة. اختاري واحدة وخلّصيها النهارده.',
  'mas.t2': 'باقي {xp} نقطة وتوصلي للمستوى {n}. تقدري!', 'mas.t3': 'حطي موبايلك في أوضة تانية طول جلسة تركيز واحدة.',
  'mas.t4': 'الجلسات القصيرة بتحسب. حتى 25 دقيقة تركيز بتجيب نقاط.', 'mas.t5': 'واقفة؟ اعملي أول خطوة بس من المهمة.', 'mas.t6': 'تتابعك {n} أيام. حافظي عليه!'
});
Object.assign(dict.en, {
  'mat.ai': 'These tools are automatic, not AI. Summaries and questions from a real AI model need a secure backend, which is not connected yet.',
  'mat.err.quota': 'Not enough browser storage to keep the full text, so study tools are unavailable for this file.',
  'tool.summary': 'Summary', 'tool.cards': 'Flashcards', 'tool.exam': 'Exam',
  'tool.auto': 'Automatic tools (no AI): sentences are picked by word frequency, and questions are fill-in-the-blank built from your text.',
  'tool.noText': 'Upload this file again to enable study tools.', 'tool.trunc': 'Only the first 30,000 characters are used.', 'tool.short': 'This material is too short for this tool.',
  'tool.flip': 'Show / hide answer', 'tool.next': 'Next', 'tool.prev': 'Previous', 'tool.counter': '{a} of {b}',
  'ex.submit': 'Submit answers', 'ex.score': 'You scored {a} of {b}', 'ex.xp': 'Exam passed! +{n} XP', 'ex.pass': 'Passed', 'ex.fail': 'Below 60%. Try again to earn XP.',
  'ex.q': 'Question {n}', 'ex.answered': 'Answer every question first.', 'ex.xpDone': 'XP for this material was already earned.', 'ex.close': 'Close',
  'ex.hint': 'Score 60% or more to earn 5 XP per correct answer (once per material).', 'ex.correct': 'Correct answer: {a}', 'ex.retry': 'Try again'
});
Object.assign(dict.ar, {
  'mat.ai': 'هذه الأدوات تلقائية وليست ذكاءً اصطناعيًا. التلخيص والأسئلة بنموذج ذكاء اصطناعي حقيقي يحتاجان خادمًا آمنًا ولم يُربط بعد.',
  'mat.err.quota': 'لا توجد مساحة كافية في المتصفح لحفظ النص كاملًا، فأدوات المذاكرة غير متاحة لهذا الملف.',
  'tool.summary': 'ملخص', 'tool.cards': 'كروت مراجعة', 'tool.exam': 'امتحان',
  'tool.auto': 'أدوات تلقائية (بدون ذكاء اصطناعي): تُختار الجمل حسب تكرار الكلمات، والأسئلة من نوع "أكمل الفراغ" مبنية من نصك.',
  'tool.noText': 'ارفع هذا الملف مرة أخرى لتفعيل أدوات المذاكرة.', 'tool.trunc': 'يُستخدم أول 30,000 حرف فقط.', 'tool.short': 'هذه المادة قصيرة جدًا لهذه الأداة.',
  'tool.flip': 'إظهار / إخفاء الإجابة', 'tool.next': 'التالي', 'tool.prev': 'السابق', 'tool.counter': '{a} من {b}',
  'ex.submit': 'أرسل الإجابات', 'ex.score': 'نتيجتك {a} من {b}', 'ex.xp': 'نجحت في الامتحان! +{n} نقطة', 'ex.pass': 'ناجح', 'ex.fail': 'أقل من 60%. حاول مرة أخرى لتكسب النقاط.',
  'ex.q': 'سؤال {n}', 'ex.answered': 'أجب عن كل الأسئلة أولًا.', 'ex.xpDone': 'نقاط هذه المادة كُسبت من قبل.', 'ex.close': 'إغلاق',
  'ex.hint': 'انجح بنسبة 60% أو أكثر لتكسب 5 نقاط عن كل إجابة صحيحة (مرة واحدة لكل مادة).', 'ex.correct': 'الإجابة الصحيحة: {a}', 'ex.retry': 'حاول مرة أخرى'
});
Object.assign(dict.en, {
  'tool.aisummary': 'AI summary', 'tool.aiexam': 'AI exam',
  'ai.consent': 'To use AI, the first 15,000 characters of this material are sent to our server and then to the free tier of Google Gemini. On the free tier, Google may use the content to improve its products, so do not use private material. Continue?',
  'ai.loading': 'Asking the AI… this can take a few seconds.', 'ai.err.network': 'Could not reach the AI server.', 'ai.err.limit': 'The free AI limit was reached for now.',
  'ai.err.config': 'The AI server is not configured yet.', 'ai.err.generic': 'The AI could not answer.', 'ai.fallback': 'Showing the automatic version instead.',
  'ai.badge': 'Generated by AI. It may contain mistakes, so check it against your material.'
});
Object.assign(dict.ar, {
  'tool.aisummary': 'ملخص بالذكاء الاصطناعي', 'tool.aiexam': 'امتحان بالذكاء الاصطناعي',
  'ai.consent': 'لاستخدام الذكاء الاصطناعي سيُرسل أول 15,000 حرف من هذه المادة إلى خادمنا ثم إلى الخطة المجانية من Google Gemini. في الخطة المجانية قد تستخدم Google المحتوى لتحسين منتجاتها، فلا تستخدم مواد خاصة. هل تتابع؟',
  'ai.loading': 'جارٍ سؤال الذكاء الاصطناعي… قد يستغرق ثواني.', 'ai.err.network': 'تعذّر الوصول إلى خادم الذكاء الاصطناعي.', 'ai.err.limit': 'تم الوصول إلى الحد المجاني للذكاء الاصطناعي حاليًا.',
  'ai.err.config': 'خادم الذكاء الاصطناعي غير مُهيَّأ بعد.', 'ai.err.generic': 'لم يستطع الذكاء الاصطناعي الإجابة.', 'ai.fallback': 'سيتم عرض النسخة التلقائية بدلًا منه.',
  'ai.badge': 'أنشأه الذكاء الاصطناعي وقد يحتوي على أخطاء، فراجعه مع مادتك.'
});
Object.assign(dict.en, { 'mat.ai.on': 'The AI buttons send the first 15,000 characters of a material to our server and to Google Gemini (free tier: Google may use content to improve its products), so do not use private material. The other tools run only in your browser.' });
Object.assign(dict.ar, { 'mat.ai.on': 'أزرار الذكاء الاصطناعي ترسل أول 15,000 حرف من المادة إلى خادمنا ثم إلى Google Gemini (الخطة المجانية: قد تستخدم Google المحتوى لتحسين منتجاتها)، فلا تستخدم مواد خاصة. باقي الأدوات تعمل داخل متصفحك فقط.' });
Object.assign(dict.en, {
  'chat.ph': 'Ask Zizo about studying…', 'chat.send': 'Send', 'chat.note': 'AI can make mistakes. Your messages go to Google Gemini (free tier). Chats are not saved.',
  'ai.consent.chat': 'Your messages in this chat are sent to our server and then to the free tier of Google Gemini, which may use them to improve its products. Do not write private information. Continue?'
});
Object.assign(dict.ar, {
  'chat.ph': 'اسأل زيزو عن المذاكرة…', 'chat.send': 'إرسال', 'chat.note': 'قد يخطئ الذكاء الاصطناعي. تُرسل رسائلك إلى Google Gemini (الخطة المجانية). لا تُحفظ المحادثات.',
  'ai.consent.chat': 'رسائلك في هذه المحادثة تُرسل إلى خادمنا ثم إلى الخطة المجانية من Google Gemini، وقد تستخدمها Google لتحسين منتجاتها. لا تكتب معلومات خاصة. هل تتابع؟'
});
Object.assign(dict.en, { 'chat.new': 'New chat', 'chat.note': 'AI can make mistakes. Your messages go to Google Gemini (free tier). The chat is kept only until you close this tab.' });
Object.assign(dict.ar, { 'chat.new': 'محادثة جديدة', 'chat.note': 'قد يخطئ الذكاء الاصطناعي. تُرسل رسائلك إلى Google Gemini (الخطة المجانية). تبقى المحادثة حتى تغلق هذا التبويب فقط.' });
Object.assign(dict.en, {
  'boss.title': 'Daily Boss', 'boss.hint': 'Tick each step when you finish it. When all are done, defeat the boss.', 'boss.hp': 'Boss HP {n}%', 'boss.defeat': 'Defeat the boss',
  'boss.won': 'Defeated today', 'boss.wonNote': 'You won! A new boss arrives tomorrow.', 'boss.done': 'Boss defeated! +{n} XP',
  'ach.slayer': 'Boss Slayer', 'ach.slayer.d': 'Defeat your first daily boss.', 'ach.bossmaster': 'Boss Master', 'ach.bossmaster.d': 'Defeat 5 daily bosses.',
  'lv.evolved': 'Zizo got a new look!'
});
Object.assign(dict.ar, {
  'boss.title': 'زعيم اليوم', 'boss.hint': 'علّم كل خطوة بعد إنجازها. عند اكتمالها اهزم الزعيم.', 'boss.hp': 'صحة الزعيم {n}%', 'boss.defeat': 'اهزم الزعيم',
  'boss.won': 'تم هزيمته اليوم', 'boss.wonNote': 'لقد فزت! يصل زعيم جديد غدًا.', 'boss.done': 'هزمت الزعيم! +{n} نقطة',
  'ach.slayer': 'قاهر الزعماء', 'ach.slayer.d': 'اهزم أول زعيم يومي.', 'ach.bossmaster': 'سيد الزعماء', 'ach.bossmaster.d': 'اهزم 5 زعماء يوميين.',
  'lv.evolved': 'زيزو ظهر بشكل جديد!'
});
