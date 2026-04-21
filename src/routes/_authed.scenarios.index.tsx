import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { ScenarioCard } from "@/components/ScenarioCard";
import type { Scenario } from "@/lib/types";

export const Route = createFileRoute("/_authed/scenarios/")({
  component: ScenariosList,
});

function ScenariosList() {
  const { t } = useI18n();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    supabase.from("scenarios").select("*").order("difficulty").then(({ data }) => {
      setScenarios((data as any) ?? []);
    });
  }, []);

  const cats = Array.from(new Set(scenarios.map((s) => s.category)));
  const filtered = filter === "all" ? scenarios : scenarios.filter((s) => s.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient">{t("scn.title")}</h1>
        <p className="text-muted-foreground mt-1">{t("scn.subtitle")}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>{t("scn.all")}</FilterChip>
        {cats.map((c) => (
          <FilterChip key={c} active={filter === c} onClick={() => setFilter(c)}>{t(`cat.${c}`)}</FilterChip>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((s) => <ScenarioCard key={s.id} scenario={s} />)}
      </div>
    </div>
  );
}

function FilterChip({ children, active, onClick }: any) {
  return (
    <button onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active ? "gradient-primary text-primary-foreground shadow-soft" : "bg-secondary text-secondary-foreground hover:bg-accent"
      }`}>
      {children}
    </button>
  );
}
