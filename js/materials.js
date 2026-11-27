// Client-side text extraction only. analyze() is the seam for a future secure AI backend.
export const MAX = 5 * 1024 * 1024, EXT = ['pdf', 'txt', 'docx'];
export const ext = n => n.split('.').pop().toLowerCase();
export const validate = f => !EXT.includes(ext(f.name)) ? 'mat.err.type' : f.size > MAX ? 'mat.err.size' : f.size === 0 ? 'mat.err.empty' : null;
export const fmtSize = b => b < 1024 * 1024 ? (b / 1024).toFixed(1) + ' KB' : (b / 1024 / 1024).toFixed(2) + ' MB';
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js', MAMMOTH = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';
const loaded = {};
const load = src => loaded[src] ||= new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('mat.err.read')); }; document.head.append(s); });
export async function extract(file) {
  const e = ext(file.name);
  if (e === 'txt') return file.text();
  if (e === 'pdf') {
    await load(PDFJS); pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER;
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise; let out = '';
    for (let p = 1; p <= Math.min(pdf.numPages, 100); p++) out += (await (await pdf.getPage(p)).getTextContent()).items.map(i => i.str).join(' ') + '\n';
    return out;
  }
  await load(MAMMOTH);
  return (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value;
}
export const analyze = async () => { throw new Error('AI_BACKEND_REQUIRED'); };
