"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  CheckCircle2,
  Clock,
  ArrowRight,
  RotateCcw,
  Check,
  Video,
  Award,
  ChevronLeft,
  Flag,
  Trophy,
  Code2,
  Eye,
  BookOpen,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { SprintTask, PracticeSessionProgress } from "../types/huddle";
import { getCourseDayByTaskId, getCourseVideoUrl } from "../lib/courseCatalog";
import type { CourseQuizOptionKey } from "../types/huddle";
import { MathText } from "./MarkdownRenderer";

interface SprintTaskModalProps {
  task: SprintTask | null;
  isOpen: boolean;
  onClose: () => void;
}

type ModalStage = "videos" | "quiz" | "challenge";

const OPTION_KEYS: CourseQuizOptionKey[] = ["A", "B", "C", "D"];

export const SprintTaskModal: React.FC<SprintTaskModalProps> = ({
  task,
  isOpen,
  onClose,
}) => {
  const { activeCourseId, sprint, practiceProgressMap } = useHuddle();
  if (!isOpen || !task) return null;

  return (
    <SprintTaskModalContent
      key={task.id}
      task={task}
      fallbackCourseId={task.courseId || sprint?.courseId || activeCourseId}
      savedProgress={practiceProgressMap[task.id]}
      onClose={onClose}
    />
  );
};

interface SprintTaskModalContentProps {
  task: SprintTask;
  fallbackCourseId: string;
  savedProgress?: PracticeSessionProgress;
  onClose: () => void;
}

