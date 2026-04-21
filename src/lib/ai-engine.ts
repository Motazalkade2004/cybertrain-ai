import type { AIFeedback, Scenario } from "./types";

interface DecisionRecord {
  step_index: number;
  is_correct: boolean;
  response_time_ms: number;
}

const BENCHMARK_AVG = 0.62; // Average user accuracy

/**
 * AI evaluation engine — analyzes decisions and produces personalized feedback,
 * skill classification, strengths/weaknesses, and recommendations.
 */
export function evaluateAttempt(
  decisions: DecisionRecord[],
  scenario: Scenario
): AIFeedback {
  const total = decisions.length || 1;
  const correct = decisions.filter((d) => d.is_correct).length;
  const accuracy = correct / total;
  const avgResponseMs =
    decisions.reduce((s, d) => s + d.response_time_ms, 0) / total;

  // Skill classification
  let level: AIFeedback["level"] = "beginner";
  if (accuracy >= 0.85 && avgResponseMs < 12000) level = "advanced";
  else if (accuracy >= 0.6) level = "intermediate";

  // Strengths
  const strengths: string[] = [];
  if (accuracy >= 0.8) strengths.push("High decision accuracy");
  if (avgResponseMs < 8000) strengths.push("Fast threat recognition");
  if (decisions.filter((d) => d.is_correct).length >= 4)
    strengths.push("Strong fundamentals in this category");
  if (strengths.length === 0) strengths.push("Completed the full scenario");

  // Weaknesses
  const weaknesses: string[] = [];
  const wrongSteps = decisions.filter((d) => !d.is_correct).map((d) => d.step_index + 1);
  if (wrongSteps.length > 0)
    weaknesses.push(`Review steps: ${wrongSteps.join(", ")}`);
  if (avgResponseMs > 20000) weaknesses.push("Decision speed could improve");
  if (accuracy < 0.5) weaknesses.push("Foundational concepts need review");
  if (weaknesses.length === 0) weaknesses.push("None — excellent performance!");

  // Recommendation
  let recommendation_en = "";
  let recommendation_ar = "";
  if (level === "beginner") {
    recommendation_en = `Practice more ${scenario.category} basics. Try beginner scenarios in different categories to broaden fundamentals.`;
    recommendation_ar = `تدربي أكثر على أساسيات ${scenario.category}. جربي سيناريوهات مبتدئة في فئات أخرى لتوسيع الأساسيات.`;
  } else if (level === "intermediate") {
    recommendation_en = `Solid progress! Move to intermediate scenarios in related categories like Network and Web Security.`;
    recommendation_ar = `تقدم جيد! انتقلي للسيناريوهات المتوسطة في فئات مرتبطة كالشبكات وأمن الويب.`;
  } else {
    recommendation_en = `Outstanding! Tackle advanced scenarios like Zero-Day and SQL Injection to deepen expertise.`;
    recommendation_ar = `ممتاز! خوضي السيناريوهات المتقدمة كـZero-Day وحقن SQL لتعميق الخبرة.`;
  }

  const benchmarkPct = Math.round(((accuracy - BENCHMARK_AVG) / BENCHMARK_AVG) * 100);

  return {
    level,
    accuracy: Math.round(accuracy * 100),
    avgResponseMs: Math.round(avgResponseMs),
    strengths,
    weaknesses,
    recommendation_en,
    recommendation_ar,
    benchmarkPct,
  };
}
