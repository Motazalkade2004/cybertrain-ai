import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

export const dict: Dict = {
  // Brand
  "brand.name": { en: "CyberTrain AI", ar: "سايبر تريين AI" },
  "brand.tagline": { en: "AI-powered cybersecurity training", ar: "تدريب الأمن السيبراني بالذكاء الاصطناعي" },

  // Nav
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.scenarios": { en: "Scenarios", ar: "السيناريوهات" },
  "nav.dashboard": { en: "Dashboard", ar: "لوحة التحكم" },
  "nav.history": { en: "History", ar: "السجل" },
  "nav.profile": { en: "Profile", ar: "الملف الشخصي" },
  "nav.leaderboard": { en: "Leaderboard", ar: "المتصدرون" },

  // Leaderboard
  "lb.title": { en: "Leaderboard", ar: "لوحة المتصدرين" },
  "lb.subtitle": { en: "Top defenders ranked by total score", ar: "أفضل المدافعين حسب النقاط الإجمالية" },
  "lb.rank": { en: "Rank", ar: "الترتيب" },
  "lb.player": { en: "Player", ar: "اللاعب" },
  "lb.score": { en: "Score", ar: "النقاط" },
  "lb.attempts": { en: "Attempts", ar: "المحاولات" },
  "lb.level": { en: "Level", ar: "المستوى" },
  "lb.you": { en: "You", ar: "أنت" },
  "lb.empty": { en: "No players yet. Be the first!", ar: "لا يوجد لاعبون بعد. كن الأول!" },
  "nav.signin": { en: "Sign In", ar: "تسجيل الدخول" },
  "nav.signup": { en: "Get Started", ar: "ابدأ الآن" },
  "nav.signout": { en: "Sign Out", ar: "تسجيل الخروج" },

  // Landing
  "hero.title": { en: "Master Cybersecurity in a Safe Simulated World", ar: "أتقن الأمن السيبراني في عالم محاكاة آمن" },
  "hero.subtitle": { en: "Practice real attack scenarios, get instant AI feedback, and track your growth — all without touching a single real system.", ar: "تدرّب على سيناريوهات هجوم حقيقية، احصل على تغذية راجعة فورية بالذكاء الاصطناعي، وتتبّع تطوّرك — دون لمس أي نظام حقيقي." },
  "hero.cta.primary": { en: "Start Training Free", ar: "ابدأ التدريب مجاناً" },
  "hero.cta.secondary": { en: "Browse Scenarios", ar: "تصفّح السيناريوهات" },
  "hero.badge": { en: "100% Safe • Educational", ar: "100% آمن • تعليمي" },

  "features.title": { en: "Everything you need to become a cyber defender", ar: "كل ما تحتاجه لتصبح مدافعاً سيبرانياً" },
  "feat.1.title": { en: "12 Real-World Scenarios", ar: "12 سيناريو واقعي" },
  "feat.1.desc": { en: "Phishing, Ransomware, DDoS, SQL Injection and more.", ar: "احتيال، فدية، حجب خدمة، حقن SQL والمزيد." },
  "feat.2.title": { en: "AI-Powered Evaluation", ar: "تقييم بالذكاء الاصطناعي" },
  "feat.2.desc": { en: "Personalized feedback, skill leveling, and recommendations.", ar: "تغذية راجعة شخصية، تصنيف المهارات، وتوصيات." },
  "feat.3.title": { en: "Instant Feedback", ar: "تغذية راجعة فورية" },
  "feat.3.desc": { en: "See why each decision was right or wrong, in real time.", ar: "اعرف لماذا كل قرار صحيح أو خاطئ، فورياً." },
  "feat.4.title": { en: "Beautiful PDF Reports", ar: "تقارير PDF احترافية" },
  "feat.4.desc": { en: "Download a polished evaluation after every session.", ar: "حمّل تقرير تقييم أنيق بعد كل جلسة." },

  "safety.title": { en: "Safe by Design", ar: "آمن بالتصميم" },
  "safety.desc": { en: "No real hacking. No real systems. Pure simulation in a controlled environment for educational purposes only.", ar: "لا اختراق حقيقي. لا أنظمة حقيقية. محاكاة بحتة في بيئة محكومة لأغراض تعليمية فقط." },

  // Auth
  "auth.welcome": { en: "Welcome back", ar: "مرحباً بعودتك" },
  "auth.create": { en: "Create your account", ar: "أنشئ حسابك" },
  "auth.email": { en: "Email", ar: "البريد الإلكتروني" },
  "auth.password": { en: "Password", ar: "كلمة المرور" },
  "auth.fullname": { en: "Full Name", ar: "الاسم الكامل" },
  "auth.signin": { en: "Sign In", ar: "تسجيل الدخول" },
  "auth.signup": { en: "Sign Up", ar: "إنشاء حساب" },
  "auth.toggle.signup": { en: "Don't have an account? Sign up", ar: "ليس لديك حساب؟ سجّل الآن" },
  "auth.toggle.signin": { en: "Already have an account? Sign in", ar: "لديك حساب؟ سجّل الدخول" },
  "auth.success.signin": { en: "Signed in successfully", ar: "تم تسجيل الدخول بنجاح" },
  "auth.success.signup": { en: "Account created! You're now signed in.", ar: "تم إنشاء الحساب! أنت الآن مسجّل الدخول." },
  "auth.error": { en: "Authentication failed", ar: "فشلت المصادقة" },

  // Dashboard
  "dash.greeting": { en: "Welcome back", ar: "مرحباً بعودتك" },
  "dash.totalScore": { en: "Total Score", ar: "النقاط الإجمالية" },
  "dash.attempts": { en: "Attempts", ar: "المحاولات" },
  "dash.skill": { en: "Skill Level", ar: "مستوى المهارة" },
  "dash.continue": { en: "Continue Training", ar: "تابع التدريب" },
  "dash.recent": { en: "Recent Sessions", ar: "الجلسات الأخيرة" },
  "dash.noSessions": { en: "No sessions yet. Start your first scenario!", ar: "لا توجد جلسات بعد. ابدأ أول سيناريو!" },
  "dash.viewAll": { en: "View All", ar: "عرض الكل" },
  "dash.recommended": { en: "Recommended For You", ar: "موصى به لك" },

  // Skills
  "skill.beginner": { en: "Beginner", ar: "مبتدئ" },
  "skill.intermediate": { en: "Intermediate", ar: "متوسط" },
  "skill.advanced": { en: "Advanced", ar: "متقدم" },

  // Scenarios
  "scn.title": { en: "Training Scenarios", ar: "سيناريوهات التدريب" },
  "scn.subtitle": { en: "Pick a scenario and start defending.", ar: "اختر سيناريو وابدأ الدفاع." },
  "scn.start": { en: "Start", ar: "ابدأ" },
  "scn.steps": { en: "steps", ar: "خطوات" },
  "scn.difficulty": { en: "Difficulty", ar: "الصعوبة" },
  "scn.category": { en: "Category", ar: "الفئة" },
  "scn.all": { en: "All", ar: "الكل" },

  // Player
  "play.step": { en: "Step", ar: "خطوة" },
  "play.of": { en: "of", ar: "من" },
  "play.correct": { en: "Correct!", ar: "صحيح!" },
  "play.incorrect": { en: "Not quite", ar: "ليس تماماً" },
  "play.next": { en: "Next", ar: "التالي" },
  "play.finish": { en: "Finish & See Report", ar: "إنهاء وعرض التقرير" },
  "play.confirm": { en: "Confirm", ar: "تأكيد" },
  "play.exit": { en: "Exit", ar: "خروج" },

  // Report
  "rep.title": { en: "Your Evaluation Report", ar: "تقرير التقييم" },
  "rep.score": { en: "Final Score", ar: "النقاط النهائية" },
  "rep.accuracy": { en: "Accuracy", ar: "الدقة" },
  "rep.time": { en: "Time Taken", ar: "الوقت المستغرق" },
  "rep.level": { en: "Skill Level", ar: "مستوى المهارة" },
  "rep.strengths": { en: "Strengths", ar: "نقاط القوة" },
  "rep.weaknesses": { en: "Areas to Improve", ar: "نقاط التحسين" },
  "rep.recommendation": { en: "Recommended Path", ar: "المسار الموصى به" },
  "rep.download": { en: "Download PDF", ar: "تحميل PDF" },
  "rep.again": { en: "Try Again", ar: "حاول مجدداً" },
  "rep.dashboard": { en: "Back to Dashboard", ar: "عودة للوحة التحكم" },
  "rep.benchmark": { en: "vs Average User", ar: "مقابل المتوسط" },

  // History
  "hist.title": { en: "Training History", ar: "سجل التدريب" },
  "hist.empty": { en: "Your completed sessions will appear here.", ar: "ستظهر جلساتك المكتملة هنا." },
  "hist.viewReport": { en: "View Report", ar: "عرض التقرير" },

  // Profile
  "prof.title": { en: "Your Profile", ar: "ملفك الشخصي" },
  "prof.language": { en: "Language", ar: "اللغة" },
  "prof.save": { en: "Save Changes", ar: "حفظ التغييرات" },
  "prof.saved": { en: "Profile updated", ar: "تم تحديث الملف" },

  // Common
  "common.loading": { en: "Loading...", ar: "جارٍ التحميل..." },
  "common.error": { en: "Something went wrong", ar: "حدث خطأ ما" },
  "common.back": { en: "Back", ar: "رجوع" },
  "common.close": { en: "Close", ar: "إغلاق" },

  // Categories
  "cat.phishing": { en: "Phishing", ar: "احتيال" },
  "cat.malware": { en: "Malware", ar: "برمجيات خبيثة" },
  "cat.network": { en: "Network", ar: "شبكات" },
  "cat.social": { en: "Social Engineering", ar: "هندسة اجتماعية" },
  "cat.authentication": { en: "Authentication", ar: "مصادقة" },
  "cat.web": { en: "Web Security", ar: "أمن الويب" },
  "cat.insider": { en: "Insider Threat", ar: "تهديد داخلي" },
  "cat.advanced": { en: "Advanced", ar: "متقدم" },
};

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved === "en" || saved === "ar") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => dict[key]?.[lang] ?? key;

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
