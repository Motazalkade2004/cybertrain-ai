import * as Icons from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import type { Scenario } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface Props { scenario: Scenario; }

export function ScenarioCard({ scenario }: Props) {
  const { t, lang } = useI18n();
  const iconKey = scenario.icon.split("-").map((p, i) =>
    i === 0 ? p[0].toUpperCase() + p.slice(1) : p[0].toUpperCase() + p.slice(1)
  ).join("") as keyof typeof Icons;
  const Icon = (Icons[iconKey] as Icons.LucideIcon) || Icons.Shield;
  const title = lang === "ar" ? scenario.title_ar : scenario.title_en;
  const desc = lang === "ar" ? scenario.description_ar : scenario.description_en;
  const catKey = `cat.${scenario.category}`;

  return (
    <div className="group relative rounded-2xl gradient-card border border-border/60 p-6 shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
          <Icon className="w-6 h-6 text-primary-foreground" />
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground font-medium capitalize">
          {t(`skill.${scenario.difficulty}`)}
        </span>
      </div>
      <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {scenario.steps.length} {t("scn.steps")} • {t(catKey)}
        </span>
        <Link to="/scenarios/$slug" params={{ slug: scenario.slug }}>
          <Button size="sm" className="gradient-primary text-primary-foreground border-0">
            {t("scn.start")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
