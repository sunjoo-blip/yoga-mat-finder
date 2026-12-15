import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "내 첫 요가매트 찾기 | 질문 8개로 끝내는 매트 고민",
  description: "땀손? 무릎 예민? 가성비? 질문 8개에 답하면 나한테 맞는 요가매트를 골라드려요.",
  openGraph: {
    title: "내 첫 요가매트 찾기 🧘",
    description: "질문 8개, 1분이면 매트 고민 끝",
    type: "website",
  },
};

export default function MatPage() {
  return (
    <main className="shell">
      <Quiz />
    </main>
  );
}
