"use client";

import Link from "next/link";
import { track } from "@/lib/track";

const TESTS = [
  {
    href: "/style",
    id: "style",
    emoji: "🧘‍♀️",
    title: "나한테 맞는 요가 스타일",
    sub: "빈야사? 하타? 인요가? 수업 고르기 전에",
    badge: "NEW",
  },
  {
    href: "/mat",
    id: "mat",
    emoji: "🟩",
    title: "내 첫 요가매트 찾기",
    sub: "땀손? 무릎 예민? 가성비? 매트 고민 끝",
  },
];

export default function Hub() {
  return (
    <section className="intro hub fade-in">
      <div className="intro-mat" aria-hidden>
        🧘‍♀️
      </div>
      <p className="eyebrow">초보 요기니를 위한</p>
      <h1>
        요가 시작
        <br />
        테스트
      </h1>
      <p className="lead">뭐부터 궁금해요? 각각 질문 8개, 1분이면 끝나요.</p>

      <div className="hub-list">
        {TESTS.map((t) => (
          <Link key={t.id} href={t.href} className="hub-card option" onClick={() => track("hub_click", { to: t.id })}>
            <span className="hub-emoji" aria-hidden>
              {t.emoji}
            </span>
            <span className="hub-text">
              <span className="hub-title">
                {t.title}
                {t.badge && <span className="hub-badge">{t.badge}</span>}
              </span>
              <span className="hub-sub">{t.sub}</span>
            </span>
            <span className="hub-arrow" aria-hidden>
              →
            </span>
          </Link>
        ))}
      </div>
      <p className="meta">회원가입 없음 · @obud.dobby</p>
    </section>
  );
}
