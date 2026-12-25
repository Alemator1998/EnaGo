import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  english,
  ka,
  ipa,
  levels,
  starts,
  seq,
  plan,
  journal,
  streak,
  today,
  unitLevel,
  clean,
} from "./data.js";

test("5000 distinct English entries with Georgian translations and IPA, distributed across 5 bands", () => {
  assert.deepEqual(levels, ["A1", "A2", "B1", "B2", "C1"]);
  assert.equal(new Set(english.slice(0, 5000).map(clean)).size, 5000);
  assert.equal(ipa.length, 5000);
  const counts = levels.map(() => 0);
  for (const i of seq(5000)) {
    assert.match(ka[i], /[ა-ჰ]/);
    assert.match(ipa[i], /^\/.+\/$/);
    counts[unitLevel(Math.floor(i / 50))]++;
  }
  assert.deepEqual(counts, [950, 950, 1300, 1200, 600]);
});
test("500 lessons, 10 new words each, solvable questions, distinct choices", () => {
  const covered = new Set();
  for (const i of seq(500)) {
    const batch = seq(10, i * 10);
    assert.equal(new Set(batch.map((j) => ka[j])).size, 10);
    const tasks = plan(i);
    for (const id of batch) {
      assert.ok(tasks.some((q) => q.id === id && q.type !== "pair"));
      covered.add(id);
    }
    for (const q of tasks) {
      assert.ok(
        q.id >= starts[unitLevel(Math.floor(i / 5))] * 50 &&
          q.id < (i + 1) * 10,
      );
      if (q.type === "pair") {
        assert.equal(new Set(q.left).size, 4);
        assert.deepEqual(new Set(q.left), new Set(q.right));
        assert.ok(q.left.every((id) => batch.includes(id)));
      } else if (q.type === "forge") {
        assert.deepEqual(q.letters.slice().sort(), [...english[q.id]].sort());
        assert.notEqual(q.letters.join(""), english[q.id]);
      } else if (q.type === "trail") {
        assert.equal(new Set(q.route).size, 3);
        assert.ok(q.route.includes(q.id));
        assert.ok(q.route.every((id) => q.options.includes(id)));
        assert.equal(new Set(q.options.map((id) => ka[id])).size, 4);
      } else {
        assert.ok(q.options.includes(q.id));
        assert.equal(new Set(q.options.map((j) => ka[j])).size, 3);
      }
    }
  }
  assert.equal(covered.size, 5000);
});
test("40 bilingual reading and sentence exercises", () => {
  const tasks = levels.flatMap((_, i) => journal(i));
  assert.equal(new Set(tasks.map((q) => q.id)).size, 40);
  for (const { id, type, options } of tasks) {
    assert.ok(ka[id] && english[id]);
    if (type === "build") {
      const pool = options.map(clean);
      for (const token of clean(english[id]).split(" ")) {
        const n = pool.indexOf(token);
        assert.ok(n >= 0);
        pool.splice(n, 1);
      }
      assert.equal(pool.length, 2);
    } else {
      assert.ok(options.includes(id));
      assert.equal(new Set(options.map((j) => ka[j])).size, 3);
    }
  }
});
test("100 speech packs with 50 MP3s per chapter", () => {
  for (const n of seq(100)) {
    const pack = JSON.parse(
      fs.readFileSync("public/audio/" + n + ".json", "utf8"),
    );
    assert.equal(pack.length, 50);
    for (const s of pack) {
      const b = Buffer.from(s, "base64");
      assert.ok(
        b.length > 500 && (b[0] === 255 || b.toString("ascii", 0, 3) === "ID3"),
      );
    }
  }
});
test("daily streaks", () => {
  assert.equal(streak([today(), today(-1), today(-4)]), 2);
  assert.equal(streak([today(-1)]), 1);
  assert.equal(streak([today(-2)]), 0);
});
