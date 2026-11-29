import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { HuddleProvider } from "./context/HuddleContext";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Huddle - Skill Development Platform",
  description:
    "A calm, focused space for deliberate skill practice with intimate 4-member micro-squads and curated roadmap steps.",
  icons: {
    icon: [
      { url: "/logo.svg" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lexend.variable} light`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('huddle_theme');if(t==='dark'){document.documentElement.classList.remove('light');document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${lexend.className} min-h-screen bg-[#FAFAF9] dark:bg-[#111111] text-[#1A1A1A] dark:text-[#FAFAF9] antialiased selection:bg-[#2BA29D] selection:text-white transition-colors duration-150`}
      >
        <HuddleProvider>{children}</HuddleProvider>
      </body>
    </html>
  );
}
