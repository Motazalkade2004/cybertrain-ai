import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trophy, Medal, Award } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authed/leaderboard")({
  component: LeaderboardPage,
});

interface Row {
  id: string;
  full_name: string;
  total_score: number;
  total_attempts: number;
  skill_level: string;
}

function LeaderboardPage() {
  const { t } = useI18n();
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("leaderboard" as any)
      .select("*")
      .then(({ data }) => {
        setRows((data as any) ?? []);
        setLoading(false);
      });
  }, []);

  const rankIcon = (i: number) => {
    if (i === 0) return <Trophy className="w-5 h-5 text-amber-500" />;
    if (i === 1) return <Medal className="w-5 h-5 text-slate-400" />;
    if (i === 2) return <Award className="w-5 h-5 text-orange-400" />;
    return <span className="text-muted-foreground font-semibold w-5 text-center">{i + 1}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center shadow-soft">
          <Trophy className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient">{t("lb.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("lb.subtitle")}</p>
        </div>
      </div>

      <div className="rounded-2xl gradient-card border border-border/60 shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">{t("common.loading")}</div>
        ) : rows.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">{t("lb.empty")}</div>
        ) : (
          <div className="divide-y divide-border/50">
            <div className="grid grid-cols-12 px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-secondary/40">
              <div className="col-span-1">{t("lb.rank")}</div>
              <div className="col-span-5">{t("lb.player")}</div>
              <div className="col-span-2 text-center">{t("lb.level")}</div>
              <div className="col-span-2 text-center">{t("lb.attempts")}</div>
              <div className="col-span-2 text-end">{t("lb.score")}</div>
            </div>
            {rows.map((r, i) => {
              const isMe = user?.id === r.id;
              return (
                <div
                  key={r.id}
                  className={`grid grid-cols-12 px-5 py-4 items-center transition-colors ${
                    isMe ? "bg-primary/10" : "hover:bg-accent/30"
                  }`}
                >
                  <div className="col-span-1 flex items-center">{rankIcon(i)}</div>
                  <div className="col-span-5 font-medium flex items-center gap-2">
                    <span className="truncate">{r.full_name}</span>
                    {isMe && (
                      <span className="text-xs px-2 py-0.5 rounded-full gradient-primary text-primary-foreground">
                        {t("lb.you")}
                      </span>
                    )}
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground capitalize">
                      {t(`skill.${r.skill_level}`)}
                    </span>
                  </div>
                  <div className="col-span-2 text-center text-muted-foreground">{r.total_attempts}</div>
                  <div className="col-span-2 text-end font-display font-bold text-gradient text-lg">
                    {r.total_score}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
