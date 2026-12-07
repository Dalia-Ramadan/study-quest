// Daily Boss: one 3-step challenge per day, same all day, 120 XP once when all steps are done.
import * as S from './storage.js';
import { XP, awardXP, touchStreak } from './gamification.js';
import { check } from './achievements.js';
import { lang } from './translations.js';
import { dateKey } from './utils.js';
const T = [
  { n: ['The Procrastination Dragon', 'تنين التسويف'], d: ['It sleeps on your to-do list. Wake it up and beat it before it grows.', 'ينام على قائمة مهامك. أيقظه واهزمه قبل أن يكبر.'],
    s: [['Put your phone in another room', 'Study {s} for 25 focused minutes', 'Write a 5-line summary of {g}'], ['ضع هاتفك في غرفة أخرى', 'ذاكر {s} لمدة 25 دقيقة بتركيز', 'اكتب ملخصًا من 5 أسطر عن {g}']] },
  { n: ['The Exam Golem', 'عملاق الامتحان'], d: ['Made of old questions. Break it with practice.', 'مصنوع من أسئلة قديمة. حطّمه بالتدريب.'],
    s: [['Solve 10 practice questions on {s} without notes', 'Check your answers and mark your mistakes', 'Re-solve the questions you missed'], ['حل 10 أسئلة تدريبية في {s} بدون ملاحظات', 'صحّح إجاباتك وضع علامة على أخطائك', 'أعد حل الأسئلة التي أخطأت فيها']] },
  { n: ['The Forgetful Wraith', 'شبح النسيان'], d: ['It steals what you learned yesterday. Take it back.', 'يسرق ما تعلمته أمس. استعده.'],
    s: [['Close your notes and write everything you remember about {g}', 'Open your notes and fill the gaps', 'Say the three hardest points out loud'], ['أغلق ملاحظاتك واكتب كل ما تتذكره عن {g}', 'افتح ملاحظاتك وأكمل النقص', 'قل أصعب ثلاث نقاط بصوت عالٍ']] },
  { n: ['The Lecture Hydra', 'هيدرا المحاضرات'], d: ['Cut off one head: finish one full lecture.', 'اقطع رأسًا واحدة: أنهِ محاضرة كاملة.'],
    s: [['Watch or read one lecture of {s}', 'Pause and write the 3 key ideas', 'Explain them in your own words'], ['شاهد أو اقرأ محاضرة واحدة من {s}', 'توقف واكتب 3 أفكار رئيسية', 'اشرحها بأسلوبك']] },
  { n: ['The Deadline Troll', 'غول الموعد النهائي'], d: ['It hides under your assignments. Do the scary part first.', 'يختبئ تحت واجباتك. ابدأ بالجزء المخيف أولًا.'],
    s: [['List what your {s} assignment needs', 'Do the hardest part first for 25 minutes', 'Write what is left and when you will do it'], ['اكتب ما يحتاجه واجب {s}', 'ابدأ بأصعب جزء لمدة 25 دقيقة', 'اكتب ما تبقى وموعد إنجازه']] },
  { n: ['The Distraction Phantom', 'شبح التشتت'], d: ['It lives in your phone. Starve it for two sessions.', 'يعيش في هاتفك. جوّعه لجلستين.'],
    s: [['Start a 25 minute session in the Focus Room', 'Take a 5 minute break without your phone', 'Do a second focus session on {s}'], ['ابدأ جلسة 25 دقيقة في غرفة التركيز', 'خذ استراحة 5 دقائق بدون هاتف', 'أنجز جلسة تركيز ثانية في {s}']] }
];
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export const bossIndex = date => hash(date) % T.length;
const fill = (x, s, g) => x.replace(/\{s\}/g, s).replace(/\{g\}/g, g);
function ensure() {
  const today = dateKey();
  if (S.get().boss?.date !== today) S.update(s => { s.boss = { date: today, idx: bossIndex(today), done: [false, false, false], status: 'pending' }; });
  return S.get().boss;
}
export function getBoss() {
  const b = ensure(), L = lang() === 'ar' ? 1 : 0, p = S.get().profile, tp = T[b.idx % T.length];
  const s = (p.major || p.goals || (L ? 'دراستك' : 'your studies')).trim(), g = (p.goals || s).trim();
  const done = Array.isArray(b.done) && b.done.length === 3 ? b.done.map(Boolean) : [false, false, false];
  return { date: b.date, status: b.status === 'defeated' ? 'defeated' : 'pending', name: tp.n[L], desc: tp.d[L], steps: tp.s[L].map(x => fill(x, s, g)),
    done, hp: Math.round(done.filter(x => !x).length / 3 * 100), reward: XP.boss };
}
export function setStep(i, value) {
  ensure();
  S.update(s => {
    if (s.boss.status === 'defeated' || !(i >= 0 && i < 3)) return;
    if (!Array.isArray(s.boss.done) || s.boss.done.length !== 3) s.boss.done = [false, false, false];
    s.boss.done[i] = !!value;
  });
}
// Returns null unless every step is done and the boss is still alive. XP is paid once per day (refId boss:<date>).
export function defeatBoss() {
  const b = getBoss();
  if (b.status === 'defeated' || !b.done.every(Boolean)) return null;
  S.update(s => { s.boss.status = 'defeated'; });
  const r = awardXP('boss', XP.boss, 'boss:' + b.date);
  touchStreak();
  return { xp: r.awarded, leveledUp: r.leveledUp, level: r.level, ach: check() };
}
