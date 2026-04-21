import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Sparkles, Zap, FileText, Lock, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t } = useI18n();

  const features = [
    { icon: Shield, key: "1" },
    { icon: Sparkles, key: "2" },
    { icon: Zap, key: "3" },
    { icon: FileText, key: "4" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 rounded-full bg-lavender/30 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              <Lock className="w-3.5 h-3.5" />
              {t("hero.badge")}
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
              <span className="text-gradient">{t("hero.title")}</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/auth">
                <Button size="lg" className="gradient-primary text-primary-foreground border-0 shadow-glow gap-2 px-7">
                  {t("hero.cta.primary")}
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </Button>
              </Link>
              <Link to="/scenarios">
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/5 px-7">
                  {t("hero.cta.secondary")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
          {t("features.title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.key} className="rounded-2xl gradient-card p-6 border border-border/60 shadow-card hover:shadow-glow transition-all hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-soft">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{t(`feat.${f.key}.title`)}</h3>
              <p className="text-sm text-muted-foreground">{t(`feat.${f.key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safety */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto rounded-3xl gradient-card border border-primary/20 p-8 md:p-12 shadow-glow text-center">
          <div className="w-16 h-16 rounded-2xl gradient-primary mx-auto mb-5 flex items-center justify-center shadow-soft">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-3">{t("safety.title")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("safety.desc")}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
