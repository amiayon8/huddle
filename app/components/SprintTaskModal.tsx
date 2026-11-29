"use client";

import React, { useState, useEffect, useMemo } from "react";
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
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { SprintTask, PracticeKnowledgeQuestion } from "../types/huddle";
import {
  getVideoLessonForTask,
  getKnowledgeCheckForTask,
} from "../lib/practiceCourseContent";

interface SprintTaskModalProps {
  task: SprintTask | null;
  isOpen: boolean;
  onClose: () => void;
}

export const SprintTaskModal: React.FC<SprintTaskModalProps> = ({
  task,
  isOpen,
  onClose,
}) => {
  const { completeSprintTask, sprint, user } = useHuddle();
  const [stage, setStage] = useState<"video" | "test">("video");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [testFinished, setTestFinished] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStage("video");
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setHasAnswered(false);
      setCorrectAnswersCount(0);
      setTestFinished(false);
      setIsSubmitting(false);
    }
  }, [isOpen, task?.id]);

  const skillTitle =
    sprint?.skillTitle || user?.surveyData?.skill || "System Architecture";

  const videoLesson = useMemo(() => {
    if (!task) return null;
    return getVideoLessonForTask(skillTitle, task.dayNumber);
  }, [skillTitle, task]);

  const questions: PracticeKnowledgeQuestion[] = useMemo(() => {
    if (!task) return [];
    const retrieved = getKnowledgeCheckForTask(skillTitle, task.dayNumber);
    if (retrieved && retrieved.length > 0) {
      return retrieved;
    }
    return [
      {
        id: "q-fallback-1",
        question: `What is the key takeaway from the ${task.title} lesson?`,
        options: [
          "Apply isolated components with bounded consistency and clear boundaries.",
          "Couple all layers directly together without interface contracts.",
          "Disable automated regression suites in production pipelines.",
          "Bypass storage caching layers entirely under heavy concurrent load.",
        ],
        correctIndex: 0,
        explanation:
          "Production systems maintain strict separation of concerns, robust isolation, and deterministic contracts between layers.",
      },
    ];
  }, [skillTitle, task]);

  if (!isOpen || !task || !videoLesson) return null;

  const currentQuestion = questions[currentQuestionIndex] || questions[0];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleSelectOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);
    if (index === currentQuestion.correctIndex) {
      setCorrectAnswersCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setTestFinished(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    }
  };

  const handleRetakeTest = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setCorrectAnswersCount(0);
    setTestFinished(false);
  };

  const handleCompleteExercise = () => {
    setIsSubmitting(true);
    if (typeof window !== "undefined") {
      import("canvas-confetti").then((module) => {
        const confettiFn = module.default;
        confettiFn({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      });
    }

    completeSprintTask(
      task.id,
      undefined,
      "Completed video lesson and verified knowledge check.",
      "Video watched and test passed.",
    );

    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[32px] shadow-soft-lg overflow-hidden z-10 animate-in zoom-in-95 duration-150 flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b-2 border-black/8 dark:border-white/10 flex items-center justify-between shrink-0 bg-[#FAFAF9] dark:bg-[#222222]">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="px-3 py-1 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] font-extrabold text-xs border border-[#C5E3E3] dark:border-[#2BA29D]/30">
              Lesson {task.dayNumber}
            </span>
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#F2F0E9] dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 text-[11px] font-extrabold">
              <button
                onClick={() => setStage("video")}
                className={`px-3.5 py-1 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
                  stage === "video"
                    ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#99A1AF] dark:hover:text-white"
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>1. Video</span>
              </button>
              <button
                onClick={() => setStage("test")}
                className={`px-3.5 py-1 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
                  stage === "test"
                    ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                    : "text-[#6A7282] hover:text-[#1A1A1A] dark:text-[#99A1AF] dark:hover:text-white"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>2. Test</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#6A7282] dark:text-[#99A1AF]">
              <Clock className="w-3.5 h-3.5" />
              <span>{videoLesson.durationMinutes} min</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-[#1A1A1A] dark:text-[#FAFAF9] flex-1">
          {stage === "video" ? (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] tracking-tight leading-snug">
                  {videoLesson.title}
                </h2>
                <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  Watch the masterclass breakdown before testing your
                  understanding.
                </p>
              </div>

              <div className="relative aspect-video w-full rounded-[24px] overflow-hidden bg-black border-2 border-black/15 dark:border-white/15 shadow-soft">
                {videoLesson.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${videoLesson.youtubeId}?rel=0&modestbranding=1`}
                    title={videoLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#1A1A1A] text-[#D1D5DC]">
                    <Video className="w-12 h-12 text-[#2BA29D] mb-3" />
                    <p className="font-black text-sm text-white">{videoLesson.title}</p>
                    <p className="text-xs text-[#99A1AF] mt-1">
                      {videoLesson.durationMinutes} minutes instruction
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={videoLesson.instructorAvatar}
                    alt={videoLesson.instructorName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-black/10 dark:border-white/10"
                  />
                  <div>
                    <h4 className="text-xs font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                      {videoLesson.instructorName}
                    </h4>
                    <p className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                      {videoLesson.instructorTitle}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="ds-eyebrow text-[10px] text-[#6A7282] block">
                    Duration
                  </span>
                  <span className="text-xs font-extrabold text-[#2BA29D]">
                    {videoLesson.durationMinutes} minutes
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {!testFinished ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="ds-eyebrow text-[#2BA29D]">
                        Knowledge Test
                      </span>
                      <h3 className="text-xs font-bold text-[#6A7282] dark:text-[#99A1AF]">
                        Question {currentQuestionIndex + 1} of{" "}
                        {questions.length}
                      </h3>
                    </div>
                    <div className="w-28 sm:w-36 h-2.5 bg-[#F2F0E9] dark:bg-[#222222] rounded-full overflow-hidden border border-black/8 dark:border-white/10">
                      <div
                        className="h-full bg-[#2BA29D] transition-all duration-300 rounded-full"
                        style={{
                          width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="p-5 rounded-3xl bg-[#F2F0E9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10">
                    <p className="text-sm sm:text-base font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] leading-relaxed">
                      {currentQuestion.question}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;

                      let optionCardClass =
                        "border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] hover:border-[#2BA29D] text-[#1A1A1A] dark:text-[#FAFAF9]";
                      let badgeClass =
                        "bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#4A5565] dark:text-[#D1D5DC]";

                      if (hasAnswered) {
                        if (isCorrect) {
                          optionCardClass =
                            "border-[#00B875] bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7]";
                          badgeClass = "bg-[#00B875] text-white";
                        } else if (isSelected && !isCorrect) {
                          optionCardClass =
                            "border-[#ED6295] bg-[#FFEBF5] dark:bg-[#ED6295]/15 text-[#AB0056] dark:text-[#FFBAE0]";
                          badgeClass = "bg-[#ED6295] text-white";
                        } else {
                          optionCardClass =
                            "border-black/8 dark:border-white/8 opacity-50";
                        }
                      }

                      return (
                        <div
                          key={idx}
                          onClick={() => handleSelectOption(idx)}
                          className={`p-4 rounded-[20px] border-2 transition-all cursor-pointer flex items-center gap-3.5 ${optionCardClass}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shrink-0 transition-colors ${badgeClass}`}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold leading-snug flex-1">
                            {option}
                          </span>
                          {hasAnswered && isCorrect && (
                            <Check className="w-4 h-4 text-[#00B875] shrink-0 stroke-[3]" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div className="p-4 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 space-y-1 animate-in fade-in duration-150">
                      <span className="ds-eyebrow text-[#AA6B00] dark:text-[#FEC96B] block">
                        Explanation
                      </span>
                      <p className="text-xs font-medium text-[#441600] dark:text-[#FAFAF9] leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#00B875] border-2 border-[#00B875]/25 flex items-center justify-center shadow-inner">
                    <Award className="w-8 h-8" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-2xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                      Test{" "}
                      <span className="font-serif italic text-[#00B875] font-bold">
                        Completed
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#6A7282] dark:text-[#99A1AF]">
                      You answered {correctAnswersCount} out of{" "}
                      {questions.length} questions correctly.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] text-xs font-extrabold border border-[#C5E3E3] dark:border-[#2BA29D]/30">
                    <span>Mastery Verified</span>
                    <span>+20 XP</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-4 px-6 border-t-2 border-black/8 dark:border-white/10 flex items-center justify-between gap-3 bg-[#FAFAF9] dark:bg-[#222222] shrink-0">
          {stage === "video" ? (
            <>
              <button
                onClick={onClose}
                className="duo-button-secondary px-5 py-2.5 text-xs cursor-pointer"
              >
                Close
              </button>

              <button
                onClick={() => setStage("test")}
                className="duo-button-primary px-6 py-2.5 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <span>Continue to Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setStage("video")}
                className="px-4 py-2 rounded-full text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Review Video</span>
              </button>

              {!testFinished ? (
                <button
                  onClick={handleNextQuestion}
                  disabled={!hasAnswered}
                  className={`px-6 py-2.5 font-extrabold text-xs flex items-center gap-2 transition-all cursor-pointer rounded-full ${
                    hasAnswered
                      ? "duo-button-primary"
                      : "bg-[#E5E7EB] dark:bg-[#2D2D2D] text-[#99A1AF] cursor-not-allowed"
                  }`}
                >
                  <span>
                    {isLastQuestion ? "View Test Results" : "Next Question"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRetakeTest}
                    className="duo-button-secondary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Test</span>
                  </button>

                  <button
                    onClick={handleCompleteExercise}
                    disabled={isSubmitting}
                    className="duo-button-success px-6 py-2.5 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? "Completing..."
                        : "Complete Exercise (+20 XP)"}
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
