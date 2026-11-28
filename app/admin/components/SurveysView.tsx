"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  User,
  Code2,
  Copy,
  Check,
  X,
  Briefcase,
  GraduationCap,
  Heart,
  Zap,
} from "lucide-react";
import { UserProfile } from "@/app/types/huddle";
import { getUserAvatarUrl } from "@/app/lib/gravatar";

interface SurveysViewProps {
  usersList: UserProfile[];
  privacySafeMode: boolean;
  isRevealed: (id: string) => boolean;
  toggleRevealItem: (id: string) => void;
  maskEmail: (email: string, id?: string) => string;
  maskId: (id: string, customItemId?: string) => string;
  truncateId: (id: string) => string;
}

export const SurveysView: React.FC<SurveysViewProps> = ({
  usersList,
  privacySafeMode,
  isRevealed,
  toggleRevealItem,
  maskEmail,
  maskId,
  truncateId,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "completed" | "pending"
  >("all");
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  const completedUsers = useMemo(
    () => usersList.filter((u) => u.surveyData && u.onboardingCompleted),
    [usersList],
  );
  const pendingUsers = useMemo(
    () => usersList.filter((u) => !u.surveyData || !u.onboardingCompleted),
    [usersList],
  );

  const uniqueProfessions = useMemo(() => {
    const set = new Set<string>();
    usersList.forEach((u) => {
      const prof =
        u.surveyData?.targetProfession || u.surveyData?.professionOther;
      if (prof) set.add(prof);
    });
    return Array.from(set);
  }, [usersList]);

  const uniqueStages = useMemo(() => {
    const set = new Set<string>();
    usersList.forEach((u) => {
      if (u.surveyData?.learningStage) set.add(u.surveyData.learningStage);
    });
    return Array.from(set);
  }, [usersList]);

  const filteredUsers = useMemo(() => {
    return usersList.filter((u) => {
      const survey = u.surveyData;
      const isCompleted = Boolean(survey && u.onboardingCompleted);

      if (statusFilter === "completed" && !isCompleted) return false;
      if (statusFilter === "pending" && isCompleted) return false;

      if (stageFilter !== "all") {
        if (survey?.learningStage !== stageFilter) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameMatch = u.name?.toLowerCase().includes(q);
        const emailMatch = u.email?.toLowerCase().includes(q);
        const handleMatch = u.handle?.toLowerCase().includes(q);
        const profMatch =
          survey?.targetProfession?.toLowerCase().includes(q) ||
          survey?.professionOther?.toLowerCase().includes(q);
        const skillsMatch = survey?.startingSkills?.some((s) =>
          s.toLowerCase().includes(q),
        );
        const hobbiesMatch = survey?.hobbies?.some((h) =>
          h.toLowerCase().includes(q),
        );
        const subjectsMatch = survey?.subjects?.some((sub) =>
          sub.toLowerCase().includes(q),
        );
        return (
          nameMatch ||
          emailMatch ||
          handleMatch ||
          profMatch ||
          skillsMatch ||
          hobbiesMatch ||
          subjectsMatch
        );
      }

      return true;
    });
  }, [usersList, statusFilter, stageFilter, searchQuery]);

  const handleCopyJson = (data: any) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-5 rounded-[24px] bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 shadow-soft space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="ds-eyebrow text-[10px] text-[#D73525] dark:text-[#FFBAAB]">
              Total Profiles
            </span>
            <div className="w-7 h-7 rounded-xl bg-white dark:bg-[#1A1A1A] flex items-center justify-center text-[#F46653]">
              <User className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] tabular-nums">
            {usersList.length}
          </div>
          <div className="text-[10px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
            Registered in Supabase
          </div>
        </div>

        <div className="p-5 rounded-[24px] bg-[#ECFFF5] dark:bg-[#00B875]/12 border-2 border-[#00B875]/20 shadow-soft space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="ds-eyebrow text-[10px] text-[#007438] dark:text-[#6EE7B7]">
              Completed Surveys
            </span>
            <div className="w-7 h-7 rounded-xl bg-white dark:bg-[#1A1A1A] flex items-center justify-center text-[#00B875]">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#007438] dark:text-[#6EE7B7] tabular-nums">
            {completedUsers.length}
          </div>
          <div className="text-[10px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
            {Math.round(
              (completedUsers.length / Math.max(1, usersList.length)) * 100,
            )}
            % Intake Completion
          </div>
        </div>

        <div className="p-5 rounded-[24px] bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 shadow-soft space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="ds-eyebrow text-[10px] text-[#AA6B00] dark:text-[#FEC96B]">
              Pending Surveys
            </span>
            <div className="w-7 h-7 rounded-xl bg-white dark:bg-[#1A1A1A] flex items-center justify-center text-[#EBAB23]">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#672C00] dark:text-[#FEC96B] tabular-nums">
            {pendingUsers.length}
          </div>
          <div className="text-[10px] font-medium text-[#6A7282] dark:text-[#99A1AF]">In preview mode</div>
        </div>

        <div className="p-5 rounded-[24px] bg-[#EDFEFF] dark:bg-[#2CC8FF]/12 border-2 border-[#DEFAFF] dark:border-[#2CC8FF]/25 shadow-soft space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="ds-eyebrow text-[10px] text-[#0088C5] dark:text-[#2CC8FF]">
              Target Professions
            </span>
            <div className="w-7 h-7 rounded-xl bg-white dark:bg-[#1A1A1A] flex items-center justify-center text-[#0088C5] dark:text-[#2CC8FF]">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] tabular-nums">
            {uniqueProfessions.length}
          </div>
          <div className="text-[10px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
            Unique career ambitions
          </div>
        </div>
      </div>

      <div className="p-4 rounded-[24px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 space-y-3 shadow-soft">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6A7282] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by user, profession, skills, hobbies, subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ds-input w-full pl-10 pr-4 py-2 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center bg-[#F2F0E9] dark:bg-[#222222] p-1 rounded-full text-xs">
              <button
                onClick={() => setStatusFilter("all")}
                className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  statusFilter === "all"
                    ? "bg-[#1A1A1A] dark:bg-[#F46653] text-white shadow-xs"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#D1D5DC] dark:hover:text-white"
                }`}
              >
                All ({usersList.length})
              </button>
              <button
                onClick={() => setStatusFilter("completed")}
                className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  statusFilter === "completed"
                    ? "bg-[#00B875] text-white shadow-xs"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#D1D5DC] dark:hover:text-white"
                }`}
              >
                Completed ({completedUsers.length})
              </button>
              <button
                onClick={() => setStatusFilter("pending")}
                className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  statusFilter === "pending"
                    ? "bg-[#EBAB23] text-white shadow-xs"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#D1D5DC] dark:hover:text-white"
                }`}
              >
                Pending ({pendingUsers.length})
              </button>
            </div>

            {uniqueStages.length > 0 && (
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className="ds-input px-3 py-1.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold cursor-pointer"
              >
                <option value="all">All Learning Stages</option>
                {uniqueStages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAF9] dark:bg-[#222222] text-[#6A7282] dark:text-[#99A1AF] uppercase tracking-wider text-[10px] font-extrabold border-b-2 border-black/8 dark:border-white/10">
              <tr>
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">Target Profession</th>
                <th className="py-3.5 px-4">Learning Stage</th>
                <th className="py-3.5 px-4">Starting Skills</th>
                <th className="py-3.5 px-4">Interests & Hobbies</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8">
              {filteredUsers.map((u) => {
                const s = u.surveyData;
                const hasCompleted = Boolean(s && u.onboardingCompleted);
                const prof =
                  s?.targetProfession || s?.professionOther || "Not Specified";

                return (
                  <tr
                    key={u.id}
                    className="hover:bg-[#FFF6F2]/50 dark:hover:bg-[#222222]/50 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={getUserAvatarUrl(u, 64)}
                          alt={u.name}
                          className="w-8 h-8 rounded-full object-cover shrink-0 border border-black/10 dark:border-white/10"
                        />
                        <div className="min-w-0">
                          <div className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] truncate flex items-center gap-1.5">
                            <span>{u.name}</span>
                            {u.role === "admin" && (
                              <span className="text-[9px] font-extrabold uppercase px-2 py-0.2 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB]">
                                Admin
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] font-mono truncate">
                            {maskEmail(u.email, u.id)}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      {hasCompleted ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30 font-extrabold text-[11px]">
                          <Briefcase className="w-3 h-3 text-[#F46653]" />
                          <span>{prof}</span>
                        </span>
                      ) : (
                        <span className="text-[#99A1AF] italic text-[11px]">
                          Survey pending
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {s?.learningStage ? (
                        <div className="space-y-0.5">
                          <div className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9] text-xs">
                            {s.learningStage}
                          </div>
                          {s.age && (
                            <div className="text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                              Age: {s.age} yrs
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#99A1AF] italic text-[11px]">
                          -
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {s?.startingSkills && s.startingSkills.length > 0 ? (
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {s.startingSkills.slice(0, 2).map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-full bg-[#FAFAF9] dark:bg-[#222222] border border-black/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9] text-[10px] font-bold"
                            >
                              {skill}
                            </span>
                          ))}
                          {s.startingSkills.length > 2 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#6A7282] dark:text-[#99A1AF] text-[10px]">
                              +{s.startingSkills.length - 2}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#99A1AF] italic text-[11px]">
                          -
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {s?.hobbies && s.hobbies.length > 0 ? (
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {s.hobbies.slice(0, 2).map((hobby, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-full bg-[#FFFAE9] dark:bg-[#EBAB23]/15 text-[#AA6B00] dark:text-[#FEC96B] text-[10px] font-bold border border-[#FFE2A9] dark:border-[#EBAB23]/30"
                            >
                              {hobby}
                            </span>
                          ))}
                          {s.hobbies.length > 2 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#6A7282] dark:text-[#99A1AF] text-[10px]">
                              +{s.hobbies.length - 2}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#99A1AF] italic text-[11px]">
                          -
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {hasCompleted ? (
                        <span className="inline-flex items-center gap-1 text-[#007438] dark:text-[#6EE7B7] font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00B875]" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#AA6B00] dark:text-[#FEC96B] font-bold text-[11px]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Preview Only</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedUser(u)}
                        className="px-3.5 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 hover:border-[#F46653] hover:bg-[#FFF6F2] text-[#D73525] dark:text-[#FFBAAB] dark:hover:bg-[#F46653]/15 font-extrabold text-xs transition-colors cursor-pointer"
                      >
                        Inspect Answers
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#6A7282] dark:text-[#99A1AF] font-medium">
                    No survey responses match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[32px] shadow-soft-lg p-6 sm:p-7 overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
              <div className="flex items-center gap-3">
                <img
                  src={getUserAvatarUrl(selectedUser, 80)}
                  alt={selectedUser.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#F46653]/30"
                />
                <div>
                  <h3 className="text-base font-black text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                    <span>{selectedUser.name}</span>
                    <span className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                      ({selectedUser.handle})
                    </span>
                  </h3>
                  <div className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] font-mono">
                    User ID: {selectedUser.id}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedUser.surveyData ? (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 space-y-3">
                  <div className="flex items-center gap-2 text-[#D73525] dark:text-[#FFBAAB] font-extrabold">
                    <Briefcase className="w-4 h-4 text-[#F46653]" />
                    <span>Target Profession & Career Aspiration</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="ds-eyebrow text-[9.5px] text-[#6A7282] dark:text-[#99A1AF]">
                        Target Profession
                      </div>
                      <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5">
                        {selectedUser.surveyData.targetProfession ||
                          selectedUser.surveyData.professionOther ||
                          "Not specified"}
                      </div>
                    </div>
                    <div>
                      <div className="ds-eyebrow text-[9.5px] text-[#6A7282] dark:text-[#99A1AF]">
                        Learning Stage
                      </div>
                      <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5">
                        {selectedUser.surveyData.learningStage ||
                          "Not specified"}
                      </div>
                    </div>
                    {selectedUser.surveyData.age && (
                      <div>
                        <div className="ds-eyebrow text-[9.5px] text-[#6A7282] dark:text-[#99A1AF]">
                          Age
                        </div>
                        <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] mt-0.5">
                          {selectedUser.surveyData.age} years old
                        </div>
                      </div>
                    )}
                    {selectedUser.surveyData.completedAt && (
                      <div>
                        <div className="ds-eyebrow text-[9.5px] text-[#6A7282] dark:text-[#99A1AF]">
                          Submitted Timestamp
                        </div>
                        <div className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5 font-mono">
                          {new Date(
                            selectedUser.surveyData.completedAt,
                          ).toLocaleString()}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
                    <Zap className="w-4 h-4 text-[#EBAB23]" />
                    <span>Selected Starting Skills & Foundations</span>
                  </div>
                  {selectedUser.surveyData.startingSkills &&
                  selectedUser.surveyData.startingSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedUser.surveyData.startingSkills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30 text-xs font-bold"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#99A1AF] italic">
                      No specific starting skills selected.
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
                    <GraduationCap className="w-4 h-4 text-[#0088C5] dark:text-[#2CC8FF]" />
                    <span>Academic & Technical Subjects</span>
                  </div>
                  {selectedUser.surveyData.subjects &&
                  selectedUser.surveyData.subjects.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedUser.surveyData.subjects.map((sub, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#EDFEFF] dark:bg-[#2CC8FF]/15 text-[#0088C5] dark:text-[#2CC8FF] border border-[#DEFAFF] dark:border-[#2CC8FF]/30 text-xs font-bold"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#99A1AF] italic">
                      No subjects selected.
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-[#FAFAF9] font-extrabold">
                    <Heart className="w-4 h-4 text-[#ED6295]" />
                    <span>Hobbies & Creative Passions</span>
                  </div>
                  {selectedUser.surveyData.hobbies &&
                  selectedUser.surveyData.hobbies.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedUser.surveyData.hobbies.map((hb, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#FFEBF5] dark:bg-[#ED6295]/15 text-[#D03075] dark:text-[#FFBAE0] border border-[#ED6295]/25 text-xs font-bold"
                        >
                          {hb}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[#99A1AF] italic">No hobbies selected.</p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#1A1A1A] text-[#FAFAF9] border border-black/15 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#99A1AF] flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-[#F46653]" />
                      <span>Raw Database Payload (`profiles.survey_data`)</span>
                    </span>
                    <button
                      onClick={() => handleCopyJson(selectedUser.surveyData)}
                      className="px-2.5 py-1 rounded-full bg-[#2D2D2D] hover:bg-[#3A3A3A] text-[10px] font-mono text-[#FAFAF9] flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedJson ? (
                        <>
                          <Check className="w-3 h-3 text-[#00B875]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy JSON</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 rounded-xl bg-black/50 font-mono text-[10.5px] text-[#2CC8FF] overflow-x-auto max-h-48 leading-relaxed">
                    {JSON.stringify(selectedUser.surveyData, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center space-y-2">
                <Clock className="w-8 h-8 text-[#EBAB23] mx-auto" />
                <h4 className="font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Survey Not Completed Yet
                </h4>
                <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] max-w-sm mx-auto">
                  This user has logged in but has not completed the 5-step
                  intake survey. Their account is currently operating in preview
                  mode.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
