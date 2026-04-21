import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Download, RotateCcw, ArrowLeft, Trophy, Target, Clock, TrendingUp, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import type { Attempt, Scenario, AIFeedback } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/report/$attemptId")({
  component: ReportPage,
});

function ReportPage() {
  const { attemptId } = Route.useParams();
  const { t, lang, dir } = useI18n();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [downloading, setDownloading] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const { data: att } = await supabase.from("attempts").select("*").eq("id", attemptId).single();
      if (att) {
        setAttempt(att as any);
        const { data: scn } = await supabase.from("scenarios").select("*").eq("id", (att as any).scenario_id).single();
        setScenario(scn as any);
      }
    })();
  }, [attemptId]);

  const downloadPDF = async () => {
    if (!attempt || !scenario) return;
    setDownloading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 15;
      let y = 20;

      const title = lang === "ar" ? scenario.title_ar : scenario.title_en;
      const seconds = Math.round(attempt.time_taken_ms / 1000);
      const ai = (attempt.ai_feedback as AIFeedback) ?? null;
      const recommendation = ai ? (lang === "ar" ? ai.recommendation_ar : ai.recommendation_en) : "";

      // Header
      doc.setFillColor(236, 72, 153);
      doc.rect(0, 0, pageW, 35, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text("CyberTrain Report", pageW / 2, 18, { align: "center" });
      doc.setFontSize(11);
      doc.text(title, pageW / 2, 27, { align: "center" });

      y = 50;
      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.text("Performance Summary", margin, y);
      y += 8;

      doc.setFontSize(11);
      const stats = [
        ["Score", `${attempt.score} / ${attempt.max_score}`],
        ["Accuracy", `${ai?.accuracy ?? 0}%`],
        ["Time Taken", `${seconds}s`],
        ["Skill Level", ai?.level ?? "beginner"],
        ["Correct Answers", `${attempt.correct_count} / ${attempt.total_steps}`],
      ];
      stats.forEach(([k, v]) => {
        doc.setFont("helvetica", "bold");
        doc.text(`${k}:`, margin, y);
        doc.setFont("helvetica", "normal");
        doc.text(String(v), margin + 50, y);
        y += 7;
      });

      if (ai) {
        y += 5;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(34, 139, 34);
        doc.text("Strengths", margin, y);
        y += 7;
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 30, 30);
        ai.strengths.forEach((s) => {
          const lines = doc.splitTextToSize(`• ${s}`, pageW - margin * 2);
          doc.text(lines, margin, y);
          y += lines.length * 5;
        });

        y += 5;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(200, 100, 0);
        doc.text("Areas to Improve", margin, y);
        y += 7;
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 30, 30);
        ai.weaknesses.forEach((s) => {
          const lines = doc.splitTextToSize(`• ${s}`, pageW - margin * 2);
          doc.text(lines, margin, y);
          y += lines.length * 5;
        });

        y += 5;
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(236, 72, 153);
        doc.text("Recommendation", margin, y);
        y += 7;
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 30, 30);
        const recLines = doc.splitTextToSize(recommendation, pageW - margin * 2);
        doc.text(recLines, margin, y);
      }

      doc.save(`cybertrain-report-${attemptId.slice(0, 8)}.pdf`);
      toast.success("PDF downloaded");
    } catch (e: any) {
      console.error("PDF error:", e);
      toast.error("Failed to generate PDF");
    } finally {
      setDownloading(false);
    }
  };

  if (!attempt || !scenario) return <div className="text-center py-20 text-muted-foreground">{t("common.loading")}</div>;

  const ai = (attempt.ai_feedback as AIFeedback) ?? null;
  const title = lang === "ar" ? scenario.title_ar : scenario.title_en;
  const seconds = Math.round(attempt.time_taken_ms / 1000);
  const recommendation = ai ? (lang === "ar" ? ai.recommendation_ar : ai.recommendation_en) : "";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/dashboard" })} className="gap-1">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" /> {t("rep.dashboard")}
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild className="gap-1">
            <Link to="/scenarios/$slug" params={{ slug: scenario.slug }}>
              <RotateCcw className="w-4 h-4" /> {t("rep.again")}
            </Link>
          </Button>
          <Button size="sm" onClick={downloadPDF} disabled={downloading} className="gradient-primary text-primary-foreground border-0 gap-1">
            <Download className="w-4 h-4" /> {downloading ? "..." : t("rep.download")}
          </Button>
        </div>
      </div>

      <div ref={reportRef} dir={dir} className="rounded-3xl bg-card border border-border/60 p-8 md:p-10 shadow-glow space-y-6">
        <div className="text-center pb-6 border-b border-border/60">
          <div className="w-14 h-14 mx-auto rounded-2xl gradient-primary flex items-center justify-center shadow-soft mb-3">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-display font-bold text-gradient">{t("rep.title")}</h1>
          <p className="text-muted-foreground mt-1">{title}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Stat icon={Trophy} label={t("rep.score")} value={`${attempt.score}/${attempt.max_score}`} />
          <Stat icon={Target} label={t("rep.accuracy")} value={`${ai?.accuracy ?? 0}%`} />
          <Stat icon={Clock} label={t("rep.time")} value={`${seconds}s`} />
          <Stat icon={TrendingUp} label={t("rep.level")} value={t(`skill.${ai?.level ?? "beginner"}`)} />
        </div>

        {ai && (
          <div className="rounded-2xl bg-secondary/40 border border-border/60 p-5 text-center">
            <div className="text-sm text-muted-foreground mb-1">{t("rep.benchmark")}</div>
            <div className={`text-2xl font-display font-bold ${ai.benchmarkPct >= 0 ? "text-success" : "text-destructive"}`}>
              {ai.benchmarkPct >= 0 ? "+" : ""}{ai.benchmarkPct}%
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-success/5 border border-success/30 p-5">
            <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-success" /> {t("rep.strengths")}</h3>
            <ul className="space-y-1.5 text-sm">{ai?.strengths.map((s, i) => <li key={i}>• {s}</li>)}</ul>
          </div>
          <div className="rounded-2xl bg-warning/5 border border-warning/30 p-5">
            <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2"><AlertCircle className="w-5 h-5 text-warning" /> {t("rep.weaknesses")}</h3>
            <ul className="space-y-1.5 text-sm">{ai?.weaknesses.map((s, i) => <li key={i}>• {s}</li>)}</ul>
          </div>
        </div>

        <div className="rounded-2xl gradient-primary text-primary-foreground p-6 shadow-soft">
          <h3 className="font-display font-bold text-lg mb-2 flex items-center gap-2"><Sparkles className="w-5 h-5" /> {t("rep.recommendation")}</h3>
          <p className="text-sm opacity-95">{recommendation}</p>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: any }) {
  return (
    <div className="rounded-xl bg-secondary/40 p-4 text-center">
      <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-display font-bold text-lg">{value}</div>
    </div>
  );
}
