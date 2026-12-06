import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PortfolioAssistant } from "@/features/assistant/PortfolioAssistant";
import { PROFILE_DATA } from "@/shared/data/profile";
import { FloatingNavbar } from "@/shared/layout/FloatingNavbar";
import { Footer } from "@/shared/layout/Footer";
import { MotionProvider } from "@/shared/motion/MotionProvider";
import { LocaleProvider } from "@/shared/contexts/LocaleContext";
import { ThemeProvider } from "@/shared/contexts/ThemeContext";
import { StarfieldBackground } from "@/shared/ui/StarfieldBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://gabrielgonzalez.dev"
  ),
  title: `${PROFILE_DATA.firstName} González | Software Engineer & Full Stack Developer`,
  description: PROFILE_DATA.heroBio,
  keywords: [
    "Gabriel González",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Hasura",
    "n8n",
    "Portafolio",
  ],
  openGraph: {
    title: `${PROFILE_DATA.firstName} González | Software Engineer`,
    description: PROFILE_DATA.heroBio,
    type: "website",
    locale: "es_ES",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('gabo-portfolio-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.style.colorScheme='light';}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative flex min-h-screen flex-col bg-[#FBF8F3] text-stone-900 transition-colors duration-300 selection:bg-amber-600 selection:text-white dark:bg-[#0B0D1A] dark:text-violet-50 dark:selection:bg-violet-500 dark:selection:text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
        >
          <StarfieldBackground />
          <div className="bg-lofi-grid absolute inset-0" />
          <div className="absolute -top-44 left-1/2 h-[500px] w-[820px] -translate-x-1/2 rounded-full bg-amber-500/[0.06] blur-3xl dark:bg-violet-600/[0.13]" />
          <div className="absolute bottom-0 right-1/4 h-[360px] w-[520px] rounded-full bg-orange-400/[0.04] blur-3xl dark:bg-sky-500/[0.08]" />
        </div>
        <ThemeProvider>
          <LocaleProvider>
            <MotionProvider>
              <FloatingNavbar />
              <div className="flex-1">{children}</div>
              <Footer />
              <PortfolioAssistant />
            </MotionProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
