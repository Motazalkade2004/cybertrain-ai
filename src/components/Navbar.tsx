import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Shield, LogOut, Languages, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { user, signOut } = useAuth();
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  const links = user
    ? [
        { to: "/dashboard", label: t("nav.dashboard") },
        { to: "/scenarios", label: t("nav.scenarios") },
        { to: "/leaderboard", label: t("nav.leaderboard") },
        { to: "/history", label: t("nav.history") },
        { to: "/profile", label: t("nav.profile") },
      ]
    : [];

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-gradient">{t("brand.name")}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                path === l.to
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:text-foreground hover:bg-accent/50"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="gap-1"
          >
            <Languages className="w-4 h-4" />
            <span className="font-medium">{lang === "en" ? "AR" : "EN"}</span>
          </Button>
          {user ? (
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="hidden md:inline-flex gap-1">
              <LogOut className="w-4 h-4" />
              <span>{t("nav.signout")}</span>
            </Button>
          ) : (
            <Link to="/auth">
              <Button size="sm" className="gradient-primary text-primary-foreground border-0 shadow-soft">
                {t("nav.signup")}
              </Button>
            </Link>
          )}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/50 glass">
          <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent"
              >
                {l.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={handleSignOut}
                className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent text-start"
              >
                {t("nav.signout")}
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
