"use client";

import React, { useState } from "react";
import {
  Users,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Search,
  Plus,
  ThumbsUp,
  Share2,
  Check,
  Send,
  X,
  ExternalLink,
  ChevronRight,
  Filter,
  CheckCircle2,
  Globe,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { Community, CommunityPost, CommunityReply } from "../types/huddle";
import { getUserAvatarUrl } from "../lib/gravatar";

export const CommunityView: React.FC = () => {
  const {
    user,
    communities,
    posts,
    joinCommunity,
    leaveCommunity,
    createCommunityPost,
    toggleUpvotePost,
    addReplyToPost,
    setActiveTab,
  } = useHuddle();

  const [selectedCommunityId, setSelectedCommunityId] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState<Record<string, string>>({});
  const [isComposerOpen, setIsComposerOpen] = useState<boolean>(false);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const [newPostCommunityId, setNewPostCommunityId] = useState<string>(
    communities[0]?.id || "general",
  );
  const [newPostCategory, setNewPostCategory] = useState<
    "discussion" | "question" | "idea" | "showcase"
  >("discussion");
  const [newPostTitle, setNewPostTitle] = useState<string>("");
  const [newPostContent, setNewPostContent] = useState<string>("");
  const [newPostTags, setNewPostTags] = useState<string>("");

  const joinedCommunities = communities.filter((c) => c.isJoined);

  const filteredPosts = posts.filter((post) => {
    const matchesCommunity =
      selectedCommunityId === "all" ||
      selectedCommunityId === "joined"
        ? selectedCommunityId === "joined"
          ? joinedCommunities.some((c) => c.id === post.communityId)
          : true
        : post.communityId === selectedCommunityId;

    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;

    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCommunity && matchesCategory && matchesSearch;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const targetCommunity = communities.find(
      (c) => c.id === newPostCommunityId,
    );

    const tagsArray = newPostTags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    createCommunityPost(
      newPostTitle.trim(),
      newPostContent.trim(),
      targetCommunity?.slug || "general",
      newPostCategory,
      newPostCommunityId,
      targetCommunity?.name,
      tagsArray.length > 0 ? tagsArray : targetCommunity?.tags.slice(0, 3),
    );

    setIsComposerOpen(false);
    setNewPostTitle("");
    setNewPostContent("");
    setNewPostTags("");
  };

  const handleSendReply = (postId: string) => {
    const text = replyInput[postId] || "";
    if (!text.trim()) return;

    addReplyToPost(postId, text.trim());
    setReplyInput((prev) => ({ ...prev, [postId]: "" }));
  };

  const handleCopyLink = (postId: string) => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(
        `${window.location.origin}/app?tab=community&post=${postId}`,
      );
      setCopiedPostId(postId);
      setTimeout(() => setCopiedPostId(null), 2000);
    }
  };

  const getCategoryBadge = (category: CommunityPost["category"]) => {
    switch (category) {
      case "question":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#EDFEFF] dark:bg-[#2CC8FF]/15 text-[#0088C5] dark:text-[#2CC8FF] border border-[#DEFAFF] dark:border-[#2CC8FF]/25">
            <HelpCircle className="w-3 h-3" />
            <span>Question</span>
          </span>
        );
      case "idea":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFFAE9] dark:bg-[#EBAB23]/15 text-[#AA6B00] dark:text-[#FEC96B] border border-[#FFE2A9] dark:border-[#EBAB23]/30">
            <Lightbulb className="w-3 h-3" />
            <span>Proposal</span>
          </span>
        );
      case "showcase":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25">
            <Sparkles className="w-3 h-3" />
            <span>Showcase</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
            <MessageSquare className="w-3 h-3" />
            <span>Discussion</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-150">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-black/8 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 ds-eyebrow text-[#F46653]">
            <Globe className="w-3.5 h-3.5" />
            <span>Open Forum & Topic Communities</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] mt-1 leading-none">
            <span className="font-serif italic text-[#F46653] font-bold">
              Communities
            </span>
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2 max-w-2xl leading-relaxed">
            Join study discussions, ask questions about lessons, and share notes
            with peers learning Basic HTML or Essence of Calculus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveTab("squad")}
            className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Users className="w-3.5 h-3.5 text-[#F46653]" />
            <span>View Micro Squad</span>
          </button>

          <button
            onClick={() => setIsComposerOpen(true)}
            className="duo-button-primary px-5 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Discussion</span>
          </button>
        </div>
      </div>

      <div className="rounded-[32px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-6 sm:p-7 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="ds-eyebrow text-[#6A7282] dark:text-[#99A1AF]">
            Explore Communities ({communities.length})
          </h2>
          <span className="text-xs font-extrabold text-[#F46653]">
            You are a member of {joinedCommunities.length} communities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {communities.length === 0 ? (
            <div className="col-span-full p-6 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] text-center">
              No community rooms yet. Start a discussion below to ask questions about Basic HTML or Essence of Calculus.
            </div>
          ) : null}
          {communities.map((community) => {
            const isSelected = selectedCommunityId === community.id;

            return (
              <div
                key={community.id}
                onClick={() =>
                  setSelectedCommunityId(
                    isSelected ? "all" : community.id,
                  )
                }
                className={`p-5 rounded-[24px] border-2 transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15 shadow-xs"
                    : "border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] hover:border-[#F46653]/60"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white dark:bg-[#1A1A1A] text-[#4A5565] dark:text-[#D1D5DC] border border-black/8 dark:border-white/10">
                      {community.category}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (community.isJoined) {
                          leaveCommunity(community.id);
                        } else {
                          joinCommunity(community.id);
                        }
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer ${
                        community.isJoined
                          ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25"
                          : "bg-[#F46653] hover:bg-[#D73525] text-white shadow-xs"
                      }`}
                    >
                      {community.isJoined ? "Joined" : "Join"}
                    </button>
                  </div>

                  <h3 className="font-black text-sm text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug mt-2.5">
                    {community.name}
                  </h3>

                  <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1 line-clamp-2 leading-relaxed">
                    {community.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-black/8 dark:border-white/10 flex items-center justify-between text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF]">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{community.memberCount} members</span>
                  </span>
                  <span className="text-[10px]">
                    {community.tags[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setSelectedCommunityId("all")}
              className={`px-4 py-1.5 rounded-full font-extrabold transition-colors cursor-pointer border-2 ${
                selectedCommunityId === "all"
                  ? "bg-[#1A1A1A] dark:bg-[#F46653] border-[#1A1A1A] dark:border-[#F46653] text-white"
                  : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25"
              }`}
            >
              All Topics
            </button>

            <button
              onClick={() => setSelectedCommunityId("joined")}
              className={`px-4 py-1.5 rounded-full font-extrabold transition-colors cursor-pointer border-2 ${
                selectedCommunityId === "joined"
                  ? "bg-[#1A1A1A] dark:bg-[#F46653] border-[#1A1A1A] dark:border-[#F46653] text-white"
                  : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25"
              }`}
            >
              My Communities ({joinedCommunities.length})
            </button>

            <div className="h-4 w-px bg-black/10 dark:bg-white/15 mx-1 hidden sm:block" />

            {["all", "discussion", "question", "idea", "showcase"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30 font-extrabold"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#99A1AF] dark:hover:text-white"
                }`}
              >
                {cat === "all" ? "All types" : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#6A7282] dark:text-[#99A1AF] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search discussions & questions..."
              className="w-full pl-9 pr-4 py-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-xs font-medium text-[#1A1A1A] dark:text-[#FAFAF9] placeholder:text-[#99A1AF] focus:outline-none focus:border-[#F46653]"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft space-y-3">
            <MessageSquare className="w-8 h-8 text-[#F46653] mx-auto" />
            <h3 className="text-base font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
              No discussions found
            </h3>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] max-w-sm mx-auto">
              Be the first to post a question or architectural idea to this
              community.
            </p>
            <button
              onClick={() => setIsComposerOpen(true)}
              className="duo-button-primary px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Start Discussion</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const isExpanded = expandedPostId === post.id;
              const replies = post.replies || [];

              return (
                <div
                  key={post.id}
                  className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-6 shadow-soft transition-all space-y-4 hover:border-black/20 dark:hover:border-white/25"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-black/10 dark:ring-white/10"
                      />
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-extrabold text-xs text-[#1A1A1A] dark:text-[#FAFAF9]">
                            {post.authorName}
                          </span>
                          <span className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] font-medium">
                            {post.authorHandle}
                          </span>
                          {post.authorRole && (
                            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
                              {post.authorRole}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                          <span>{post.communityName || post.skillTitle}</span>
                          <span>•</span>
                          <span>{post.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      {getCategoryBadge(post.category)}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2 leading-relaxed whitespace-pre-line">
                      {post.content}
                    </p>
                  </div>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAFAF9] dark:bg-[#222222] text-[#4A5565] dark:text-[#D1D5DC] border border-black/10 dark:border-white/10"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t-2 border-black/8 dark:border-white/10 flex items-center justify-between text-xs text-[#6A7282] dark:text-[#99A1AF]">
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => toggleUpvotePost(post.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 font-extrabold text-xs transition-colors cursor-pointer ${
                          post.userUpvoted
                            ? "bg-[#FFF6F2] dark:bg-[#F46653]/15 border-[#F46653] text-[#D73525] dark:text-[#FFBAAB]"
                            : "border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] text-[#4A5565] dark:text-[#D1D5DC] hover:border-[#F46653]/60"
                        }`}
                      >
                        <ThumbsUp
                          className={`w-3.5 h-3.5 ${
                            post.userUpvoted ? "fill-[#F46653] text-[#F46653]" : ""
                          }`}
                        />
                        <span>{post.upvotes}</span>
                      </button>

                      <button
                        onClick={() =>
                          setExpandedPostId(isExpanded ? null : post.id)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] text-[#4A5565] dark:text-[#D1D5DC] hover:border-black/25 font-extrabold text-xs transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{replies.length} replies</span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleCopyLink(post.id)}
                      className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
                      title="Copy link to thread"
                    >
                      {copiedPostId === post.id ? (
                        <Check className="w-4 h-4 text-[#00B875]" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="pt-4 border-t-2 border-black/8 dark:border-white/10 space-y-4">
                      {replies.length > 0 && (
                        <div className="space-y-3">
                          {replies.map((reply) => (
                            <div
                              key={reply.id}
                              className="p-3.5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-1.5"
                            >
                              <div className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                  <img
                                    src={reply.authorAvatar}
                                    alt={reply.authorName}
                                    className="w-5 h-5 rounded-full object-cover"
                                  />
                                  <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                                    {reply.authorName}
                                  </span>
                                  <span className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                                    {reply.authorHandle}
                                  </span>
                                </div>
                                <span className="text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                                  {reply.createdAt}
                                </span>
                              </div>
                              <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed pl-7">
                                {reply.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-2">
                        <input
                          type="text"
                          value={replyInput[post.id] || ""}
                          onChange={(e) =>
                            setReplyInput((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendReply(post.id);
                          }}
                          placeholder="Write a technical answer or constructive comment..."
                          className="ds-input flex-1 px-4 py-2 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
                        />
                        <button
                          onClick={() => handleSendReply(post.id)}
                          className="duo-button-primary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Reply</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {isComposerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-[32px] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 shadow-soft-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
              <div>
                <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Start a Community Discussion
                </h3>
                <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  Share an idea, ask a question, or discuss architectural
                  trade-offs
                </p>
              </div>
              <button
                onClick={() => setIsComposerOpen(false)}
                className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Target Community
                  </label>
                  <select
                    value={newPostCommunityId}
                    onChange={(e) => setNewPostCommunityId(e.target.value)}
                    className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold"
                  >
                    {communities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Category
                  </label>
                  <select
                    value={newPostCategory}
                    onChange={(e) =>
                      setNewPostCategory(
                        e.target.value as "discussion" | "question" | "idea" | "showcase",
                      )
                    }
                    className="ds-input w-full px-3.5 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold"
                  >
                    <option value="discussion">Discussion</option>
                    <option value="question">Question</option>
                    <option value="idea">Proposal / Idea</option>
                    <option value="showcase">Showcase</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Discussion Title
                </label>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  placeholder="e.g. Dual-write outbox pattern vs listen/notify for CDC?"
                  className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Content & Context
                </label>
                <textarea
                  rows={4}
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Provide detailed architectural background, trade-offs considered, and specific questions..."
                  className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium resize-none leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Topic Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={newPostTags}
                  onChange={(e) => setNewPostTags(e.target.value)}
                  placeholder="e.g. PostgreSQL, CDC, Microservices"
                  className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t-2 border-black/8 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setIsComposerOpen(false)}
                  className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="duo-button-primary px-5 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Post to Community
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
