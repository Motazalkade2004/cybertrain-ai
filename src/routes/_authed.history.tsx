import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import type { Attempt, Scenario } from "@/lib/types";

export const Route = createFileRoute("/_authed/history")({
  component: HistoryPage,
});

function HistoryPage() {
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const [items, setItems] = useState<(Attempt & { scenario?: Scenario })[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: atts } = await supabase.from("attempts").select("*").eq("user_id", user.id).order("started_at", { ascending: false });
      const { data: scns } = await supabase.from("scenarios").select("*");
      const byId = new Map<string, Scenario>();
      ((scns as any) ?? []).forEach((s: Scenario) => byId.set(s.id, s));
      setItems(((atts as any) ?? []).map((a: Attempt) => ({ ...a, scenario: byId.get(a.scenario_id) })));
    })();
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient">{t("hist.title")}</h1>
      {items.length === 0 ? (
        <div className="rounded-2xl gradient-card border border-border/60 p-8 text-center text-muted-foreground">{t("hist.empty")}</div>
      ) : (
        <div className="space-y-3">
          {items.map((a) => (
            <div key={a.id} className="rounded-2xl gradient-card border border-border/60 p-5 flex items-center justify-between gap-3 shadow-card">
              <div className="min-w-0">
                <div className="font-display font-bold truncate">{a.scenario ? (lang === "ar" ? a.scenario.title_ar : a.scenario.title_en) : "—"}</div>
                <div className="text-xs text-muted-foreground">{new Date(a.started_at).toLocaleString(lang === "ar" ? "ar" : "en")}</div>
              </div>
              <div className="text-end shrink-0 flex items-center gap-3">
                <div>
                  <div className="font-bold text-lg text-primary">{a.score}/{a.max_score}</div>
                  <div className="text-xs text-muted-foreground capitalize">{a.status}</div>
                </div>
                {a.status === "completed" && (
                  <Link to="/report/$attemptId" params={{ attemptId: a.id }}>
                    <Button size="sm" variant="outline">{t("hist.viewReport")}</Button>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
