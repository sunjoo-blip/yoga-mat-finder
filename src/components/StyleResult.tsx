"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { StyleResult as Result } from "@/lib/styleScoring";
import { obudDiscoverUrl, obudStyleUrl, track } from "@/lib/track";
import obudLogo from "@/app/obud_logo_circle.png";

interface Props {
  result: Result;
  /** 인트로에서 받은 이름. 공유 링크로 들어오면 비어 있을 수 있음 */
  name: string;
  onRetry: () => void;
}

const LEVEL_TIP = {
  new: "🐣 완전 처음이면 수업명에 '기초·입문·베이직'이 붙은 수업부터. 10분 일찍 가서 처음이라고 말하면 더 챙겨줘요",
  some: "🌱 몇 번 해봤다면 같은 스타일을 요가원 2~3곳에서 들어보기. 선생님마다 진짜 달라요",
  regular: "🧘 이미 꾸준히 한다면 2위 스타일 수업을 가끔 섞어보세요. 수련이 훨씬 풍성해져요",
} as const;

export default function StyleResult({ result, name, onRetry }: Props) {
  const { best, second, level, region } = result;
  const cardRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const mainClass = best.classes[0];
  const question = `${level === "new" ? "요가 처음인데 " : ""}${
    region ? `${region} 근처` : "초보가 듣기 좋은"
  } ${mainClass} 수업 하는 요가원 추천해줘`;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const onCta = () => {
    track("obud_cta_click", { style: best.id, region: region ?? "none", target: "wello" });
    // 웰로가 q 파라미터를 못 받아도 붙여넣기만 하면 되게 클립보드에도 복사
    navigator.clipboard?.writeText(question).then(
      () => showToast("질문 복사 완료! 채팅창에 붙여넣기만 하세요"),
      () => undefined,
    );
  };

  const saveImage = async () => {
    if (!cardRef.current) return;
    track("save_image", { style: best.id });
    const fileName = `${name || "my"}-yoga-style-${best.id}.png`;
    try {
      const { toBlob } = await import("html-to-image");
      const blob = await toBlob(cardRef.current, { pixelRatio: 3, cacheBust: true });
      if (!blob) throw new Error("no blob");

      // iOS Safari는 <a download>를 무시한다 → 파일 공유 시트로
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") return;
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      if ("download" in a && typeof a.download === "string") {
        a.click();
        showToast("이미지 저장 완료! 스토리에 올려보세요 📸");
      } else {
        window.open(url, "_blank");
        showToast("이미지를 길게 눌러 저장해 주세요 📸");
      }
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      showToast("저장에 실패했어요. 스크린샷으로 부탁해요 🙏");
    }
  };

  const share = async () => {
    const url = window.location.href;
    const text = name
      ? `${name}님은 ${best.emoji} ${best.persona}! 찰떡 요가는 ${best.styleName}`
      : `나는 ${best.emoji} ${best.persona}! 내 찰떡 요가는 ${best.styleName}`;
    track("share", { style: best.id });
    if (navigator.share) {
      try {
        await navigator.share({ title: "나한테 맞는 요가 스타일 테스트", text, url });
      } catch {
        /* 취소 */
      }
      return;
    }
    await navigator.clipboard.writeText(`${text}\n${url}`);
    showToast("링크 복사 완료!");
  };

  return (
    <section className="result fade-in">
      {/* ---- 저장/공유용 카드 ---- */}
      <div ref={cardRef} className="share-card">
        <p className="share-eyebrow">{name ? `${name}님 요가 스타일` : "나의 요가 스타일"}</p>
        <p className="persona-emoji">{best.emoji}</p>
        <h1 className="persona-name">{best.persona}</h1>
        <p className="persona-desc">{best.tagline}</p>

        <div className="share-mat">
          <p className="share-label">찰떡 수업</p>
          <p className="share-mat-name">{best.styleName}</p>
          <p className="share-match">
            2위 {second.emoji} {second.styleName}
          </p>
        </div>
        <p className="share-footer">나한테 맞는 요가 스타일 테스트 · @obud.dobby</p>
      </div>

      {/* ---- 상세 ---- */}
      <article className="mat-detail style-detail">
        <div className="mat-head">
          <span className="mat-emoji">{best.emoji}</span>
          <div>
            <p className="mat-brand">{name ? `${name}님한테 맞는 수업` : "나한테 맞는 수업"}</p>
            <h2 className="mat-name">{best.styleName}</h2>
            <p className="mat-tagline">{best.tagline}</p>
          </div>
        </div>
        <p className="style-desc">{best.desc}</p>
        <ul className="reasons">
          {best.goodFor.map((g) => (
            <li key={g}>✔ {g}</li>
          ))}
        </ul>
        <div>
          <p className="pc-title">수업표에서 이 이름을 찾으세요</p>
          <div className="chips">
            {best.classes.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </article>

      <a
        className="cta"
        href={obudStyleUrl(best.id, question)}
        target="_blank"
        rel="noopener"
        onClick={onCta}
      >
        <img className="cta-logo" src={obudLogo.src} alt="오붓" width={52} height={52} />
        <span className="cta-text">
          <span className="cta-sub">{mainClass} 수업 하는 요가원 👉</span>
          <span className="cta-main">오붓에서 바로 찾기</span>
        </span>
      </a>
      <p className="cta-note">
        오붓 AI 웰로한테 이렇게 물어볼게요
        <br />
        <q>{question}</q>
      </p>

      <h3 className="section-title">처음 가기 전에 팁</h3>
      <ul className="tips">
        {level && <li>{LEVEL_TIP[level]}</li>}
        {best.tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h3 className="section-title">두 번째로 잘 맞는 스타일</h3>
      <div className="second">
        <span className="mat-emoji">{second.emoji}</span>
        <div>
          <p className="alt-name">{second.styleName}</p>
          <p className="alt-tagline">
            {second.persona} · {second.tagline}
          </p>
        </div>
      </div>

      <Link className="cross-link" href="/mat" onClick={() => track("cross_click", { to: "mat", style: best.id })}>
        <span className="cross-sub">{best.styleName}엔 이런 매트: {best.matHint}</span>
        <span className="cross-main">🟩 내 첫 요가매트도 찾아보기 →</span>
      </Link>

      <div className="actions">
        <button className="btn primary" onClick={saveImage}>
          결과 이미지 저장
        </button>
        <button className="btn" onClick={share}>
          공유하기
        </button>
        <button className="btn ghost" onClick={onRetry}>
          다시 하기
        </button>
      </div>

      <a
        className="shop-link discover-link"
        href={obudDiscoverUrl(best.id)}
        target="_blank"
        rel="noopener"
        onClick={() => track("obud_cta_click", { style: best.id, region: region ?? "none", target: "discover" })}
      >
        오붓에서 요가원 직접 둘러보기 →
      </a>

      <p className="disclaimer">
        일반적인 수업 특성을 바탕으로 한 참고용이에요. 같은 이름의 수업도 요가원·선생님마다 강도가 달라요.
        <br />
        통증이나 질환이 있다면 전문가와 먼저 상담하세요.
      </p>

      {toast && <div className="toast">{toast}</div>}
    </section>
  );
}
