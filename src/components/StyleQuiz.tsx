"use client";

import { useEffect, useMemo, useState } from "react";
import { STYLE_QUESTIONS } from "@/data/styleQuestions";
import { decodeStyleAnswers, encodeStyleAnswers, scoreStyles } from "@/lib/styleScoring";
import { track } from "@/lib/track";
import StyleResult from "./StyleResult";

type Stage = "intro" | "quiz" | "loading" | "result";

const LOADING_MS = 1400;
const MAX_NAME = 10;

/** 공백 정리 + 길이 제한 (URL로도 들어오니 여기서 한 번 거름) */
const cleanName = (v: string | null) => (v ?? "").replace(/\s+/g, " ").slice(0, MAX_NAME);

export default function StyleQuiz() {
  const [stage, setStage] = useState<Stage>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [name, setName] = useState("");

  // 공유 링크(?a=…)로 들어오면 바로 결과
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const a = decodeStyleAnswers(params.get("a"));
    setName(cleanName(params.get("n")));
    if (a) {
      setAnswers(a);
      setStage("result");
      track("result_view", { from: "share_link", style: scoreStyles(a).best.id });
    }
  }, []);

  const result = useMemo(
    () => (stage === "result" && answers.length === STYLE_QUESTIONS.length ? scoreStyles(answers) : null),
    [stage, answers],
  );

  const start = () => {
    setAnswers([]);
    setStep(0);
    setPicked(null);
    setStage("quiz");
    window.history.replaceState(null, "", window.location.pathname);
    track("quiz_start", { has_name: Boolean(name.trim()) });
  };

  const choose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const q = STYLE_QUESTIONS[step];
    track("quiz_answer", { q: q.id, option: q.options[optIdx].id, step });

    setTimeout(() => {
      const next = [...answers.slice(0, step), optIdx];
      setAnswers(next);
      setPicked(null);
      if (step + 1 < STYLE_QUESTIONS.length) {
        setStep(step + 1);
      } else {
        setStage("loading");
        const qs = new URLSearchParams({ a: encodeStyleAnswers(next) });
        if (name.trim()) qs.set("n", name.trim());
        window.history.replaceState(null, "", `?${qs}`);
        setTimeout(() => {
          setStage("result");
          track("result_view", { from: "quiz", style: scoreStyles(next).best.id });
        }, LOADING_MS);
      }
    }, 220);
  };

  const back = () => {
    if (step === 0) setStage("intro");
    else setStep(step - 1);
  };

  if (stage === "intro") {
    return (
      <section className="intro fade-in">
        <div className="intro-mat" aria-hidden>
          🧘‍♀️
        </div>
        <p className="eyebrow">요가원 수업표 보고 멍해졌다면</p>
        <h1>
          나한테 맞는
          <br />
          요가 스타일
        </h1>
        <p className="lead">
          빈야사? 하타? 인요가? 플라잉?
          <br />
          질문 {STYLE_QUESTIONS.length}개면 내 수업이 보여요.
        </p>
        <form
          className="name-form"
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          <label htmlFor="name" className="name-label">
            이름이나 닉네임을 알려주세요
          </label>
          <input
            id="name"
            className="name-input"
            value={name}
            onChange={(e) => setName(cleanName(e.target.value))}
            placeholder="예: 도비"
            maxLength={MAX_NAME}
            autoComplete="nickname"
          />
          <button type="submit" className="btn primary big" disabled={!name.trim()}>
            {name.trim() ? `${name.trim()}님 스타일 찾기 시작` : "시작하기"}
          </button>
        </form>
        <p className="meta">약 1분 · 회원가입 없음</p>
      </section>
    );
  }

  if (stage === "loading") {
    return (
      <section className="loading fade-in">
        <div className="spinner" aria-hidden />
        <p>{name.trim() ? `${name.trim()}님한테 ` : ""}맞는 수업 고르는 중…</p>
      </section>
    );
  }

  if (stage === "result" && result) {
    return <StyleResult result={result} name={name.trim()} onRetry={start} />;
  }

  const q = STYLE_QUESTIONS[step];
  return (
    <section className="quiz">
      <div className="quiz-top">
        <button className="back" onClick={back} aria-label="이전">
          ←
        </button>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${((step + 1) / STYLE_QUESTIONS.length) * 100}%` }} />
        </div>
        <span className="step">
          {step + 1}/{STYLE_QUESTIONS.length}
        </span>
      </div>

      <div key={q.id} className="question slide-in">
        <h2>{q.title}</h2>
        {q.hint && <p className="hint">{q.hint}</p>}
        <div className="options">
          {q.options.map((o, i) => (
            <button
              key={o.id}
              className={`option${picked === i ? " picked" : ""}${answers[step] === i && picked === null ? " prev" : ""}`}
              onClick={() => choose(i)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
