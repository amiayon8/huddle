"use client";

import React, { useState } from "react";
import {
  Bookmark,
  Heart,
  ExternalLink,
  Plus,
  FileCode,
  Search,
  Check,
  Zap,
  Video,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { CodeBlock } from "./CodeBlock";
import { getGravatarUrl } from "../lib/gravatar";

export const CreatorView: React.FC = () => {
  const {
    creatorPosts,
    toggleLikeCreatorPost,
    toggleBookmarkCreatorPost,
    addExploreItemToSprinter,
    setMascotOpen,
  } = useHuddle();

  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedPostId, setAddedPostId] = useState<string | null>(null);

  const skillTags = [
    "All",
    ...Array.from(
      new Set(creatorPosts.map((post) => post.skillTag).filter(Boolean)),
    ),
  ];

  const filteredPosts = creatorPosts.filter((post) => {
    const matchesTag = selectedTag === "All" || post.skillTag === selectedTag;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.creatorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const handleAddToSprinter = (post: (typeof creatorPosts)[0]) => {
    addExploreItemToSprinter(post.title, post.creatorName, 15);
    setAddedPostId(post.id);
    setTimeout(() => setAddedPostId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-150">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-black/8 dark:border-white/10 pb-6">
        <div>
          <span className="ds-eyebrow text-[#2BA29D] block mb-1">
            Curated Guides & Takeaways
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] leading-none">
            Explore{" "}
            <span className="font-serif italic text-[#2BA29D] font-bold">
              topics
            </span>
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2">
            Short guides, ideas, and architecture references to inspire your
            next step.
          </p>
        </div>

        <button
          onClick={() => setMascotOpen(true)}
          className="duo-button-primary flex items-center gap-2 px-5 py-2.5 text-xs self-start sm:self-auto cursor-pointer shrink-0"
        >
          <Zap className="w-3.5 h-3.5 fill-white" />
          <span>Ask Spark for ideas</span>
        </button>
      </div>

      <div className="p-6 sm:p-8 rounded-[32px] bg-[#F2F0E9] dark:bg-[#1A1A1A] border-[3px] border-black/10 dark:border-white/10 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/mascot_idle.svg"
              alt="Spark"
              className="w-11 h-11 object-contain shrink-0"
            />
            <div>
              <span className="ds-eyebrow text-[10px] text-[#1D7F7B] dark:text-[#8FD0CC] block">
                Start a new skill
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5">
                Ready to explore a different discipline?
              </h2>
            </div>
          </div>
          <button
            onClick={() => setMascotOpen(true)}
            className="duo-button-dark px-5 py-2.5 text-xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto shrink-0"
          >
            <Zap className="w-3.5 h-3.5 text-[#2BA29D]" />
            <span>Plan a new topic</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed max-w-2xl">
          Tell Spark what you want to master. We will create a clear,
          step-by-step weekly plan tailored to your available time.
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] mr-1">
            Popular:
          </span>
          {[
            "React and Next.js App Router",
            "TypeScript Systems and Generics",
            "Python AI Agent Orchestration",
            "System Design and Scalability",
            "PostgreSQL Performance and Indexing",
            "Rust for Systems Engineering",
          ].map((skillName) => (
            <button
              key={skillName}
              onClick={() => {
                setMascotOpen(true);
              }}
              className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] border-2 border-black/10 dark:border-white/10 hover:border-[#2BA29D] hover:text-[#1D7F7B] dark:hover:text-[#8FD0CC] transition-colors cursor-pointer"
            >
              {skillName}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#6A7282] dark:text-[#99A1AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides, topics, and authors..."
            className="w-full pl-11 pr-5 py-3 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-xs sm:text-sm font-medium text-[#1A1A1A] dark:text-[#FAFAF9] focus:outline-none focus:border-[#2BA29D] placeholder:text-[#99A1AF] shadow-xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {skillTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer border-2 ${
                selectedTag === tag
                  ? "bg-[#1A1A1A] dark:bg-[#2BA29D] border-[#1A1A1A] dark:border-[#2BA29D] text-white"
                  : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25 dark:hover:border-white/25"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {filteredPosts.length === 0 ? (
          <div className="p-10 text-center rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft space-y-2">
            <p className="text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
              No topics found matching your search.
            </p>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
              Try adjusting your query or selecting another category above.
            </p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-6 sm:p-7 space-y-4 shadow-soft hover:border-black/20 dark:hover:border-white/25 hover:shadow-soft-lg transition-all"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={post.creatorAvatar?.includes("gravatar.com") ? post.creatorAvatar : getGravatarUrl(post.creatorHandle || post.creatorName, 80)}
                    alt={post.creatorName}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-black/10 dark:ring-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                        {post.creatorName}
                      </span>
                      <span className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] truncate">
                        {post.creatorHandle}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] truncate mt-0.5">
                      {post.creatorTitle} • {post.createdAt}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] text-[11px] font-extrabold uppercase tracking-wider border border-[#C5E3E3] dark:border-[#2BA29D]/30">
                    {post.skillTag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] px-2.5 py-1 rounded-full bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                    <Video className="w-3 h-3" />
                    <span>{post.duration}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                  {post.description}
                </p>

                <div className="p-4 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 flex items-start gap-3">
                  <img
                    src="/mascot_idle.svg"
                    alt="Spark"
                    className="w-5 h-5 object-contain shrink-0 mt-0.5"
                  />
                  <div className="text-xs font-medium text-[#672C00] dark:text-[#FEC96B] leading-relaxed">
                    <strong className="font-extrabold text-[#441600] dark:text-[#FAFAF9]">
                      Key takeaway:
                    </strong>{" "}
                    Focus on understanding trade-offs before choosing an
                    implementation. Clear code is easier to maintain than clever
                    code.
                  </div>
                </div>

                {post.contentSnippet && (
                  <div className="pt-2">
                    <CodeBlock code={post.contentSnippet} />
                  </div>
                )}
              </div>

              {post.resourceLinks && post.resourceLinks.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-2">
                  <div className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-1.5">
                    <FileCode className="w-3.5 h-3.5 text-[#2BA29D]" />
                    <span>Attached resources</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {post.resourceLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#2BA29D] hover:text-[#1D7F7B] hover:underline font-bold"
                      >
                        <span>{link.title}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-black/8 dark:border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLikeCreatorPost(post.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 transition-colors cursor-pointer font-bold ${
                      post.userLiked
                        ? "text-[#D03075] dark:text-[#FFBAE0] bg-[#FFEBF5] dark:bg-[#ED6295]/15 border-[#ED6295]/30"
                        : "text-[#4A5565] dark:text-[#D1D5DC] bg-white dark:bg-[#222222] border-black/10 dark:border-white/10 hover:border-[#ED6295]/40"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${post.userLiked ? "fill-[#ED6295] text-[#ED6295]" : ""}`}
                    />
                    <span>{post.likesCount}</span>
                  </button>

                  <button
                    onClick={() => toggleBookmarkCreatorPost(post.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 transition-colors cursor-pointer font-bold ${
                      post.bookmarked
                        ? "text-[#1D7F7B] dark:text-[#8FD0CC] bg-[#EEF8F7] dark:bg-[#2BA29D]/15 border-[#C5E3E3] dark:border-[#2BA29D]/30"
                        : "text-[#4A5565] dark:text-[#D1D5DC] bg-white dark:bg-[#222222] border-black/10 dark:border-white/10 hover:border-[#8FD0CC]"
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${post.bookmarked ? "fill-[#2BA29D] text-[#2BA29D]" : ""}`}
                    />
                    <span>{post.bookmarked ? "Saved" : "Save"}</span>
                  </button>
                </div>

                <button
                  onClick={() => handleAddToSprinter(post)}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold cursor-pointer ${
                    addedPostId === post.id
                      ? "duo-button-success"
                      : "duo-button-primary"
                  }`}
                >
                  {addedPostId === post.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added to your plan</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to my plan</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
