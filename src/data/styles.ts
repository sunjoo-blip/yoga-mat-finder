/**
 * 요가 스타일 6유형 — "나한테 맞는 요가 스타일 테스트" 결과 데이터.
 *
 * categoryCodes는 obud-api-v2 class_category.code와 맞춰둠
 * (나중에 오붓에 스타일별 목록 URL이 생기면 이걸로 바로 연결).
 */

export type StyleId = "flow" | "hatha" | "healing" | "power" | "flying" | "reset";

/** 동점일 때 이 순서가 앞선 유형 우선 (초보에게 무난한 순) */
export const STYLE_IDS: StyleId[] = ["hatha", "flow", "healing", "reset", "power", "flying"];

export interface YogaStyle {
  id: StyleId;
  emoji: string;
  /** 공유용 캐릭터 이름 */
  persona: string;
  /** 실제 요가 스타일 이름 */
  styleName: string;
  /** 한 줄 소개 (공유 카드) */
  tagline: string;
  /** 수업 설명 */
  desc: string;
  /** 이런 수업명을 찾으면 됨 (첫 번째가 대표 — 오붓 질문에 사용) */
  classes: string[];
  /** obud class_category.code */
  categoryCodes: string[];
  /** 이런 사람한테 잘 맞아요 */
  goodFor: string[];
  /** 초보 팁 */
  tips: string[];
  /** 이 스타일에 맞는 매트 한 줄 (매트 퀴즈로 연결) */
  matHint: string;
}

