// Client for the Study Quest API. The AI key lives on the server, never here.
import { API_BASE } from './config.js';
export const aiEnabled = () => !!API_BASE;
async function post(path, body) {
  let r;
  try { r = await fetch(API_BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(35000) }); }
  catch { throw new Error('ai.err.network'); }
  if (!r.ok) {
    const code = (await r.json().catch(() => ({}))).error;
    throw new Error(code === 'rate_limited' || code === 'daily_cap' ? 'ai.err.limit' : code === 'not_configured' ? 'ai.err.config' : 'ai.err.generic');
  }
  return r.json();
}
export const aiSummary = text => post('/api/summarize', { text: text.slice(0, 15000) }).then(d => d.bullets);
// Same shape as the automatic questions, so the exam UI and XP rules are shared.
export const aiExam = (text, count = 8) => post('/api/exam', { text: text.slice(0, 15000), count })
  .then(d => d.questions.map(q => ({ prompt: q.question, options: q.options, correct: q.correct, answer: q.options[q.correct], sentence: q.explanation || '' })));
// Zizo chat: the last 6 messages are sent, nothing is stored on the server.
export const aiChat = messages => post('/api/chat', { messages }).then(d => d.reply);
