declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 이벤트. NEXT_PUBLIC_GA_ID 없으면 콘솔에만 찍힘 */
export function track(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  // 어느 퀴즈에서 난 이벤트인지 자동으로 붙임 (/mat → "mat", /style → "style", / → "hub")
  const withQuiz = { quiz: window.location.pathname.split("/")[1] || "hub", ...params };
  if (window.gtag) window.gtag("event", event, withQuiz);
  else if (process.env.NODE_ENV !== "production") console.debug("[track]", event, withQuiz);
}

/** obud 링크 공통 UTM 규칙: source = 퀴즈 이름, medium/campaign 고정, content = 결과 id */
const UTM_MEDIUM = "referral";
const UTM_CAMPAIGN = "obud_dobby";

export function withUtm(base: string, source: string, content: string, extra: Record<string, string> = {}) {
  const u = new URL(base);
  for (const [k, v] of Object.entries(extra)) u.searchParams.set(k, v);
  u.searchParams.set("utm_source", source);
  u.searchParams.set("utm_medium", UTM_MEDIUM);
  u.searchParams.set("utm_campaign", UTM_CAMPAIGN);
  u.searchParams.set("utm_content", content);
  return u.toString();
}

/**
 * 스타일 테스트 → 오붓. 오붓에 스타일별 목록 페이지가 아직 없어서 웰로(AI 추천)로 보내고
 * 질문을 q 파라미터 + 클립보드로 같이 넘긴다.
 */
export function obudStyleUrl(styleId: string, question: string) {
  const base = process.env.NEXT_PUBLIC_OBUD_STYLE_URL || "https://obud.co/wello";
  return withUtm(base, "style_quiz", styleId, { q: question });
}

export function obudDiscoverUrl(content: string) {
  const base = process.env.NEXT_PUBLIC_OBUD_URL || "https://obud.co/discover";
  return withUtm(base, "style_quiz", content);
}

export function obudUrl(matId: string) {
  const base = process.env.NEXT_PUBLIC_OBUD_URL || "https://obud.co/discover";
  const u = new URL(base);
  u.searchParams.set("utm_source", "yoga_mat_finder");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", "obud_dobby");
  u.searchParams.set("utm_content", matId);
  return u.toString();
}
