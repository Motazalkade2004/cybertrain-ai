import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, ChevronRight, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { evaluateAttempt } from "@/lib/ai-engine";
import type { Scenario } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/scenarios/$slug")({
  component: PlayScenario,
});

interface DecisionState {
  step_index: number;
  choice_index: number;
  is_correct: boolean;
  response_time_ms: number;
}

function PlayScenario() {
  const { slug } = Route.useParams();
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [decisions, setDecisions] = useState<DecisionState[]>([]);
  const [stepStart, setStepStart] = useState(Date.now());
  const [startedAt] = useState(Date.now());
  const [finishing, setFinishing] = useState(false);
  // For each step: array of original indices in the shuffled display order
  const [shuffledOrders, setShuffledOrders] = useState<number[][]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: scn } = await supabase.from("scenarios").select("*").eq("slug", slug).single();
      if (!scn) return;
      const scnTyped = scn as any as Scenario;
      // Generate a random display order for each step (Fisher–Yates)
      const orders = scnTyped.steps.map((s) => {
        const len = s.options_en.length;
        const arr = Array.from({ length: len }, (_, i) => i);
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      });
      setShuffledOrders(orders);
      setScenario(scnTyped);
      const { data: att } = await supabase.from("attempts").insert({
        user_id: user.id,
        scenario_id: scnTyped.id,
        max_score: scnTyped.max_score,
        total_steps: scnTyped.steps.length,
      }).select().single();
      if (att) setAttemptId(att.id);
      setStepStart(Date.now());
    })();
  }, [slug, user]);

  if (!scenario || !attemptId) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>;
  }

  const step = scenario.steps[stepIdx];
  const prompt = lang === "ar" ? step.prompt_ar : step.prompt_en;
  const rawOptions = lang === "ar" ? step.options_ar : step.options_en;
  const order = shuffledOrders[stepIdx] ?? rawOptions.map((_, i) => i);
  const displayOptions = order.map((origIdx) => rawOptions[origIdx]);
  const explanation = lang === "ar" ? step.explanation_ar : step.explanation_en;
  const isLast = stepIdx === scenario.steps.length - 1;

  const handleConfirm = async () => {
    if (selected === null) return;
    const responseMs = Date.now() - stepStart;
    const isCorrect = selected === step.correct;
    const dec: DecisionState = { step_index: stepIdx, choice_index: selected, is_correct: isCorrect, response_time_ms: responseMs };
    setDecisions((d) => [...d, dec]);
    setSubmitted(true);
    await supabase.from("decisions_log").insert({
      attempt_id: attemptId, user_id: user!.id,
      step_index: stepIdx, choice_index: selected,
      is_correct: isCorrect, response_time_ms: responseMs,
    });
  };

  const handleNext = async () => {
    if (!isLast) {
      setStepIdx(stepIdx + 1);
      setSelected(null);
      setSubmitted(false);
      setStepStart(Date.now());
      return;
    }
    setFinishing(true);
    const totalMs = Date.now() - startedAt;
    const correctCount = decisions.filter((d) => d.is_correct).length;
    const score = Math.round((correctCount / scenario.steps.length) * scenario.max_score);
    const ai = evaluateAttempt(decisions, scenario);

    await supabase.from("attempts").update({
      score, correct_count: correctCount, time_taken_ms: totalMs,
      status: "completed", ai_feedback: ai as any, completed_at: new Date().toISOString(),
    }).eq("id", attemptId);

    const { data: prof } = await supabase.from("profiles").select("total_score,total_attempts").eq("id", user!.id).single();
    if (prof) {
      await supabase.from("profiles").update({
        total_score: (prof.total_score ?? 0) + score,
        total_attempts: (prof.total_attempts ?? 0) + 1,
        skill_level: ai.level,
      }).eq("id", user!.id);
    }
    toast.success(t("play.correct"));
    navigate({ to: "/report/$attemptId", params: { attemptId } });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">{t("play.step")} {stepIdx + 1} {t("play.of")} {scenario.steps.length}</span>
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/scenarios" })}>{t("play.exit")}</Button>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div className="h-full gradient-primary transition-all" style={{ width: `${((stepIdx + (submitted ? 1 : 0)) / scenario.steps.length) * 100}%` }} />
        </div>
      </div>

      <div className="rounded-2xl gradient-card border border-border/60 p-6 md:p-8 shadow-card">
        <h2 className="font-display font-bold text-xl md:text-2xl mb-6">{prompt}</h2>
        <div className="space-y-2">
          {displayOptions.map((opt, displayIdx) => {
            const origIdx = order[displayIdx];
            const isCorrect = origIdx === step.correct;
            const isPicked = selected === origIdx;
            let cls = "border-border hover:border-primary/40 hover:bg-accent/30";
            if (submitted) {
              if (isCorrect) cls = "border-success bg-success/10";
              else if (isPicked) cls = "border-destructive bg-destructive/10";
              else cls = "border-border opacity-60";
            } else if (isPicked) {
              cls = "border-primary bg-primary/10";
            }
            return (
              <button key={displayIdx} disabled={submitted} onClick={() => setSelected(origIdx)}
                className={`w-full text-start rounded-xl border-2 p-4 transition-all flex items-center justify-between gap-3 ${cls}`}>
                <span className="text-sm md:text-base">{opt}</span>
                {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-success shrink-0" />}
                {submitted && isPicked && !isCorrect && <XCircle className="w-5 h-5 text-destructive shrink-0" />}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className={`mt-5 rounded-xl p-4 ${selected === step.correct ? "bg-success/10 border border-success/30" : "bg-destructive/10 border border-destructive/30"}`}>
            <div className="font-semibold mb-1 flex items-center gap-2">
              {selected === step.correct ? <><CheckCircle2 className="w-4 h-4 text-success" /> {t("play.correct")}</> : <><XCircle className="w-4 h-4 text-destructive" /> {t("play.incorrect")}</>}
            </div>
            <p className="text-sm text-muted-foreground">{explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          {!submitted ? (
            <Button onClick={handleConfirm} disabled={selected === null} className="gradient-primary text-primary-foreground border-0">
              {t("play.confirm")}
            </Button>
          ) : (
            <Button onClick={handleNext} disabled={finishing} className="gradient-primary text-primary-foreground border-0 gap-2">
              {finishing && <Loader2 className="w-4 h-4 animate-spin" />}
              {isLast ? t("play.finish") : t("play.next")}
              {!isLast && <ChevronRight className="w-4 h-4 rtl:rotate-180" />}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
