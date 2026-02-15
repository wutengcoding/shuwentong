import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import clsx from "clsx";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: "数问通 | AI 智能问卷洞察平台",
  description:
    "数问通打造端到端 AI 问卷工作流：智能出题、AI 代答、洞察报告一键生成，支持 Web 与移动端调用。",
  keywords: ["问卷", "AI", "洞察", "数问通", "Survey", "Insight"],
  openGraph: {
    title: "数问通 | AI 智能问卷洞察平台",
    description:
      "输入主题即刻生成问卷，调用 Minimax 2.1 获取回答，并自动产出洞察报告。",
    type: "website",
    url: "https://shuwentong.ai"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="bg-slate-950">
      <body
        className={clsx(
          "relative min-h-screen bg-slate-950 text-slate-50 antialiased",
          manrope.variable
        )}
      >
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-x-0 top-0 h-[60vh] bg-gradient-to-b from-primary-500/30 via-primary-700/10 to-transparent blur-3xl" />
          <div className="absolute right-0 top-40 h-72 w-72 animate-float rounded-full bg-primary-400/30 blur-3xl" />
          <div className="absolute left-4 top-24 h-48 w-48 animate-float rounded-full bg-primary-200/20 blur-3xl" />
        </div>
        {children}
      </body>
    </html>
  );
}