export const STYLES: Record<StyleId, YogaStyle> = {
  flow: {
    id: "flow",
    emoji: "🌊",
    persona: "흐르는 물 같은 플로우러",
    styleName: "빈야사 요가",
    tagline: "호흡 따라 쉬지 않고 흘러가는 타입",
    desc: "호흡에 맞춰 동작을 끊김 없이 이어가는 수업이에요. 음악을 트는 곳이 많고 매번 시퀀스가 달라서 지루할 틈이 없어요. 땀도 적당히 나서 운동한 기분도 챙길 수 있어요.",
    classes: ["빈야사", "하타플로우", "플로우 요가"],
    categoryCodes: ["yoga.vinyasa"],
    goodFor: ["같은 거 반복하면 금방 질리는 사람", "음악 들으면서 움직이는 게 좋은 사람"],
    tips: [
      "🐢 처음엔 '베이직 빈야사'나 '하타플로우'처럼 템포 느린 수업부터",
      "🫁 따라가기 벅차면 아기자세로 쉬어도 OK. 동작보다 호흡이 먼저예요",
      "💦 땀이 꽤 나요. 그립 좋은 매트나 핸드타월이 있으면 편해요",
    ],
    matHint: "땀나도 안 미끄러지는 그립 좋은 매트",
  },
  hatha: {
    id: "hatha",
    emoji: "🪵",
    persona: "차근차근 기본기 장인",
    styleName: "하타 요가",
    tagline: "하나를 해도 제대로 하는 타입",
    desc: "한 자세에 몇 호흡씩 머물면서 정렬을 하나하나 맞춰가는 수업이에요. 모든 요가의 기본기라서 처음 시작하기에 제일 좋고, 몸이 어떻게 쓰이는지 배우는 재미가 있어요.",
    classes: ["하타", "젠틀하타", "기초 요가"],
    categoryCodes: ["yoga.hatha"],
    goodFor: ["원리부터 알아야 직성이 풀리는 사람", "요가 처음인데 어디서 시작할지 모르는 사람"],
    tips: [
      "🔰 수업명에 '기초·입문·젠틀'이 붙은 수업이 첫 수업으로 딱이에요",
      "🧱 안 되는 자세는 블록·스트랩 쓰기. 반칙 아니고 정석이에요",
      "🙋 선생님 핸즈온(자세 잡아주기)을 받아보면 확 늘어요",
    ],
    matHint: "서기 자세에서 흔들림 적은 안정감 있는 매트",
  },
  healing: {
    id: "healing",
    emoji: "🫠",
    persona: "녹아내리는 힐링 젤리",
    styleName: "인요가 · 힐링 요가",
    tagline: "누워서 녹아야 충전되는 타입",
    desc: "앉거나 누운 자세로 3~5분씩 머물면서 깊은 곳까지 천천히 풀어주는 수업이에요. 싱잉볼이나 아로마를 같이 쓰는 수업도 많아서, 끝나고 나면 몸이 말랑해지고 잠이 잘 와요.",
    classes: ["인요가", "레스토러티브", "싱잉볼 요가", "힐링 요가"],
    categoryCodes: ["yoga.yin", "yoga.restorative", "yoga.purpose.healing", "tag.sound"],
    goodFor: ["요즘 스트레스로 잠을 설치는 사람", "운동은 하고 싶은데 힘들긴 싫은 사람"],
    tips: [
      "🌙 저녁 수업 추천. 끝나고 바로 꿀잠 루트예요",
      "🙅 오래 머무는 자세라 '시원한 정도'까지만, 찌릿하면 바로 풀기",
      "😴 수업 중에 졸아도 괜찮아요. 진짜로",
    ],
    matHint: "오래 앉고 누워도 편한 쿠션감 있는 매트",
  },
  power: {
    id: "power",
    emoji: "🔥",
    persona: "땀 흘려야 개운한 불꽃 요기",
    styleName: "아쉬탕가 · 파워 요가",
    tagline: "다 불태워야 잠이 오는 타입",
    desc: "정해진 시퀀스를 힘 있게 이어가는 고강도 수업이에요. 근력과 체력이 눈에 띄게 붙고, 끝나면 운동 제대로 한 느낌이 들어요. 따뜻한 방에서 하는 핫요가는 땀이 비 오듯 나요.",
    classes: ["아쉬탕가", "파워 요가", "핫요가", "마이솔"],
    categoryCodes: ["yoga.ashtanga", "yoga.mysore", "yoga.hot", "yoga.purpose.strength"],
    goodFor: ["요가도 운동처럼 빡세게 하고 싶은 사람", "루틴을 반복하면서 느는 게 보람인 사람"],
    tips: [
      "🔰 아쉬탕가는 '하프 프라이머리'나 '레드 클래스' 입문반부터",
      "💧 핫요가 가는 날은 물 넉넉히, 식사는 2시간 전까지",
      "🦴 강도 욕심은 2주 뒤에. 손목·어깨가 먼저 적응해야 해요",
    ],
    matHint: "땀에 강한 그립 매트 + 핸드타월",
  },
  flying: {
    id: "flying",
    emoji: "🦇",
    persona: "공중부양 모험가",
    styleName: "플라잉 요가",
    tagline: "새로운 거라면 일단 매달려보는 타입",
    desc: "천장에 매단 해먹에 몸을 맡기고 거꾸로 매달리기도 하는 수업이에요. 해먹이 체중을 받쳐줘서 생각보다 쉽고, 매 수업이 놀이기구 타는 기분이에요. 사진도 잘 나와요.",
    classes: ["플라잉 요가", "에어리얼 요가", "로우플라잉"],
    categoryCodes: ["yoga.flying"],
    goodFor: ["매트 위 요가는 좀 심심할 것 같은 사람", "인생샷도 건지고 싶은 사람"],
    tips: [
      "👕 긴팔·긴바지 필수. 무릎 뒤, 겨드랑이가 해먹에 쓸려요",
      "🍙 식후 바로는 금지. 거꾸로 매달리면 속이 울렁거려요",
      "🪢 무서우면 해먹이 낮은 '로우플라잉'부터 시작하기",
    ],
    matHint: "플라잉은 매트를 거의 안 써요. 요가원 매트로 충분",
  },
  reset: {
    id: "reset",
    emoji: "🐢",
    persona: "거북목 탈출러",
    styleName: "테라피 · 교정 요가",
    tagline: "뻐근한 몸부터 리셋하고 싶은 타입",
    desc: "굽은 어깨, 거북목, 뻐근한 허리처럼 일상에서 틀어진 몸을 살피는 수업이에요. 소그룹으로 폼롤러·볼 같은 소도구를 쓰면서 천천히 움직여서, 선생님이 한 명 한 명 봐주는 경우가 많아요.",
    classes: ["테라피 요가", "교정 요가", "재활 요가", "소마 요가"],
    categoryCodes: ["yoga.purpose.therapy"],
    goodFor: ["하루 종일 앉아서 일하는 사람", "아픈 데부터 해결하고 운동하고 싶은 사람"],
    tips: [
      "🗣️ 아픈 곳이 있으면 수업 전에 선생님께 꼭 미리 말하기",
      "👥 소그룹·개인 수업일수록 내 몸을 디테일하게 봐줘요",
      "🏥 통증이 심하거나 오래가면 병원 진료가 먼저예요",
    ],
    matHint: "무릎·손목이 편한 쿠션감 있는 매트",
  },
};
