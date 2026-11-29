// Unit tests for js/exam.js and js/rng.js. Run: node tools/test-exam.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const Exam = require(path.join(root, "js/exam.js"));
const RNG = require(path.join(root, "js/rng.js"));
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/advanced.js"), "utf8"), ctx);
const ALL = ctx.window.QUESTIONS;
const BANK = ALL.filter(Exam.isLive);
const BY_ID = Object.fromEntries(BANK.map((q) => [q.id, q]));
const quotas = Exam.quotas();
const silence = () => { const w = console.warn; console.warn = () => {}; return () => (console.warn = w); };

test("same seed gives an identical paper", () => {
  const a = Exam.generatePaper({ seed: 12345, bank: BANK });
  const b = Exam.generatePaper({ seed: 12345, bank: BANK });
  assert.deepEqual(a, b);
  const c = Exam.generatePaper({ seed: 12346, bank: BANK });
  assert.notDeepEqual(a.map((q) => q.id), c.map((q) => q.id));
});

test("paper has 50 questions with exact section quotas, grouped in syllabus order", () => {
  const p = Exam.generatePaper({ seed: 99, bank: BANK });
  assert.equal(p.length, 50);
  for (const [s, n] of Object.entries(quotas)) assert.equal(p.filter((q) => q.section === Number(s)).length, n, `section ${s}`);
  const order = p.map((q) => q.section);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test("mix option keeps quotas", () => {
  const p = Exam.generatePaper({ seed: 5, bank: BANK, mix: true });
  for (const [s, n] of Object.entries(quotas)) assert.equal(p.filter((q) => q.section === Number(s)).length, n);
});

test("answerIndex always points at the correct text", () => {
  for (let seed = 1; seed <= 200; seed++) {
    for (const q of Exam.generatePaper({ seed, bank: BANK })) {
      assert.equal(q.options[q.answerIndex], BY_ID[q.id].correct);
      assert.equal(q.options.length, 4);
    }
  }
});

test("1 000 random papers contain no duplicate ids", () => {
  for (let i = 0; i < 1000; i++) {
    const p = Exam.generatePaper({ seed: RNG.randomSeed(), bank: BANK });
    assert.equal(new Set(p.map((q) => q.id)).size, p.length);
  }
});

test("least-seen questions are always chosen first", () => {
  const sec = 10;
  const pool = BANK.filter((q) => q.section === sec);
  const fresh = pool.slice(0, quotas[sec]).map((q) => q.id);
  const seen = Object.fromEntries(BANK.map((q) => [q.id, 1]));
  fresh.forEach((id) => (seen[id] = 0));
  for (let seed = 1; seed <= 50; seed++) {
    const p = Exam.generatePaper({ seed, bank: BANK, history: { seen } });
    assert.deepEqual(p.filter((q) => q.section === sec).map((q) => q.id).sort(), [...fresh].sort());
  }
});

test("ignoreHistory makes shared codes reproducible regardless of history", () => {
  const seen = Object.fromEntries(BANK.slice(0, 200).map((q) => [q.id, 5]));
  const a = Exam.generatePaper({ seed: 777, bank: BANK, history: { seen }, ignoreHistory: true });
  const b = Exam.generatePaper({ seed: 777, bank: BANK });
  assert.deepEqual(a, b);
});

test("config is 50 questions, 90 minutes, pass 35, unchecked excluded, own storage prefix", () => {
  assert.equal(Exam.CONFIG.paperSize, 50);
  assert.equal(Exam.CONFIG.passMark, 35);
  assert.equal(Exam.CONFIG.timeLimitSec, 90 * 60);
  assert.equal(Exam.CONFIG.includeUnchecked, false);
  assert.deepEqual(quotas, { 1: 7, 2: 6, 3: 8, 4: 5, 5: 5, 6: 5, 7: 4, 8: 4, 9: 3, 10: 3 });
  assert.match(fs.readFileSync(path.join(root, "js/storage.js"), "utf8"), /PREFIX = "vk4wip-adv:"/);
});

test("questions flagged check: true never appear in papers or drills", () => {
  const flagged = new Set(ALL.filter((q) => q.check).map((q) => q.id));
  assert.ok(flagged.size > 0, "test needs at least one flagged question");
  for (let seed = 1; seed <= 300; seed++) {
    for (const q of Exam.generatePaper({ seed, bank: ALL })) assert.ok(!flagged.has(q.id), `${q.id} on paper ${seed}`);
  }
  for (const s of Exam.SECTION_ORDER) {
    for (const q of Exam.generateDrill({ seed: s, bank: ALL, section: s, count: "all" })) assert.ok(!flagged.has(q.id));
  }
  for (const q of Exam.generateDrill({ seed: 1, bank: ALL, ids: [...flagged], count: flagged.size })) assert.ok(!flagged.has(q.id));
});

test("includeUnchecked lets flagged questions back in", () => {
  Exam.CONFIG.includeUnchecked = true;
  try {
    const flagged = ALL.filter((q) => q.check);
    const d = Exam.generateDrill({ seed: 1, bank: ALL, ids: flagged.map((q) => q.id), count: flagged.length });
    assert.equal(d.length, flagged.length);
  } finally { Exam.CONFIG.includeUnchecked = false; }
});

test("pass threshold is exactly 35 of 50", () => {
  const p = Exam.generatePaper({ seed: 3, bank: BANK });
  const ans = (n) => p.map((q, i) => (i < n ? q.answerIndex : (q.answerIndex + 1) % 4));
  assert.equal(Exam.mark(p, ans(35)).pass, true);
  assert.equal(Exam.mark(p, ans(34)).pass, false);
  assert.equal(Exam.mark(p, ans(35)).percent, 70);
});

test("marking handles unanswered questions", () => {
  const p = Exam.generatePaper({ seed: 4, bank: BANK });
  const answers = p.map((q, i) => (i % 2 ? null : q.answerIndex));
  const r = Exam.mark(p, answers);
  assert.equal(r.right, 25);
  assert.equal(r.unanswered, 25);
  assert.equal(r.pass, false);
});

test("drill returns the requested section and count", () => {
  const d = Exam.generateDrill({ seed: 8, bank: BANK, section: 7, count: 10 });
  assert.equal(d.length, 10);
  assert.ok(d.every((q) => q.section === 7));
  const all = Exam.generateDrill({ seed: 8, bank: BANK, section: 10, count: "all" });
  assert.equal(all.length, BANK.filter((q) => q.section === 10).length);
});

test("weakIds ranks the worst questions first", () => {
  const stats = { a: { seen: 4, correct: 0 }, b: { seen: 2, correct: 1 }, c: { seen: 3, correct: 3 } };
  assert.deepEqual(Exam.weakIds(stats), ["a", "b"]);
});

test("paper codes round-trip", () => {
  for (const s of [1, 123456, 4294967295, RNG.randomSeed()]) assert.equal(RNG.codeToSeed(RNG.seedToCode(s)), s);
  assert.equal(RNG.codeToSeed("bad code"), null);
});

test("too-small section warns but still returns what it has", () => {
  const restore = silence();
  const tiny = BANK.filter((q) => q.section !== 10).concat(BANK.filter((q) => q.section === 10).slice(0, 1));
  const p = Exam.generatePaper({ seed: 1, bank: tiny });
  restore();
  assert.equal(p.filter((q) => q.section === 10).length, 1);
});
