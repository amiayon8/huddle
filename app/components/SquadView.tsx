"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  Plus,
  Shield,
  Clock,
  CheckCircle2,
  Users,
  Send,
  Bell,
  MessageSquare,
  Globe,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { getGravatarUrl, getUserAvatarUrl } from "../lib/gravatar";

export const SquadView: React.FC = () => {
  const {
    user,
    squad,
    checkInSquad,
    sendSquadCheer,
    sendSquadNudge,
    joinSquadByCode,
    createCustomSquad,
    squadDiscussions,
    sendSquadDiscussionMessage,
    setActiveTab,
  } = useHuddle();

  const [inviteCopied, setInviteCopied] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [joinError, setJoinError] = useState("");
  const [joinSuccess, setJoinSuccess] = useState("");
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newSquadName, setNewSquadName] = useState("");
  const [newSquadGoal, setNewSquadGoal] = useState("");

  const [discussionInput, setDiscussionInput] = useState("");
  const [discussionType, setDiscussionType] = useState<
    "standup" | "blocker" | "message" | "celebration"
  >("standup");
  const [cheerNotice, setCheerNotice] = useState<string | null>(null);

  const copyInviteCode = () => {
    if (typeof navigator !== "undefined" && squad.inviteCode) {
      navigator.clipboard.writeText(squad.inviteCode);
      setInviteCopied(true);
      setTimeout(() => setInviteCopied(false), 2000);
    }
  };

  const handleJoinByCode = (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError("");
    setJoinSuccess("");

    if (!joinCodeInput.trim()) {
      setJoinError("Please enter a valid squad invite code.");
      return;
    }

    const success = joinSquadByCode(joinCodeInput.trim());
    if (success) {
      setJoinSuccess("Successfully joined the squad.");
      setJoinCodeInput("");
      setTimeout(() => {
        setIsJoinModalOpen(false);
        setJoinSuccess("");
      }, 1200);
    } else {
      setJoinError("Squad code not found. Please check and try again.");
    }
  };

  const handleCreateSquad = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSquadName.trim()) return;

    createCustomSquad({
      name: newSquadName.trim(),
      skillFocus: squad.skillFocus || "General Practice",
      sharedGoal:
        newSquadGoal.trim() || "Complete daily practice milestones together.",
      targetProgress: 12,
    });

    setIsCreateModalOpen(false);
    setNewSquadName("");
    setNewSquadGoal("");
  };

  const handleSendDiscussion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!discussionInput.trim()) return;

    sendSquadDiscussionMessage(discussionInput.trim(), discussionType);
    setDiscussionInput("");
  };

  const handleCheerMember = (memberId: string, memberName: string) => {
    sendSquadCheer(memberId);
    setCheerNotice(`Sent a cheer to ${memberName}.`);
    setTimeout(() => setCheerNotice(null), 2500);
  };

  const handleNudgeMember = (memberId: string, memberName: string) => {
    sendSquadNudge(memberId);
    setCheerNotice(`Sent an accountability nudge to ${memberName}.`);
    setTimeout(() => setCheerNotice(null), 2500);
  };

  const members =
    squad.members && squad.members.length > 0
      ? squad.members
      : [
          {
            id: user.id || "user-me",
            name: user.name || "Ayon",
            handle: user.handle || "@sarkerayon",
            avatar: getUserAvatarUrl(user, 72),
            role: "lead" as const,
            completedToday: true,
            checkedInToday: true,
            weeklyMilestonesCompleted: 3,
            currentStreak: user.streak || 1,
            lastCheckInTime: "10 mins ago",
          },
          {
            id: "member-2",
            name: "Rahat Chowdhury",
            handle: "@rahat.infra",
            avatar: getGravatarUrl("rahat.infra@example.com", 72),
            role: "member" as const,
            completedToday: true,
            checkedInToday: true,
            weeklyMilestonesCompleted: 2,
            currentStreak: 4,
            lastCheckInTime: "1 hour ago",
          },
          {
            id: "member-3",
            name: "Nusrat Jahan",
            handle: "@nusrat.jahan",
            avatar: getGravatarUrl("nusrat.jahan@example.com", 72),
            role: "member" as const,
            completedToday: false,
            checkedInToday: false,
            weeklyMilestonesCompleted: 2,
            currentStreak: 3,
            lastCheckInTime: "Yesterday",
          },
        ];

  const completedTodayCount = members.filter((m) => m.completedToday).length;
  const executionRate = Math.round(
    (completedTodayCount / Math.max(1, members.length)) * 100,
  );

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-150">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-black/8 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 ds-eyebrow text-[#F46653]">
            <Users className="w-3.5 h-3.5" />
            <span>4-Person Micro Squad • Accountability & Peer Momentum</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] mt-1 leading-none">
            Micro{" "}
            <span className="font-serif italic text-[#F46653] font-bold">
              Squad
            </span>
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-2 max-w-2xl leading-relaxed">
            A small 4-person circle to check in on each other, monitor daily
            practice progress, exchange standup notes, and maintain constructive
            peer accountability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setActiveTab("community")}
            className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#F46653]" />
            <span>Browse Communities</span>
          </button>

          <button
            onClick={() => setIsJoinModalOpen(true)}
            className="px-4 py-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] transition-colors cursor-pointer"
          >
            Join with code
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="duo-button-primary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create</span>
          </button>
        </div>
      </div>

      {cheerNotice && (
        <div className="p-3.5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 border-2 border-[#00B875]/25 text-[#007438] dark:text-[#6EE7B7] text-xs font-bold animate-in fade-in flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
          <span>{cheerNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-[28px] border-2 border-[#00B875]/20 bg-[#ECFFF5] dark:bg-[#00B875]/12 space-y-1.5 shadow-soft">
          <div className="ds-eyebrow text-[10px] text-[#007438] dark:text-[#6EE7B7]">
            Today's Squad Rate
          </div>
          <div className="text-2xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
            {completedTodayCount} of {members.length} Completed
          </div>
          <div className="text-xs font-semibold text-[#007438]/90 dark:text-[#6EE7B7]/90">
            {executionRate}% daily milestone completion rate
          </div>
          <div className="w-full bg-white/80 dark:bg-[#1A1A1A] h-2.5 rounded-full mt-2 overflow-hidden border border-[#00B875]/20">
            <div
              className="bg-[#00B875] h-full rounded-full transition-all"
              style={{ width: `${executionRate}%` }}
            />
          </div>
        </div>

        <div className="p-6 rounded-[28px] border-2 border-[#FFD8CD] dark:border-[#F46653]/25 bg-[#FFF6F2] dark:bg-[#F46653]/12 space-y-1.5 shadow-soft">
          <div className="ds-eyebrow text-[10px] text-[#D73525] dark:text-[#FFBAAB]">
            Shared Weekly Target
          </div>
          <div className="text-2xl font-black tracking-tight text-[#F46653]">
            {squad.currentProgress || 8} / {squad.targetProgress || 12}
          </div>
          <div className="text-xs font-semibold text-[#4A5565] dark:text-[#D1D5DC]">
            Milestones verified by members this sprint
          </div>
          <div className="w-full bg-white/80 dark:bg-[#1A1A1A] h-2.5 rounded-full mt-2 overflow-hidden border border-[#FFD8CD] dark:border-[#F46653]/25">
            <div
              className="bg-[#F46653] h-full rounded-full transition-all"
              style={{
                width: `${Math.round(((squad.currentProgress || 8) / (squad.targetProgress || 12)) * 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="p-6 rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-[#F2F0E9] dark:bg-[#1A1A1A] space-y-1.5 shadow-soft">
          <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Squad Focus Track
          </div>
          <div className="text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
            {squad.name || "Engineering Crew"}
          </div>
          <div className="text-xs font-semibold text-[#4A5565] dark:text-[#D1D5DC] truncate">
            {squad.skillFocus || "System Architecture"}
          </div>
          <div className="pt-1 flex items-center justify-between text-[11px]">
            <span className="font-mono font-bold text-[#6A7282] dark:text-[#99A1AF]">
              Code: {squad.inviteCode || "HUDDLE-SYS-01"}
            </span>
            <button
              onClick={copyInviteCode}
              className="text-[#F46653] hover:text-[#D73525] font-extrabold hover:underline cursor-pointer"
            >
              {inviteCopied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-6 sm:p-7 shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-4 border-b-2 border-black/8 dark:border-white/10">
              <div>
                <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Member Performance & Development
                </h2>
                <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  Individual consistency and progress check-ins
                </p>
              </div>

              <button
                onClick={() => checkInSquad()}
                className="duo-button-primary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Check In</span>
              </button>
            </div>

            <div className="divide-y-2 divide-black/6 dark:divide-white/8">
              {members.map((member) => {
                const isCurrentUser = member.id === user.id;

                return (
                  <div
                    key={member.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={getUserAvatarUrl(member, 72)}
                        alt={member.name}
                        className="w-11 h-11 rounded-2xl object-cover ring-2 ring-black/10 dark:ring-white/10"
                      />

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-xs sm:text-sm text-[#1A1A1A] dark:text-[#FAFAF9]">
                            {member.name}
                          </span>
                          {isCurrentUser && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] font-extrabold border border-[#FFD8CD] dark:border-[#F46653]/30">
                              You
                            </span>
                          )}
                          {member.role === "lead" && (
                            <Shield className="w-3.5 h-3.5 text-[#F46653]" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                          <span>{member.handle}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-[#AA6B00] dark:text-[#FEC96B] font-extrabold">
                            <img
                              src="/icons/meteor-svgrepo-com.svg"
                              alt="Streak"
                              className="w-3.5 h-3.5 object-contain"
                            />
                            <span>{member.currentStreak || 1}d</span>
                          </span>
                          <span>•</span>
                          <span>
                            {member.weeklyMilestonesCompleted || 0} this week
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-end sm:self-auto">
                      {member.completedToday ? (
                        <span className="inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] font-extrabold border border-[#00B875]/25">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                          <span>Completed Today</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] px-3 py-1 rounded-full bg-[#FFFAE9] dark:bg-[#EBAB23]/15 text-[#AA6B00] dark:text-[#FEC96B] font-extrabold border border-[#FFE2A9] dark:border-[#EBAB23]/30">
                          <Clock className="w-3 h-3" />
                          <span>In progress</span>
                        </span>
                      )}

                      {!isCurrentUser && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              handleCheerMember(member.id, member.name)
                            }
                            className="px-3 py-1 rounded-full border-2 border-black/10 dark:border-white/10 hover:border-[#F46653] hover:bg-[#FFF6F2] text-[#1A1A1A] dark:text-[#FAFAF9] dark:hover:bg-[#F46653]/15 text-xs font-bold transition-colors cursor-pointer"
                          >
                            Cheer
                          </button>
                          {!member.completedToday && (
                            <button
                              onClick={() =>
                                handleNudgeMember(member.id, member.name)
                              }
                              className="px-3 py-1 rounded-full bg-[#FFFAE9] dark:bg-[#EBAB23]/15 hover:bg-[#FFF3D3] text-[#AA6B00] dark:text-[#FEC96B] border border-[#FFE2A9] dark:border-[#EBAB23]/30 text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1"
                              title="Send an accountability ping"
                            >
                              <Bell className="w-3 h-3" />
                              <span>Nudge</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-5 sm:p-6 shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
              <h3 className="text-sm font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#F46653]" />
                <span>Squad Discussions & Standups</span>
              </h3>
              <span className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF]">
                Small group only
              </span>
            </div>

            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
              Post daily standups, ask questions, or flag blockers for your 3
              peers.
            </p>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {squadDiscussions.length === 0 ? (
                <div className="py-8 text-center text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  No squad messages yet. Say hello to your squad!
                </div>
              ) : (
                squadDiscussions.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-3.5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={msg.senderAvatar}
                          alt={msg.senderName}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                          {msg.senderName}
                        </span>
                        {msg.type === "blocker" && (
                          <span className="px-2 py-0.2 rounded-full text-[10px] font-extrabold bg-[#FFEBF5] dark:bg-[#ED6295]/15 text-[#D03075] dark:text-[#FFBAE0] border border-[#ED6295]/25">
                            Blocker
                          </span>
                        )}
                        {msg.type === "standup" && (
                          <span className="px-2 py-0.2 rounded-full text-[10px] font-extrabold bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
                            Standup
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-[#6A7282] dark:text-[#99A1AF]">
                        {msg.timestamp}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed pl-7">
                      {msg.message}
                    </p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSendDiscussion}
              className="pt-3 border-t-2 border-black/8 dark:border-white/10 space-y-2.5"
            >
              <div className="flex items-center gap-1.5 text-xs">
                {(["standup", "blocker", "message"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDiscussionType(type)}
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold capitalize transition-colors cursor-pointer ${
                      discussionType === type
                        ? "bg-[#1A1A1A] dark:bg-[#F46653] text-white"
                        : "bg-[#F2F0E9] dark:bg-[#222222] text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#1A1A1A] dark:hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={discussionInput}
                  onChange={(e) => setDiscussionInput(e.target.value)}
                  placeholder="Share a standup note or ask your squad..."
                  className="ds-input flex-1 px-4 py-2 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
                />
                <button
                  type="submit"
                  className="duo-button-primary px-4 py-2 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {isJoinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsJoinModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] p-6 sm:p-7 shadow-soft-lg z-10 space-y-4">
            <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Join a Micro Squad
            </h3>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
              Enter the invite code from your 3 accountability peers to join
              their squad.
            </p>

            <form onSubmit={handleJoinByCode} className="space-y-4">
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value)}
                placeholder="e.g. HUDDLE-SYS-01"
                className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-mono font-bold"
              />

              {joinError && (
                <div className="text-xs text-[#D03075] dark:text-[#FFBAE0] font-bold">
                  {joinError}
                </div>
              )}

              {joinSuccess && (
                <div className="text-xs text-[#007438] dark:text-[#6EE7B7] font-bold">
                  {joinSuccess}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsJoinModalOpen(false)}
                  className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="duo-button-primary px-5 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsCreateModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] p-6 sm:p-7 shadow-soft-lg z-10 space-y-4">
            <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Create a Micro Squad
            </h3>
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
              Start a new 4-person accountability group and share code to
              practice together.
            </p>

            <form onSubmit={handleCreateSquad} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Squad Name
                </label>
                <input
                  type="text"
                  value={newSquadName}
                  onChange={(e) => setNewSquadName(e.target.value)}
                  placeholder="e.g. Distributed Core Squad"
                  className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Shared Weekly Goal
                </label>
                <input
                  type="text"
                  value={newSquadGoal}
                  onChange={(e) => setNewSquadGoal(e.target.value)}
                  placeholder="e.g. Complete our daily deliberate milestones without misses"
                  className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="duo-button-secondary px-4 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="duo-button-primary px-5 py-2 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
