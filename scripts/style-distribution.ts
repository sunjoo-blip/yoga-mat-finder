/**
 * 요가 스타일 테스트 결과 분포 — 점수 문항의 모든 답 조합을 돌려서 유형별 비율을 본다.
 *   npm run dist:style
 */
import { STYLE_QUESTIONS } from "../src/data/styleQuestions";
import { STYLES } from "../src/data/styles";
import { scoreStyles } from "../src/lib/styleScoring";

const sizes = STYLE_QUESTIONS.map((q) => (q.options.some((o) => o.points) ? q.options.length : 1));

function* all(i = 0, cur: number[] = []): Generator<number[]> {
  if (i === sizes.length) return yield cur.slice();
  for (let k = 0; k < sizes[i]; k++) {
    cur.push(k);
    yield* all(i + 1, cur);
    cur.pop();
  }
}

const best: Record<string, number> = {};
const second: Record<string, number> = {};
let total = 0;
for (const a of all()) {
  const r = scoreStyles(a);
  best[r.best.id] = (best[r.best.id] ?? 0) + 1;
  second[r.second.id] = (second[r.second.id] ?? 0) + 1;
  total++;
}

console.log(`조합 ${total}개\n`);
console.log("유형".padEnd(10), "1위".padStart(7), "2위".padStart(7));
for (const id of Object.keys(STYLES)) {
  const pct = (n = 0) => `${((n / total) * 100).toFixed(1)}%`.padStart(7);
  console.log(id.padEnd(10), pct(best[id]), pct(second[id]), " ", STYLES[id as keyof typeof STYLES].persona);
}
