import { Outlet, createRootRoute, HeadContent, Scripts, Link } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { I18nProvider } from "@/lib/i18n";
import { AuthProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 gradient-hero">
      <div className="max-w-md text-center glass rounded-3xl p-10 shadow-glow">
        <h1 className="text-7xl font-display font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft hover:shadow-glow transition-shadow"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CyberTrain AI — Cybersecurity Training Platform" },
      { name: "description", content: "AI-powered cybersecurity training simulator. Practice phishing, malware, ransomware, DDoS and more in a safe environment." },
      { name: "author", content: "CyberTrain AI" },
      { property: "og:title", content: "CyberTrain AI — Cybersecurity Training Platform" },
      { property: "og:description", content: "AI-powered cybersecurity training simulator. Practice phishing, malware, ransomware, DDoS and more in a safe environment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CyberTrain AI — Cybersecurity Training Platform" },
      { name: "twitter:description", content: "AI-powered cybersecurity training simulator. Practice phishing, malware, ransomware, DDoS and more in a safe environment." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/619dc3e8-fd8a-4431-91da-2da0d447d3dd/id-preview-dfa1cd3e--6adfedcf-1c86-441a-9979-561addd60c0d.lovable.app-1776692446839.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/619dc3e8-fd8a-4431-91da-2da0d447d3dd/id-preview-dfa1cd3e--6adfedcf-1c86-441a-9979-561addd60c0d.lovable.app-1776692446839.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <I18nProvider>
      <AuthProvider>
        <Outlet />
        <Toaster />
      </AuthProvider>
    </I18nProvider>
  );
}
