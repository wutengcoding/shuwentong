import type { AIAnswer, Insight, SurveyQuestion } from "@/types/survey";

export const DEFAULT_TOPIC = "中国一线城市白领对 AI 办公工具的接受度";

export const SAMPLE_QUESTIONS: SurveyQuestion[] = [
  {
    id: "Q1",
    title: "目前在日常工作中使用 AI 办公工具的频次",
    type: "likert",
    options: ["完全不用", "偶尔尝试", "每周1-2次", "每天都用"],
    intent: "了解 AI 工具渗透率"
  },
  {
    id: "Q2",
    title: "最常使用的 AI 办公场景",
    type: "multi",
    options: ["文案/邮件撰写", "数据分析", "绘图/设计", "会议纪要"],
    intent: "识别核心使用场景"
  },
  {
    id: "Q3",
    title: "使用 AI 工具时最关心的因素",
    type: "single",
    options: ["准确性", "安全合规", "易用性", "成本"],
    intent: "探测决策关键因素"
  },
  {
    id: "Q4",
    title: "请分享你最看好 AI 办公的增长机会",
    type: "open",
    intent: "挖掘创新机会"
  }
];

export const SAMPLE_ANSWERS: AIAnswer[] = [
  {
    questionId: "Q1",
    summary: "63% 的受访白领表示每天都会接触至少一种 AI 工具。",
    highlights: ["AI 工具已成为默认工作流", "对重复性任务最有效"],
    confidence: 0.87
  },
  {
    questionId: "Q2",
    summary: "文案撰写与会议纪要生成是排名前二的高频场景。",
    highlights: ["节省沟通成本", "减少信息遗漏"],
    confidence: 0.81
  },
  {
    questionId: "Q3",
    summary: "安全合规与准确性被提及次数最高。",
    highlights: ["大型企业审批更严格", "SaaS 采购注重国产化"],
    confidence: 0.78
  },
  {
    questionId: "Q4",
    summary: "跨软件协同和知识库自动化被视为下一波增长点。",
    highlights: ["多模态输入", "行业知识蒸馏"],
    confidence: 0.73
  }
];

export const SAMPLE_INSIGHTS: Insight[] = [
  {
    title: "渗透率临界点已过",
    detail: "在白领人群中，AI 办公工具的日活已接近 6 成，意味着市场教育完成，焦点转向体验差异化。",
    impact: "产品需提供更细分的垂直场景，抢占默认入口。"
  },
  {
    title: "安全成为采购第一门槛",
    detail: "大型客户在招标阶段将数据驻留和权限审计列为硬性指标。",
    impact: "需要在方案中突出国产化与私有化部署能力。"
  },
  {
    title: "AI 办公第二增长曲线",
    detail: "知识库自动萃取 + 即时问答成为 HR、客服、法务等职能部门的共同诉求。",
    impact: "围绕知识运营推出行业 Starter Kit，加速交付。"
  }
];

export const mockQuestionsFromTopic = (topic: string): SurveyQuestion[] =>
  SAMPLE_QUESTIONS.map((q, idx) => ({
    ...q,
    id: `Q${idx + 1}`,
    title: q.title.replace("AI", topic.split(" ")[0] ?? "AI")
  }));
