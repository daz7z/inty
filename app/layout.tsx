import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { RewardModal } from "@/components/game/reward-modal";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inty — AI Learning RPG",
  description:
    "Forge your craft. Inty turns world-class courses into a learning RPG: quests, XP, skill trees, boss projects, and an AI mentor by your side.",
  metadataBase: new URL("https://inty.dev"),
  openGraph: {
    title: "Inty — AI Learning RPG",
    description:
      "Master frontend, full-stack, AI agents, design, and content as if you were levelling a character.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${space.variable} ${mono.variable}`}
    >
      <body className="min-h-screen font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <RewardModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
