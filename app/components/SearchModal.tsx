"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { fetchSearchSuggestions } from "../lib/supabase";
import { getGravatarUrl } from "../lib/gravatar";

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, setActiveTab, creators, posts } =
    useHuddle();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);

  useEffect(() => {
    fetchSearchSuggestions().then((data) => {
      if (data && data.length > 0) setSuggestions(data);
    });
  }, []);

  if (!searchOpen) return null;

  const recentSearches =
    suggestions.length > 0
      ? suggestions.map((s) => s.title).slice(0, 4)
      : [
          "System Architecture",
          "Next.js App Router",
          "TypeScript Generics",
          "Sumaiya Kabir",
        ];

  const suggestedTopics =
    suggestions.length > 0
      ? suggestions
          .filter((s) => s.category === "Track")
          .map((s) => s.title)
      : [
          "System Design",
          "React Server Components",
          "TypeScript Fundamentals",
          "UI Micro-interactions",
        ];

  const filteredCreators = creators.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.title.toLowerCase().includes(query.toLowerCase()),
  );

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.content.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] shadow-soft-lg overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-4 sm:p-5 border-b-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#2BA29D] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, guides, and creators..."
            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#FAFAF9] placeholder-[#99A1AF] focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!query ? (
            <>
              <div className="space-y-2.5">
                <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                  Recent searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((rs) => (
                    <button
                      key={rs}
                      onClick={() => setQuery(rs)}
                      className="px-3.5 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#2BA29D] transition-colors cursor-pointer"
                    >
                      {rs}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                  Suggested topics
                </span>
                <div className="flex flex-wrap gap-2">
                  {suggestedTopics.map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        setSearchOpen(false);
                        setActiveTab("explore");
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/30 text-[#1D7F7B] dark:text-[#8FD0CC] text-xs font-extrabold hover:bg-[#DDF1F0] transition-colors cursor-pointer"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {filteredCreators.length > 0 && (
                <div className="space-y-2">
                  <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                    Creators
                  </span>
                  <div className="space-y-2">
                    {filteredCreators.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          setSearchOpen(false);
                          setActiveTab("explore");
                        }}
                        className="p-3.5 rounded-2xl border-2 border-black/8 dark:border-white/10 hover:border-[#2BA29D] hover:bg-[#EEF8F7]/50 dark:hover:bg-[#222222] cursor-pointer flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={c.avatar?.includes("gravatar.com") ? c.avatar : getGravatarUrl(c.handle || c.name, 64)}
                            alt={c.name}
                            className="w-9 h-9 rounded-full object-cover border border-black/10 dark:border-white/10"
                          />
                          <div>
                            <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                              {c.name}
                            </div>
                            <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                              {c.title}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#2BA29D]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredPosts.length > 0 && (
                <div className="space-y-2">
                  <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] block">
                    Guides and topics
                  </span>
                  <div className="space-y-2">
                    {filteredPosts.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setSearchOpen(false);
                          setActiveTab("explore");
                        }}
                        className="p-3.5 rounded-2xl border-2 border-black/8 dark:border-white/10 hover:border-[#2BA29D] hover:bg-[#EEF8F7]/50 dark:hover:bg-[#222222] cursor-pointer transition-colors"
                      >
                        <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                          {p.title}
                        </div>
                        <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                          {p.authorName} • {p.skillTitle}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredCreators.length === 0 && filteredPosts.length === 0 && (
                <div className="py-8 text-center text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  No matching creators or topics found.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
