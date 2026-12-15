import { STYLE_QUESTIONS, type StyleOption } from "../data/styleQuestions";
import { STYLES, STYLE_IDS, type StyleId, type YogaStyle } from "../data/styles";

export interface StyleResult {
  best: YogaStyle;
  second: YogaStyle;
  scores: Record<StyleId, number>;
  level: StyleOption["level"];
  region?: string;
}

/** answers[i] = STYLE_QUESTIONS[i]의 선택 옵션 index */
export function resolveStyleOptions(answers: number[]): StyleOption[] {
  return STYLE_QUESTIONS.map((q, i) => q.options[answers[i]]).filter((o): o is StyleOption => Boolean(o));
}

export function scoreStyles(answers: number[]): StyleResult {
  const options = resolveStyleOptions(answers);
  const scores = Object.fromEntries(STYLE_IDS.map((id) => [id, 0])) as Record<StyleId, number>;
  for (const o of options) {
    for (const [k, v] of Object.entries(o.points ?? {})) scores[k as StyleId] += v as number;
  }

  // 동점이면 1번 문항(왜 요가?)에서 가장 높게 준 유형 → STYLE_IDS 순서
  const why = options[0]?.points ?? {};
  const ranked = [...STYLE_IDS].sort(
    (a, b) => scores[b] - scores[a] || (why[b] ?? 0) - (why[a] ?? 0) || STYLE_IDS.indexOf(a) - STYLE_IDS.indexOf(b),
  );

  return {
    best: STYLES[ranked[0]],
    second: STYLES[ranked[1]],
    scores,
    level: options.find((o) => o.level)?.level,
    region: options.find((o) => o.region)?.region,
  };
}

/* ---------- URL 인코딩: 답변 index를 한 자리씩 이어붙임 ---------- */

export function encodeStyleAnswers(answers: number[]): string {
  return answers.join("");
}

export function decodeStyleAnswers(s: string | null | undefined): number[] | null {
  if (!s || s.length !== STYLE_QUESTIONS.length || !/^\d+$/.test(s)) return null;
  const arr = s.split("").map(Number);
  return arr.every((v, i) => v < STYLE_QUESTIONS[i].options.length) ? arr : null;
}