const SprintTaskModalContent: React.FC<SprintTaskModalContentProps> = ({
  task,
  fallbackCourseId,
  savedProgress,
  onClose,
}) => {
  const { completePracticeSession } = useHuddle();

  const { course, day } = useMemo(
    () => getCourseDayByTaskId(task.id, fallbackCourseId, task.dayNumber),
    [task.id, fallbackCourseId, task.dayNumber]
  );

  const challenge = day.challenge || null;

  const [stage, setStage] = useState<ModalStage>("videos");
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [videoCandidateIndex, setVideoCandidateIndex] = useState(0);
  const [videoLoadError, setVideoLoadError] = useState(false);
  const [watchedVideoIds, setWatchedVideoIds] = useState<number[]>(() =>
    task.completed || savedProgress?.videoCompleted
      ? day.videos.map((v) => v.videoId)
      : []
  );
  const [notes, setNotes] = useState<string>(
    () => savedProgress?.reflectionNotes || ""
  );
  const [workDraft, setWorkDraft] = useState<string>(
    () =>
      savedProgress?.userCode ||
      (course.id === "basic-html"
        ? `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>Day ${day.day}: ${day.title}</title>\n</head>\n<body>\n  <h1>${day.challenge?.title || day.title}</h1>\n  <p>Build your HTML solution here.</p>\n</body>\n</html>`
        : "")
  );
  const [showHtmlPreview, setShowHtmlPreview] = useState(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionKey, setSelectedOptionKey] =
    useState<CourseQuizOptionKey | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [answersByQuestion, setAnswersByQuestion] = useState<
    Record<string, CourseQuizOptionKey>
  >({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  const [sessionStartMs] = useState<number>(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questions = day.quiz || [];
  const currentQuestion = questions[currentQuestionIndex];
  const allVideosWatched =
    day.videos.length === 0 ||
    day.videos.every((v) => watchedVideoIds.includes(v.videoId));

  const correctCount = questions.reduce((count, q) => {
    return count + (answersByQuestion[q.questionId] === q.correctAnswer ? 1 : 0);
  }, 0);

  const toggleVideoWatched = (videoId: number) => {
    setWatchedVideoIds((prev) =>
      prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId]
    );
  };

  const handleMarkAllVideos = () => {
    if (allVideosWatched) {
      setWatchedVideoIds([]);
    } else {
      setWatchedVideoIds(day.videos.map((v) => v.videoId));
    }
  };

  const handleAnswerCheck = () => {
    if (!currentQuestion || !selectedOptionKey || hasAnswered) return;
    setAnswersByQuestion((prev) => ({
      ...prev,
      [currentQuestion.questionId]: selectedOptionKey,
    }));
    setHasAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((idx) => idx + 1);
      setSelectedOptionKey(null);
      setHasAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionKey(null);
    setHasAnswered(false);
    setAnswersByQuestion({});
    setQuizFinished(false);
  };

  const handleCompleteDay = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const elapsedSeconds = Math.max(
      1,
      Math.round((Date.now() - sessionStartMs) / 1000)
    );
    const numericAnswers: Record<string, number> = {};
    questions.forEach((q) => {
      const picked = answersByQuestion[q.questionId];
      if (picked) {
        numericAnswers[q.questionId] = OPTION_KEYS.indexOf(picked);
      }
    });
    const scorePct =
      questions.length > 0
        ? Math.round((correctCount / questions.length) * 100)
        : 100;

    completePracticeSession(
      task.id,
      elapsedSeconds,
      workDraft || notes || day.title,
      notes,
      scorePct,
      numericAnswers,
      workDraft,
      true
    );
    onClose();
  };

  const toggleChecklistItem = (key: string) => {
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const stages: Array<{ id: ModalStage; label: string }> = [
    { id: "videos", label: `1. Videos (${day.videos.length})` },
    { id: "quiz", label: `2. Quiz (${questions.length})` },
    ...(challenge
      ? [
          {
            id: "challenge" as const,
            label:
              challenge.type === "capstone"
                ? "3. Final Capstone"
                : `3. Challenge (${challenge.challengeId})`,
          },
        ]
      : []),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#1A1A1A] rounded-[32px] border-[3px] border-black/15 dark:border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b-2 border-black/8 dark:border-white/10 flex items-center justify-between bg-[#FAFAF9] dark:bg-[#222222] gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="px-3 py-1 rounded-full text-xs font-extrabold text-white uppercase tracking-wider shrink-0"
              style={{ backgroundColor: course.accentColor }}
            >
              Day {day.day} / {course.courseMetadata.totalDays}
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                {day.title}
              </h2>
              <p className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF] truncate">
                {course.courseMetadata.courseTitle} · {day.totalWatchTime}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-black/5 dark:hover:text-white dark:hover:bg-white/10 cursor-pointer shrink-0"
            aria-label="Close session"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stage Switcher Bar */}
        <div className="px-5 sm:px-6 py-3 bg-[#F2F0E9]/70 dark:bg-[#1E1E1E] border-b border-black/8 dark:border-white/10 flex flex-wrap items-center gap-2 shrink-0">
          {stages.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1A1A1A] text-white dark:bg-[#FAFAF9] dark:text-[#1A1A1A]"
                    : "bg-white dark:bg-[#2A2A2A] text-[#4A5565] dark:text-[#D1D5DC] border border-black/10 dark:border-white/10 hover:border-[#F46653]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Stage Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
          {/* STAGE 1: VIDEO PLAYLIST */}
          {stage === "videos" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="ds-eyebrow text-[10px] text-[#F46653] block">
                    Lesson Playlist · {day.totalWatchTime}
                  </span>
                  <h3 className="text-lg font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Day {day.day} Videos ({watchedVideoIds.length}/
                    {day.videos.length} watched)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleMarkAllVideos}
                  className="duo-button-secondary px-3.5 py-1.5 text-xs font-extrabold cursor-pointer"
                >
                  {allVideosWatched ? "Unmark All" : "Mark All Watched"}
                </button>
              </div>

              <div className="space-y-2.5">
                {day.videos.length > 0 && (() => {
                  const activeVideo =
                    day.videos[activeVideoIndex] || day.videos[0];
                  const primarySrc =
                    activeVideo.url ||
                    getCourseVideoUrl(course.id, activeVideo.videoId);
                  const isRemoteUrl = /^https?:\/\//i.test(primarySrc);
                  const candidates = isRemoteUrl
                    ? [primarySrc]
                    : [primarySrc, `/public${primarySrc}`];
                  const videoSrc = candidates[videoCandidateIndex] || primarySrc;
                  return (
                    <div className="rounded-2xl overflow-hidden border-2 border-black/15 dark:border-white/15 bg-black">
                      <video
                        key={videoSrc}
                        src={videoSrc}
                        controls
                        playsInline
                        preload="metadata"
                        onLoadedData={() => setVideoLoadError(false)}
                        onError={() => {
                          if (videoCandidateIndex + 1 < candidates.length) {
                            setVideoCandidateIndex((idx) => idx + 1);
                          } else {
                            setVideoLoadError(true);
                          }
                        }}
                        onEnded={() => {
                          if (!watchedVideoIds.includes(activeVideo.videoId)) {
                            toggleVideoWatched(activeVideo.videoId);
                          }
                        }}
                        className="w-full aspect-video bg-black"
                      />
                      <div className="px-4 py-2.5 bg-[#1A1A1A] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold truncate">
                          Now Playing: #{activeVideo.videoId} {activeVideo.title}
                        </span>
                        <span className="text-[#99A1AF]">{videoSrc}</span>
                      </div>
                      {videoLoadError && (
                        <div className="px-4 py-2.5 bg-[#FFFAE9] text-[#884B00] text-xs font-semibold border-t border-[#FFE2A9]">
                          {isRemoteUrl ? (
                            <>
                              Unable to load video from <code>{primarySrc}</code>. Please check your
                              connection or try again.
                            </>
                          ) : (
                            <>
                              Video file not found at <code>public{primarySrc}</code>. Copy your MP4 to{" "}
                              <code>public{primarySrc}</code> to play it here.
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {day.videos.map((v, vIdx) => {
                  const watched = watchedVideoIds.includes(v.videoId);
                  const isPlaying = vIdx === activeVideoIndex;
                  return (
                    <div
                      key={v.videoId}
                      className={`w-full p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                        isPlaying
                          ? "bg-[#FFF6F2] dark:bg-[#F46653]/12 border-[#F46653]"
                          : watched
                          ? "bg-[#ECFFF5] dark:bg-[#00B875]/12 border-[#00B875]"
                          : "bg-[#FAFAF9] dark:bg-[#222222] border-black/10 dark:border-white/10 hover:border-[#F46653]/60"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideoIndex(vIdx);
                          setVideoCandidateIndex(0);
                          setVideoLoadError(false);
                        }}
                        className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                            isPlaying
                              ? "bg-[#F46653] text-white"
                              : watched
                              ? "bg-[#00B875] text-white"
                              : "bg-white dark:bg-[#2D2D2D] text-[#F46653] border border-[#FFD8CD] dark:border-white/10"
                          }`}
                        >
                          #{v.videoId}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                            <Video className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
                            <span className="truncate">{v.title}</span>
                          </div>
                          <div className="text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF] mt-0.5 flex items-center gap-1.5">
                            <Clock className="w-3 h-3" />
                            <span>Duration: {v.duration}</span>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleVideoWatched(v.videoId)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 cursor-pointer flex items-center gap-1 ${
                          watched
                            ? "bg-[#00B875] text-white"
                            : "bg-white dark:bg-[#1A1A1A] text-[#6A7282] border border-black/10 dark:border-white/10 hover:border-[#00B875]"
                        }`}
                      >
                        {watched && <Check className="w-3 h-3 stroke-[3]" />}
                        <span>{watched ? "Watched" : "Mark Watched"}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#F46653]" />
                  <span>Study Notes (optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder={`Key takeaways from Day ${day.day}...`}
                  className="w-full p-3.5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/10 dark:border-white/10 text-sm text-[#1A1A1A] dark:text-[#FAFAF9] focus:outline-none focus:border-[#F46653]"
                />
              </div>
            </div>
          )}

          {/* STAGE 2: QUIZ */}
          {stage === "quiz" && (
            <div className="space-y-5">
              {!quizFinished && currentQuestion ? (
                <>
                  <div className="flex items-center justify-between">
                    <span className="ds-eyebrow text-[10px] text-[#F46653]">
                      Question {currentQuestionIndex + 1} of {questions.length} ·{" "}
                      {currentQuestion.questionId}
                    </span>
                    <span className="text-xs font-bold text-[#007438] dark:text-[#6EE7B7]">
                      Score: {correctCount}/{questions.length}
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] leading-relaxed">
                      <MathText text={currentQuestion.question} />
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {OPTION_KEYS.map((optKey) => {
                      const optText = currentQuestion.options[optKey];
                      const isPicked = selectedOptionKey === optKey;
                      const isRightOption =
                        optKey === currentQuestion.correctAnswer;

                      let btnStyle =
                        "bg-white dark:bg-[#222222] border-black/10 dark:border-white/10 hover:border-[#F46653]/60";
                      if (hasAnswered) {
                        if (isRightOption) {
                          btnStyle =
                            "bg-[#ECFFF5] dark:bg-[#00B875]/15 border-[#00B875] text-[#007438] dark:text-[#6EE7B7]";
                        } else if (isPicked && !isRightOption) {
                          btnStyle =
                            "bg-[#FFF1EE] dark:bg-[#F46653]/15 border-[#F46653] text-[#B20000] dark:text-[#FFBAAB]";
                        } else {
                          btnStyle =
                            "bg-white dark:bg-[#222222] border-black/8 dark:border-white/8 opacity-65";
                        }
                      } else if (isPicked) {
                        btnStyle =
                          "bg-[#FFF6F2] dark:bg-[#F46653]/15 border-[#F46653]";
                      }

                      return (
                        <button
                          key={optKey}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => setSelectedOptionKey(optKey)}
                          className={`w-full p-4 rounded-2xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                              hasAnswered && isRightOption
                                ? "bg-[#00B875] text-white"
                                : isPicked
                                ? "bg-[#F46653] text-white"
                                : "bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#1A1A1A] dark:text-[#FAFAF9]"
                            }`}
                          >
                            {optKey}
                          </span>
                          <span className="text-sm font-semibold leading-relaxed text-[#1A1A1A] dark:text-[#FAFAF9]">
                            <MathText text={optText} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div
                      className={`p-4 rounded-2xl border-2 text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
                        selectedOptionKey === currentQuestion.correctAnswer
                          ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 border-[#00B875] text-[#007438] dark:text-[#6EE7B7]"
                          : "bg-[#FFFAE9] dark:bg-[#EBAB23]/15 border-[#EBAB23] text-[#884B00] dark:text-[#FEC96B]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {selectedOptionKey === currentQuestion.correctAnswer
                          ? `Correct! Answer: ${currentQuestion.correctAnswer}`
                          : `Selected ${selectedOptionKey}. Correct answer: ${currentQuestion.correctAnswer}`}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStage("videos")}
                      className="duo-button-secondary px-4 py-2.5 text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to Videos</span>
                    </button>

                    {!hasAnswered ? (
                      <button
                        type="button"
                        disabled={!selectedOptionKey}
                        onClick={handleAnswerCheck}
                        className="duo-button-primary px-6 py-2.5 text-xs uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="duo-button-primary px-6 py-2.5 text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>
                          {currentQuestionIndex + 1 < questions.length
                            ? "Next Question"
                            : "Finish Quiz"}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-6 rounded-3xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/10 dark:border-white/10 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#00B875] flex items-center justify-center">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Quiz Score: {correctCount} / {questions.length}
                  </h3>
                  <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                    {challenge
                      ? `Continue to ${challenge.title} below, or retry the concept check.`
                      : `You can now complete Day ${day.day} and save your progress.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleRetryQuiz}
                      className="duo-button-secondary px-4 py-2.5 text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retry Quiz</span>
                    </button>
                    {challenge ? (
                      <button
                        type="button"
                        onClick={() => setStage("challenge")}
                        className="duo-button-primary px-6 py-2.5 text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Open Challenge</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCompleteDay}
                        disabled={isSubmitting}
                        className="duo-button-success px-6 py-2.5 text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Complete Day {day.day}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STAGE 3: CHECKPOINT OR FINAL CAPSTONE */}
          {stage === "challenge" && challenge && (
            <div className="space-y-5">
              <div className="p-5 rounded-3xl bg-[#FFFAE9] dark:bg-[#241E11] border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#884B00] dark:text-[#FEC96B]">
                  {challenge.type === "capstone" ? (
                    <Trophy className="w-4 h-4" />
                  ) : (
                    <Flag className="w-4 h-4" />
                  )}
                  <span>
                    {challenge.challengeId} ·{" "}
                    {challenge.type === "capstone"
                      ? "Final Boss Capstone"
                      : "Checkpoint Challenge"}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                  <MathText text={challenge.title} />
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                  <MathText text={challenge.description} />
                </p>
              </div>

              {challenge.type === "checkpoint" && (
                <div className="space-y-2.5">
                  <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                    Requirements ({challenge.requirements.length})
                  </div>
                  {challenge.requirements.map((req, idx) => {
                    const key = `req-${idx}`;
                    const checked = Boolean(checkedTasks[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleChecklistItem(key)}
                        className={`w-full p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer ${
                          checked
                            ? "bg-[#ECFFF5] dark:bg-[#00B875]/12 border-[#00B875]"
                            : "bg-[#FAFAF9] dark:bg-[#222222] border-black/10 dark:border-white/10"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                            checked
                              ? "bg-[#00B875] border-[#00B875] text-white"
                              : "border-black/25 dark:border-white/25"
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-[#1A1A1A] dark:text-[#FAFAF9] leading-relaxed">
                          <MathText text={req} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {challenge.type === "capstone" && (
                <div className="space-y-4">
                  {challenge.sections.map((sec, sIdx) => (
                    <div
                      key={sec.sectionName}
                      className="p-4 rounded-2xl border-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                          <MathText text={sec.sectionName} />
                        </h4>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#6A7282] dark:text-[#99A1AF]">
                          Videos: {sec.videosCovered.map((v) => `#${v}`).join(", ")}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {sec.tasks.map((taskText, tIdx) => {
                          const key = `sec-${sIdx}-${tIdx}`;
                          const checked = Boolean(checkedTasks[key]);
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => toggleChecklistItem(key)}
                              className={`w-full p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                                checked
                                  ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 border-[#00B875]"
                                  : "bg-white dark:bg-[#1A1A1A] border-black/8 dark:border-white/10"
                              }`}
                            >
                              <div
                                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                                  checked
                                    ? "bg-[#00B875] border-[#00B875] text-white"
                                    : "border-black/25 dark:border-white/25"
                                }`}
                              >
                                {checked && (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                )}
                              </div>
                              <span className="text-xs font-medium text-[#1A1A1A] dark:text-[#FAFAF9] leading-relaxed">
                                <MathText text={taskText} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Solution Scratchpad + Live HTML Preview when in Basic HTML */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#F46653]" />
                    <span>
                      {course.id === "basic-html"
                        ? "HTML Solution Workspace"
                        : "Derivation & Intuition Notes"}
                    </span>
                  </label>
                  {course.id === "basic-html" && (
                    <button
                      type="button"
                      onClick={() => setShowHtmlPreview((v) => !v)}
                      className="text-xs font-extrabold text-[#F46653] flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {showHtmlPreview ? "Hide HTML Preview" : "Live HTML Preview"}
                      </span>
                    </button>
                  )}
                </div>

                <textarea
                  value={workDraft}
                  onChange={(e) => setWorkDraft(e.target.value)}
                  rows={6}
                  placeholder={
                    course.id === "basic-html"
                      ? "Write your HTML markup here..."
                      : "Write your step-by-step geometric reasoning..."
                  }
                  className="w-full p-3.5 rounded-2xl bg-[#111111] text-[#FAFAF9] text-xs border-2 border-black/15 focus:outline-none focus:border-[#F46653]"
                />

                {course.id === "basic-html" && showHtmlPreview && (
                  <div className="rounded-2xl border-2 border-black/15 dark:border-white/15 overflow-hidden bg-white">
                    <div className="px-3 py-1.5 bg-[#F2F0E9] text-[10px] font-bold text-[#6A7282]">
                      Sandboxed HTML Preview
                    </div>
                    <iframe
                      title="HTML Challenge Live Preview"
                      srcDoc={workDraft}
                      sandbox=""
                      className="w-full h-56 bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="p-4 sm:p-5 border-t-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-bold text-[#6A7282] dark:text-[#99A1AF]">
            {stage === "videos" && `${watchedVideoIds.length}/${day.videos.length} videos checked`}
            {stage === "quiz" && `${correctCount}/${questions.length} answers verified`}
            {stage === "challenge" && challenge && `Challenge ${challenge.challengeId}`}
          </div>

          <div className="flex items-center gap-2.5">
            {stage === "videos" && (
              <button
                type="button"
                onClick={() => setStage("quiz")}
                className="duo-button-primary px-5 py-2.5 text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue to Quiz</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {stage === "quiz" && challenge && (
              <button
                type="button"
                onClick={() => setStage("challenge")}
                className="duo-button-secondary px-4 py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Skip to Challenge
              </button>
            )}
            <button
              type="button"
              onClick={handleCompleteDay}
              disabled={isSubmitting}
              className="duo-button-success px-5 py-2.5 text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {task.completed ? "Update & Keep Complete" : `Complete Day ${day.day}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
