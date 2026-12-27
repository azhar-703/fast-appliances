// Tells random letters from real writing. Free and instant, so the page and the website both use it.
export type WritingField = "found" | "work" | "detail" | "extra" | "note" | "text";
export type WritingNote = { field: WritingField; level: "ok" | "unsure" | "no"; why: string; better: string };
export const NONSENSE = "This doesn't read as words. Please write it as a short sentence.";

// The letters an English word can start with before its first vowel, and the longer endings and joins it can have.
const START = new Set("b bl br c ch chl chr cl cr d dr dw f fl fr g gh gl gn gr h j k kh kl kn kr l ll m mc n p ph phl phr pl pn pr ps q r rh s sc sch schl schm scr sh shr sk sl sm sn sp sph spl spr sq st str sv sw t th thr thw tr ts tw v vl w wh wr x z".split(" "));
const END = /(ngth|ngths|nths|rsts|rths|rlds|mpts|xths|xth|lfth|fths|ghts|ght|tch|ngs|nds|nts|rts|rds|cks|sts|lls|sks|sps|sms|rks|rms|rns|rps|rls|rst|rth|nch|nth|nks|mps|mph|mpt|lts|lds|lks|lms|lps|lph|lth|cts|pts|pth|fts|dth|dths|ths|chs|shs|phs|hts|wns|wls|wks|wds|rch|rsh|lch|lsh|rbs|rfs|rgs|rvs|ncs|nst|dst|mbs|tts|tth|sch|dds|ffs|ggs|sst|ngst|rnt|rld|rmth|wth|rct|nct|mst|gns|mns|xts|ldn|sdn|dnt|snt|ltz|rtz|ntz|tz|cht)$/;
const KEYS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const SHORT = new Set("mm cm km ml kg hrs hr min mins pcb ntc led lcd tv pvc ptc rcd mcb rccb dc ac psi rpm hz khz kw kwh mw amp amps mbar approx qty ref tbc tbh nvm pls plz thx cust eng appt mr mrs ms dr st rd ltd bldg flr whrlpl hmm shh brrr pfft".split(" "));

const odd = (word: string) => {
  const w = word.toLowerCase();
  if (w.length < 4 || SHORT.has(w)) return false;
  if (/(.)\1\1/.test(w)) return true;
  if (KEYS.some((k) => { for (let i = 0; i + 4 <= k.length; i++) if (w.includes(k.slice(i, i + 4)) && !["erty", "rtyu"].includes(k.slice(i, i + 4))) return true; return false; })) return true;
  if (!/[aeiouy]/.test(w)) return true;
  const start = /^[^aeiouy]*/.exec(w)![0], end = /[^aeiouy]*$/.exec(w)![0];
  if (start && !START.has(start)) return true;
  if (end.length >= 3 && !END.test(end)) return true;
  return /[^aeiouy]{5,}/.test(w.slice(start.length, w.length - end.length));
};
// True when most of the writing is not words, such as "vdvvd". One odd word in a sentence, such as a name or a code, is fine.
export function nonsense(value: string) {
  const s = value.trim(); if (!s) return false;
  if (!/[\p{L}\d]/u.test(s)) return true;
  if (/[^\u0000-\u024f\u2000-\u22ff]/u.test(s)) return false; // written in another alphabet: leave it to a person
  const words = (s.match(/[A-Za-z0-9'/-]+/g) ?? []).filter((w) => !/\d/.test(w)).flatMap((w) => w.split(/['/-]/)).filter((w) => w.length > 2 && !(w === w.toUpperCase() && w.length <= 5 && s !== s.toUpperCase()));
  return words.length > 0 && words.filter(odd).length * 2 > words.length;
}
