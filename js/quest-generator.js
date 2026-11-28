// DEMO rule-based generator. generateQuests() is the seam: swap its body for a fetch() to a secure backend later.
import { lang } from './translations.js';
import { clamp } from './utils.js';
const T = {
  studying: { t: [['Deep dive: {g}', 'تعمّق في: {g}'], ['Study {s} with your phone away', 'ذاكر {s} والهاتف بعيد عنك']],
    d: ['Work through your {s} material and focus on: {g}.', 'راجع مادة {s} وركّز على: {g}.'],
    s: [[['Read the topic once', 'Write 3 key points', 'Explain it aloud from memory'], ['اقرأ الموضوع مرة', 'اكتب 3 نقاط أساسية', 'اشرحه بصوت عالٍ من الذاكرة']]] },
  revision: { t: [['Rapid review of {s}', 'مراجعة سريعة لـ {s}'], ['Recall test: {g}', 'اختبار استرجاع: {g}']],
    d: ['Revisit what you already studied in {s} and test yourself on {g}.', 'راجع ما درسته في {s} واختبر نفسك في {g}.'],
    s: [[['Close your notes', 'Write everything you remember', 'Check gaps and fix them'], ['أغلق ملاحظاتك', 'اكتب كل ما تتذكره', 'راجع الثغرات وأصلحها']]] },
  assignments: { t: [['Move your {s} assignment forward', 'تقدّم في واجب {s}'], ['Outline work on {g}', 'ضع خطة عمل لـ {g}']],
    d: ['Make concrete progress on a {s} assignment related to {g}.', 'حقّق تقدمًا فعليًا في واجب {s} المتعلق بـ {g}.'],
    s: [[['List what is required', 'Finish the hardest part first', 'Review before submitting'], ['اكتب المطلوب', 'أنهِ الجزء الأصعب أولًا', 'راجع قبل التسليم']]] },
  reading: { t: [['Read and annotate: {g}', 'اقرأ ودوّن ملاحظات: {g}'], ['Summarize a chapter of {s}', 'لخّص فصلًا من {s}']],
    d: ['Read a section of {s} that supports your goal: {g}.', 'اقرأ جزءًا من {s} يخدم هدفك: {g}.'],
    s: [[['Skim headings first', 'Read and highlight', 'Write a 5-line summary'], ['تصفّح العناوين أولًا', 'اقرأ ورسّخ بالتظليل', 'اكتب ملخصًا من 5 أسطر']]] },
  programming: { t: [['Practice problems: {s}', 'تمارين عملية: {s}'], ['Build something small: {g}', 'ابنِ شيئًا صغيرًا: {g}']],
    d: ['Apply {s} in code to reach your goal: {g}.', 'طبّق {s} بالكود لتحقق هدفك: {g}.'],
    s: [[['Pick a small problem', 'Solve it without copying', 'Refactor and note what you learned'], ['اختر مسألة صغيرة', 'احلّها دون نسخ', 'حسّن الكود ودوّن ما تعلمته']]] },
  personal: { t: [['Plan your next study week', 'خطط لأسبوعك الدراسي القادم'], ['Reflect on your progress in {s}', 'قيّم تقدمك في {s}']],
    d: ['Take a short step that supports your long-term goal: {g}.', 'خطوة قصيرة تدعم هدفك بعيد المدى: {g}.'],
    s: [[['Write what worked this week', 'Pick one thing to improve', 'Schedule your next session'], ['اكتب ما نجح هذا الأسبوع', 'اختر شيئًا لتحسينه', 'حدّد موعد جلستك القادمة']]] },
  detox: { t: [['Phone-free study block: {s}', 'جلسة دراسة بدون هاتف: {s}'], ['Digital detox hour', 'ساعة بدون شاشات']],
    d: ['Study {s} with your phone out of reach to protect your focus on {g}.', 'ذاكر {s} والهاتف بعيدًا لتحمي تركيزك في {g}.'],
    s: [[['Put the phone in another room', 'Set a timer', 'Study until it ends, then note your focus level'], ['ضع الهاتف في غرفة أخرى', 'اضبط مؤقتًا', 'ذاكر حتى ينتهي ثم قيّم تركيزك']]] }
};
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
export function generate({ subject, goal, minutes, difficulty, count, type }) {
  const L = lang() === 'ar' ? 1 : 0, s = subject.trim(), g = (goal || subject).trim();
  const coding = /program|code|software|computer|algorithm|برمج|حاسب|كود/i.test(s + ' ' + g);
  const pool = type && type !== 'any' ? [type] : shuffle(Object.keys(T).filter(c => coding || c !== 'programming'));
  const factor = { easy: .8, medium: 1, hard: 1.25 }[difficulty] || 1, base = clamp(Math.round(minutes / count / 5) * 5, 10, 120);
  const fill = x => x.replace(/\{s\}/g, s).replace(/\{g\}/g, g);
  return Array.from({ length: count }, (_, i) => {
    const c = pool[i % pool.length], tp = T[c], k = Math.floor(i / pool.length), set = pick(tp.s), ti = tp.t[(k + i) % tp.t.length];
    const tr = [0, 1].map(l => ({ title: fill(ti[l]), description: fill(tp.d[l]), steps: set[l].map(fill) }));
    // tr holds both languages so a quest displays in whichever language the UI uses.
    return { ...tr[L], tr: { en: tr[0], ar: tr[1] }, category: c, difficulty, durationMin: clamp(Math.round(base * factor / 5) * 5, 10, 150) };
  });
}
export const generateQuests = async input => generate(input);