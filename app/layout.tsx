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
    icon: [{ url: "/logo.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isBanned = false;
  return (
    <html
      lang="en"
      className={`${lexend.variable} light`}
      suppressHydrationWarning
    >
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
        {!isBanned ? (
          <HuddleProvider>{children}</HuddleProvider>
        ) : (
          <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between p-6 md:p-12 font-sans relative overflow-hidden select-none">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[150px] pointer-events-none" />

            {/* Header */}
            <header className="w-full max-w-5xl mx-auto flex justify-between items-center z-10 border-b border-neutral-800 pb-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  System Offline / সিস্টেম অফলাইন
                </span>
              </div>
              <div className="px-3 py-1 text-[10px] font-mono border border-red-500/30 text-red-400 rounded bg-red-950/20">
                RESTRICTED ACCESS
              </div>
            </header>

            {/* Main Content */}
            <main className="w-full max-w-4xl mx-auto flex flex-col justify-center items-center my-auto py-12 z-10 text-center">
              {/* Warning Icon & Title */}
              <div className="mb-8 p-4 rounded-full bg-red-950/30 border border-red-500/20 inline-block animate-bounce-slow">
                <svg
                  className="w-12 h-12 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>

              {/* Primary Alert Headline */}
              <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 bg-gradient-to-r from-red-500 via-amber-400 to-red-500 bg-clip-text text-transparent uppercase leading-tight">
                Website Closed
                <span className="block text-2xl md:text-3.5xl mt-2 text-neutral-200 font-bold normal-case">
                  ওয়েবসাইটটি অসাময়িক কালের জন্য বন্ধ আছে
                </span>
              </h1>

              {/* High-contrast requirement display cards */}
              <div className="w-full max-w-3xl space-y-6 text-left">
                {/* Requirement 1 */}
                <div className="bg-gradient-to-r from-neutral-900 to-neutral-900/50 border border-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden group hover:border-red-500/30 transition-all duration-300">
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-red-500 to-amber-500" />
                  <div>
                    <span className="text-xs font-mono text-red-400 uppercase tracking-wider block mb-1">
                      Requirement #01
                    </span>
                    <p className="text-lg md:text-xl font-medium text-neutral-100">
                      সাদাফ চুল না কাটা পর্যন্ত...
                    </p>
                    <p className="text-sm text-neutral-400 mt-1">
                      Until Sadaf gets his hair cut, this system will remain
                      inaccessible.
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-red-950/40 text-xs font-mono text-red-300 rounded-lg border border-red-500/20 whitespace-nowrap self-start md:self-auto">
                    Awaiting Action / চুল কাটতে হবে
                  </div>
                </div>

                {/* Requirement 2 */}
                <div className="bg-gradient-to-r from-neutral-900 to-neutral-900/50 border border-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-amber-500 to-orange-500" />
                  <div>
                    <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
                      Requirement #02
                    </span>
                    <p className="text-lg md:text-xl font-medium text-neutral-100 leading-relaxed">
                      খাতায় সীমান্ত ১২০ বার{" "}
                      <span className="text-amber-400 font-extrabold italic bg-amber-950/30 px-2 py-0.5 rounded">
                        "The Nice Developer is best"
                      </span>{" "}
                      না লেখা পর্যন্ত...
                    </p>
                    <p className="text-sm text-neutral-400 mt-1">
                      Until Simanta writes "The Nice Developer is best" 120
                      times in his notebook.
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-amber-950/40 text-xs font-mono text-amber-300 rounded-lg border border-amber-500/20 whitespace-nowrap self-start md:self-auto">
                    0 / 120 Written / পেন্ডিং
                  </div>
                </div>

                {/* Requirement 2 */}
                <div className="bg-gradient-to-r from-neutral-900 to-neutral-900/50 border border-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-amber-500 to-orange-500" />
                  <div>
                    <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
                      Requirement #03
                    </span>
                    <p className="text-lg md:text-xl font-medium text-neutral-100 leading-relaxed">
                      খাতায় রাহীব ১২০ বার{" "}
                      <span className="text-amber-400 font-extrabold italic bg-amber-950/30 px-2 py-0.5 rounded">
                        "The Nice Developer is best"
                      </span>{" "}
                      না লেখা পর্যন্ত...
                    </p>
                    <p className="text-sm text-neutral-400 mt-1">
                      Until Raheeb writes "The Nice Developer is best" 100 times
                      in his notebook.
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-amber-950/40 text-xs font-mono text-amber-300 rounded-lg border border-amber-500/20 whitespace-nowrap self-start md:self-auto">
                    0 / 120 Written / পেন্ডিং
                  </div>
                </div>
              </div>

              {/* Explanatory subtitle */}
              <p className="mt-10 text-neutral-500 text-sm md:text-base max-w-xl">
                উভয় শর্ত সম্পূর্ণরূপে পূরণ না হওয়া পর্যন্ত এই ওয়েবসাইটটি
                পুনরারম্ভ করা সম্ভব নয়।
                <span className="block mt-1 font-mono text-xs opacity-75">
                  The platform will restore automatically once both conditions
                  are verified.
                </span>
              </p>
            </main>

            {/* Footer */}
            <footer className="w-full max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 border-t border-neutral-900 pt-6 text-xs font-mono text-neutral-500 z-10">
              <div>STATUS: PENDING COMPLIANCE</div>
              <div className="text-center md:text-right">
                DEVELOPED BY THE NICE DEVELOPER
              </div>
            </footer>
          </div>
        )}
      </body>
    </html>
  );
}
