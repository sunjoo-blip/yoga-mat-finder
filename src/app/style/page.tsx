import type { Metadata } from "next";
import StyleQuiz from "@/components/StyleQuiz";

export const metadata: Metadata = {
  title: "나한테 맞는 요가 스타일 테스트 | 빈야사? 하타? 인요가?",
  description: "질문 8개에 답하면 나한테 맞는 요가 스타일과, 그 수업 하는 요가원 찾는 법까지 알려드려요.",
  openGraph: {
    title: "나한테 맞는 요가 스타일 테스트 🧘",
    description: "빈야사? 하타? 인요가? 1분이면 알 수 있어요",
    type: "website",
  },
};

export default function StylePage() {
  return (
    <main className="shell">
      <StyleQuiz />
    </main>
  );
}
