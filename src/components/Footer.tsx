import { Shield } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 border-t border-border/50 bg-card/40">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <span>{t("brand.name")} — {t("brand.tagline")}</span>
        </div>
        <div>© {new Date().getFullYear()} {t("brand.name")}</div>
      </div>
    </footer>
  );
}
