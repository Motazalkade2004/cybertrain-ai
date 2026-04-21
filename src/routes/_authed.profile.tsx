import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/_authed/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { t, lang, setLang } = useI18n();
  const { user } = useAuth();
  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("full_name,language_pref").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (data) {
        setFullName(data.full_name ?? "");
        if (data.language_pref === "ar" || data.language_pref === "en") setLang(data.language_pref);
      }
    });
  }, [user, setLang]);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    await supabase.from("profiles").update({ full_name: fullName, language_pref: lang }).eq("id", user.id);
    setSaving(false);
    toast.success(t("prof.saved"));
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient">{t("prof.title")}</h1>
      <div className="rounded-3xl gradient-card border border-border/60 p-6 shadow-card space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">{t("auth.email")}</Label>
          <Input id="email" value={user?.email ?? ""} disabled />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="name">{t("auth.fullname")}</Label>
          <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={80} />
        </div>
        <div className="space-y-1.5">
          <Label>{t("prof.language")}</Label>
          <div className="flex gap-2">
            <Button variant={lang === "en" ? "default" : "outline"} onClick={() => setLang("en")} className={lang === "en" ? "gradient-primary text-primary-foreground border-0" : ""}>English</Button>
            <Button variant={lang === "ar" ? "default" : "outline"} onClick={() => setLang("ar")} className={lang === "ar" ? "gradient-primary text-primary-foreground border-0" : ""}>العربية</Button>
          </div>
        </div>
        <Button onClick={save} disabled={saving} className="w-full gradient-primary text-primary-foreground border-0">{t("prof.save")}</Button>
      </div>
    </div>
  );
}
