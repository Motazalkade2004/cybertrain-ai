import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trophy, Target, TrendingUp, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ScenarioCard } from "@/components/ScenarioCard";
import type { Scenario, Attempt } from "@/lib/types";

export const Route = createFileRoute("/_authed/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [recommended, setRecommended] = useState<Scenario[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: prof }, { data: atts }, { data: scns }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("attempts").select("*").eq("user_id", user.id).order("started_at", { ascending: false }).limit(5),
        supabase.from("scenarios").select("*").limit(3),
      ]);
      setProfile(prof);
      setAttempts((atts as any) ?? []);
      setRecommended((scns as any) ?? []);
    })();
  }, [user]);

  const greeting = profile?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">{t("dash.greeting")}</p>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient mt-1">{greeting} ✨</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Trophy} label={t("dash.totalScore")} value={profile?.total_score ?? 0} />
        <StatCard icon={Target} label={t("dash.attempts")} value={profile?.total_attempts ?? 0} />
        <StatCard icon={TrendingUp} label={t("dash.skill")} value={t(`skill.${profile?.skill_level ?? "beginner"}`)} />
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" /> {t("dash.recommended")}
          </h2>
          <Link to="/scenarios"><Button variant="ghost" size="sm">{t("dash.viewAll")}</Button></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommended.map((s) => <ScenarioCard key={s.id} scenario={s} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold mb-4">{t("dash.recent")}</h2>
        {attempts.length === 0 ? (
          <div className="rounded-2xl gradient-card border border-border/60 p-8 text-center text-muted-foreground">
            {t("dash.noSessions")}
          </div>
        ) : (
          <div className="space-y-2">
            {attempts.map((a) => (
              <Link key={a.id} to="/report/$attemptId" params={{ attemptId: a.id }}
                className="block rounded-xl gradient-card border border-border/60 p-4 hover:shadow-soft transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{a.status === "completed" ? `${a.score}/${a.max_score}` : t("common.loading")}</div>
                    <div className="text-xs text-muted-foreground">{new Date(a.started_at).toLocaleString(lang === "ar" ? "ar" : "en")}</div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary capitalize">{a.status}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: any }) {
  return (
    <div className="rounded-2xl gradient-card border border-border/60 p-5 shadow-card">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="text-xl font-display font-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}
