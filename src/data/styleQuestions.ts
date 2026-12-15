import type { StyleId } from "./styles";

export interface StyleOption {
  id: string;
  label: string;
  /** 유형별 점수 */
  points?: Partial<Record<StyleId, number>>;
  /** 경험 문항: 결과 팁 분기용 */
  level?: "new" | "some" | "regular";
  /** 지역 문항: 오붓 질문에 들어갈 동네 이름 (없으면 지역 없이) */
  region?: string;
}

export interface StyleQuestion {
  id: string;
  title: string;
  hint?: string;
  options: StyleOption[];
}

/**
 * 질문 순서 = URL 인코딩 순서. 순서를 바꾸면 기존 공유 링크 결과가 달라지니 주의.
 * 점수 분포는 `npm run dist:style`로 확인 (유형별 대략 12~22%, 플라잉 ~10% 목표).
 */
export const STYLE_QUESTIONS: StyleQuestion[] = [
  {
    id: "why",
    title: "요가, 솔직히 왜 하고 싶어요?",
    options: [
      { id: "why-relax", label: "스트레스 풀고 푹 자고 싶어서 😮‍💨", points: { healing: 3 } },
      { id: "why-sweat", label: "땀 쫙 빼고 체력 키우고 싶어서 🔥", points: { power: 3, flow: 1 } },
      { id: "why-pain", label: "거북목·허리… 여기저기 뻐근해서 🐢", points: { reset: 3, hatha: 1 } },
      { id: "why-flex", label: "유연해지고 자세 예뻐지고 싶어서 🤸", points: { hatha: 2, flow: 1 } },
      { id: "why-fun", label: "그냥 새롭고 재밌는 거 해보고 싶어서 ✨", points: { flying: 3, flow: 1 } },
    ],
  },
  {
    id: "evening",
    title: "퇴근 후 저녁 7시, 지금 나한테 필요한 건?",
    options: [
      { id: "eve-sofa", label: "소파랑 한 몸 되기 🛋️", points: { healing: 2, reset: 1 } },
      { id: "eve-walk", label: "가볍게 동네 한 바퀴 산책", points: { hatha: 2, reset: 1 } },
      { id: "eve-music", label: "음악 틀고 몸 좀 풀기 🎧", points: { flow: 2, flying: 1 } },
      { id: "eve-burn", label: "다 불태워야 잠이 와요 🔥", points: { power: 2, flow: 1 } },
    ],
  },
  {
    id: "routine",
    title: "운동할 때 나는…",
    options: [
      { id: "rt-same", label: "같은 루틴 반복하면서 느는 게 좋아요", points: { power: 2, hatha: 1 } },
      { id: "rt-new", label: "매번 달라야 안 질려요", points: { flow: 2, flying: 1 } },
      { id: "rt-exact", label: "하나하나 정확히 배우고 싶어요", points: { hatha: 2, reset: 1 } },
      { id: "rt-follow", label: "생각 없이 시키는 대로만 하고 싶어요", points: { healing: 2, reset: 1 } },
    ],
  },
  {
    id: "hold",
    title: "한 자세로 1분 버티라고 하면?",
    options: [
      { id: "hold-lie", label: "누워 있는 자세면 5분도 가능 😴", points: { healing: 2 } },
      { id: "hold-feel", label: "버티면서 몸 느끼는 거 좋아요", points: { hatha: 2, reset: 1 } },
      { id: "hold-bored", label: "지루해요, 계속 움직이고 싶어요", points: { flow: 2, flying: 1 } },
      { id: "hold-shake", label: "부들부들 버티는 게 쾌감 💪", points: { power: 2 } },
    ],
  },
  {
    id: "mood",
    title: "요가원 문을 열었는데, 이런 분위기면 좋겠다",
    options: [
      { id: "mood-bowl", label: "싱잉볼 소리 + 은은한 조명 🕯️", points: { healing: 2 } },
      { id: "mood-quiet", label: "조용히 선생님 목소리만", points: { hatha: 1, power: 1, reset: 1 } },
      { id: "mood-playlist", label: "감성 플레이리스트 🎶", points: { flow: 2 } },
      { id: "mood-beat", label: "신나는 비트에 북적북적", points: { power: 1, flying: 2 } },
    ],
  },
  {
    id: "friend",
    title: "친구가 \"같이 이거 할래?\" 하면 바로 OK하는 건?",
    options: [
      { id: "fr-flying", label: "해먹에 거꾸로 매달리는 플라잉 🦇", points: { flying: 3 } },
      { id: "fr-hot", label: "땀 뻘뻘 핫요가 🥵", points: { power: 2 } },
      { id: "fr-candle", label: "촛불 켜고 하는 회복 요가", points: { healing: 2 } },
      { id: "fr-flow", label: "음악 맞춰 흐르는 플로우 수업", points: { flow: 2 } },
      { id: "fr-posture", label: "자세 교정 소그룹 클래스", points: { reset: 2, hatha: 1 } },
    ],
  },
  {
    id: "level",
    title: "요가 해본 적 있어요?",
    options: [
      { id: "lv-new", label: "완전 처음이에요 🐣", level: "new" },
      { id: "lv-some", label: "몇 번 해봤어요", level: "some" },
      { id: "lv-regular", label: "꾸준히 하고 있어요 🧘", level: "regular" },
    ],
  },
  {
    id: "region",
    title: "마지막! 요가원은 어디쯤이면 좋아요?",
    hint: "결과에서 이 동네 수업으로 바로 찾아드려요",
    options: [
      { id: "rg-mapo", label: "마포·서대문 (홍대·합정·신촌)", region: "마포·서대문" },
      { id: "rg-gangnam", label: "강남·서초", region: "강남·서초" },
      { id: "rg-seongdong", label: "성동·광진 (성수·건대)", region: "성수·건대" },
      { id: "rg-center", label: "종로·중구·용산", region: "종로·중구·용산" },
      { id: "rg-songpa", label: "송파·강동 (잠실)", region: "송파·잠실" },
      { id: "rg-etc", label: "그 밖의 동네 / 아직 몰라요" },
    ],
  },
];
