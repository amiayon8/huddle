"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Loader2,
  Calendar,
  AlertCircle,
  X,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { UserSurveyData } from "../types/huddle";
import { fetchQuestionnaireConfig } from "../lib/supabase";

interface DynamicQuestionData {
  question: string;
  subtitle: string;
  mascotEmotion:
    | "idle"
    | "encouragement"
    | "thinking"
    | "deep_thinking"
    | "planning"
    | "success"
    | "error";
  mascotNote: string;
  isMultiple: boolean;
  options: Array<{
    id: string;
    title: string;
    desc: string;
    badge?: string;
  }>;
}

interface QuestionnaireAnswersCachePayload {
  subjects?: string[];
  subjectsOther?: string;
  hobbies?: string[];
  hobbiesOther?: string;
  age?: string;
  ageOther?: string;
  profession?: string;
  professionOther?: string;
  skills?: string[];
  skillsOther?: string;
}

function getQuestionnaireCacheKey(
  stepNumber: number,
  answers: QuestionnaireAnswersCachePayload,
): string | null {
  if (stepNumber === 2) {
    const payload = {
      step: 2,
      subjects: [...(answers.subjects || [])].sort(),
      subjectsOther: answers.subjectsOther?.trim() || "",
    };
    return `huddle_survey_cache_step_2_${JSON.stringify(payload)}`;
  }

  if (stepNumber === 3) {
    const payload = {
      step: 3,
      subjects: [...(answers.subjects || [])].sort(),
      subjectsOther: answers.subjectsOther?.trim() || "",
      hobbies: [...(answers.hobbies || [])].sort(),
      hobbiesOther: answers.hobbiesOther?.trim() || "",
    };
    return `huddle_survey_cache_step_3_${JSON.stringify(payload)}`;
  }

  if (stepNumber === 4) {
    const payload = {
      step: 4,
      subjects: [...(answers.subjects || [])].sort(),
      subjectsOther: answers.subjectsOther?.trim() || "",
      hobbies: [...(answers.hobbies || [])].sort(),
      hobbiesOther: answers.hobbiesOther?.trim() || "",
      age: answers.age?.trim() || "",
      ageOther: answers.ageOther?.trim() || "",
    };
    return `huddle_survey_cache_step_4_${JSON.stringify(payload)}`;
  }

  if (stepNumber === 5) {
    const payload = {
      step: 5,
      subjects: [...(answers.subjects || [])].sort(),
      subjectsOther: answers.subjectsOther?.trim() || "",
      hobbies: [...(answers.hobbies || [])].sort(),
      hobbiesOther: answers.hobbiesOther?.trim() || "",
      age: answers.age?.trim() || "",
      ageOther: answers.ageOther?.trim() || "",
      profession: answers.profession?.trim() || "",
      professionOther: answers.professionOther?.trim() || "",
    };
    return `huddle_survey_cache_step_5_${JSON.stringify(payload)}`;
  }

  return null;
}

function getCachedDynamicQuestion(
  cacheKey: string,
): DynamicQuestionData | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const serializedData = localStorage.getItem(cacheKey);
    if (!serializedData) {
      return null;
    }
    const parsedData = JSON.parse(serializedData);
    if (
      parsedData &&
      typeof parsedData.question === "string" &&
      Array.isArray(parsedData.options) &&
      parsedData.options.length > 0
    ) {
      return parsedData as DynamicQuestionData;
    }
  } catch (error) {
    console.error(error);
  }
  return null;
}

function setCachedDynamicQuestion(
  cacheKey: string,
  data: DynamicQuestionData,
): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    localStorage.setItem(cacheKey, JSON.stringify(data));
  } catch (error) {
    console.error(error);
  }
}

export const LandingQuestionnaire: React.FC = () => {
  const { finishOnboarding, setHasSkippedToPreview, setOnboardingActive } =
    useHuddle();

  const fullIntroText =
    "Welcome to Huddle! I’m Spark - your little friend here to help you learn, grow and build the skills you care about. Let’s find the perfect path for you, shall we?";

  const [isIntro, setIsIntro] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [isExitingIntro, setIsExitingIntro] = useState(false);
  const [introFadedIn, setIntroFadedIn] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIntroFadedIn(true);
    }, 120);
    return () => clearTimeout(fadeTimer);
  }, []);

  useEffect(() => {
    if (!introFadedIn || !isIntro) return;

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullIntroText.length) {
        setTypedText(fullIntroText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 28);

    return () => clearInterval(typingInterval);
  }, [introFadedIn, isIntro]);

  const handleStartSurvey = () => {
    if (isExitingIntro) return;
    setIsExitingIntro(true);
    setTimeout(() => {
      setIsIntro(false);
    }, 450);
  };

  const handleFastForwardOrStart = () => {
    if (!isTypingComplete) {
      setTypedText(fullIntroText);
      setIsTypingComplete(true);
    } else {
      handleStartSurvey();
    }
  };

  useEffect(() => {
    if (!isIntro) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleFastForwardOrStart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isIntro, isTypingComplete, isExitingIntro]);

  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    "Computer Science/ICT",
  ]);
  const [subjectsOther, setSubjectsOther] = useState("");
  const [subjectsOtherActive, setSubjectsOtherActive] = useState(false);

  const [selectedHobbies, setSelectedHobbies] = useState<string[]>(["Gaming"]);
  const [hobbiesOther, setHobbiesOther] = useState("");
  const [hobbiesOtherActive, setHobbiesOtherActive] = useState(false);

  const [ageInput, setAgeInput] = useState<string>("22");
  const [selectedAge, setSelectedAge] = useState<string>(
    "Early Career / Rising Engineer",
  );
  const [ageOther, setAgeOther] = useState("");
  const [ageOtherActive, setAgeOtherActive] = useState(false);

  const getStageFromInput = (val: string) => {
    const num = parseInt(val.trim(), 10);
    if (isNaN(num) || num <= 0) {
      return {
        age: null,
        stage: "Please enter age or birth year",
        badge: "Input Required",
      };
    }
    const currentYear = 2026;
    let computedAge: number;
    if (num > 1900 && num <= currentYear) {
      computedAge = currentYear - num;
    } else if (num < 120) {
      computedAge = num;
    } else {
      return {
        age: null,
        stage: "Please enter valid age or birth year",
        badge: "Check Input",
      };
    }

    if (computedAge < 18) {
      return {
        age: computedAge,
        stage: "Student / Early Explorer",
        badge: "Explorer (<18)",
      };
    } else if (computedAge <= 24) {
      return {
        age: computedAge,
        stage: "Early Career / Rising Engineer",
        badge: "Rising (18–24)",
      };
    } else if (computedAge <= 34) {
      return {
        age: computedAge,
        stage: "Mid-Level / Skill Upskilling",
        badge: "Core (25–34)",
      };
    } else {
      return {
        age: computedAge,
        stage: "Senior / Leadership & Staff Track",
        badge: "Staff (35+)",
      };
    }
  };

  const calculatedStage = getStageFromInput(ageInput);

  const [selectedProfession, setSelectedProfession] = useState<string>("");
  const [professionOther, setProfessionOther] = useState("");
  const [professionOtherActive, setProfessionOtherActive] = useState(false);

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [skillsOther, setSkillsOther] = useState("");
  const [skillsOtherActive, setSkillsOtherActive] = useState(false);

  const [dynamicQuestion, setDynamicQuestion] =
    useState<DynamicQuestionData | null>(null);
  const [isLoadingDynamic, setIsLoadingDynamic] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const mascotMap: Record<string, string> = {
    idle: "/mascot_idle.svg",
    encouragement: "/mascot_encouragement.svg",
    thinking: "/mascot_thinking.svg",
    deep_thinking: "/mascot_deep_thinking.svg",
    planning: "/mascot_planning.svg",
    success: "/mascot_success.svg",
    error: "/mascot_error.svg",
  };

  const defaultSubjects = [
    {
      id: "science",
      title: "Science",
      desc: "Physics, natural systems, scientific inquiry & empirical modeling",
      badge: "Analytical",
    },
    {
      id: "business",
      title: "Business",
      desc: "Economics, strategy, commerce, marketing & entrepreneurship",
      badge: "Commercial",
    },
    {
      id: "humanities",
      title: "Humanities/Arts",
      desc: "Philosophy, literature, history, creative design & language",
      badge: "Creative",
    },
    {
      id: "cs-ict",
      title: "Computer Science/ICT",
      desc: "Algorithms, programming, distributed systems & internet tech",
      badge: "Technical",
    },
    {
      id: "math",
      title: "Mathematics",
      desc: "Abstract logic, calculus, discrete structures & quantitative proof",
      badge: "Logic",
    },
  ];

  const [baseSubjects, setBaseSubjects] = useState(defaultSubjects);

  useEffect(() => {
    let isMounted = true;
    fetchQuestionnaireConfig("subjects").then((configs) => {
      if (isMounted && configs && configs.length > 0) {
        setBaseSubjects(
          configs.map((c) => ({
            id: c.id,
            title: c.title,
            desc: c.description,
            badge: c.badge || "Core",
          })),
        );
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (step === 1) {
      setDynamicQuestion(null);
      setIsLoadingDynamic(false);
      return;
    }

    let isCurrentEffect = true;
    const abortController = new AbortController();

    const answersPayload = {
      subjects: selectedSubjects,
      subjectsOther: subjectsOtherActive ? subjectsOther : undefined,
      hobbies: selectedHobbies,
      hobbiesOther: hobbiesOtherActive ? hobbiesOther : undefined,
      age: selectedAge,
      ageOther: ageOtherActive ? ageOther : undefined,
      profession: selectedProfession,
      professionOther: professionOtherActive ? professionOther : undefined,
      skills: selectedSkills,
      skillsOther: skillsOtherActive ? skillsOther : undefined,
    };

    const cacheKey = getQuestionnaireCacheKey(step, answersPayload);

    if (cacheKey) {
      const cached = getCachedDynamicQuestion(cacheKey);
      if (cached) {
        setDynamicQuestion(cached);
        setIsLoadingDynamic(false);

        if (
          step === 4 &&
          !selectedProfession &&
          !professionOtherActive &&
          cached.options?.[0]
        ) {
          setSelectedProfession(cached.options[0].title);
        }
        if (
          step === 5 &&
          selectedSkills.length === 0 &&
          !skillsOtherActive &&
          cached.options?.[0]
        ) {
          setSelectedSkills([cached.options[0].title]);
        }

        return () => {
          isCurrentEffect = false;
          abortController.abort();
        };
      }
    }

    setDynamicQuestion(null);
    setIsLoadingDynamic(true);

    const fetchDynamicQuestion = async () => {
      try {
        const res = await fetch("/api/questionnaire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            step,
            answers: answersPayload,
          }),
          signal: abortController.signal,
        });

        if (!isCurrentEffect) return;

        if (res.ok) {
          const json = await res.json();
          if (!isCurrentEffect) return;

          if (json.success && json.data) {
            if (cacheKey) {
              setCachedDynamicQuestion(cacheKey, json.data);
            }

            setDynamicQuestion(json.data);

            if (
              step === 4 &&
              !selectedProfession &&
              !professionOtherActive &&
              json.data.options?.[0]
            ) {
              setSelectedProfession(json.data.options[0].title);
            }
            if (
              step === 5 &&
              selectedSkills.length === 0 &&
              !skillsOtherActive &&
              json.data.options?.[0]
            ) {
              setSelectedSkills([json.data.options[0].title]);
            }
          }
        }
      } catch (e) {
        if (!isCurrentEffect) return;
        console.error(e);
      } finally {
        if (isCurrentEffect) {
          setIsLoadingDynamic(false);
        }
      }
    };

    fetchDynamicQuestion();

    return () => {
      isCurrentEffect = false;
      abortController.abort();
    };
  }, [step]);

  const toggleSelection = (
    list: string[],
    setList: (val: string[]) => void,
    item: string,
    isOtherActive: boolean = false,
  ) => {
    if (list.includes(item)) {
      if (list.length > 1 || isOtherActive) {
        setList(list.filter((i) => i !== item));
      } else {
        setList([]);
        showToast(
          "Please select at least 1 option, or enter a custom one in Other.",
        );
      }
    } else {
      setList([...list, item]);
    }
  };

  const handleSelectAge = (title: string) => {
    if (selectedAge === title) {
      setSelectedAge("");
      if (!ageOtherActive && !ageInput.trim()) {
        showToast("Please enter your age or select an experience level.");
      }
    } else {
      setSelectedAge(title);
      setAgeOtherActive(false);
    }
  };

  const handleSelectProfession = (title: string) => {
    if (selectedProfession === title) {
      setSelectedProfession("");
      if (!professionOtherActive) {
        showToast("Please select a target role, or specify in Other.");
      }
    } else {
      setSelectedProfession(title);
      setProfessionOtherActive(false);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      const hasSubject =
        selectedSubjects.length > 0 ||
        (subjectsOtherActive && subjectsOther.trim().length > 0);
      if (!hasSubject) {
        showToast(
          "Please select at least 1 subject or specify in Other to continue.",
        );
        return;
      }
    } else if (step === 2) {
      const hasHobby =
        selectedHobbies.length > 0 ||
        (hobbiesOtherActive && hobbiesOther.trim().length > 0);
      if (!hasHobby) {
        showToast(
          "Please select at least 1 interest or specify in Other to continue.",
        );
        return;
      }
    } else if (step === 3) {
      const hasAge =
        (calculatedStage.age !== null && ageInput.trim().length > 0) ||
        selectedAge.length > 0 ||
        (ageOtherActive && ageOther.trim().length > 0);
      if (!hasAge) {
        showToast(
          "Please enter your age or select an experience level to continue.",
        );
        return;
      }
    } else if (step === 4) {
      const hasProfession =
        selectedProfession.length > 0 ||
        (professionOtherActive && professionOther.trim().length > 0);
      if (!hasProfession) {
        showToast(
          "Please select a target role or specify in Other to continue.",
        );
        return;
      }
    } else if (step === 5) {
      const hasSkill =
        selectedSkills.length > 0 ||
        (skillsOtherActive && skillsOther.trim().length > 0);
      if (!hasSkill) {
        showToast(
          "Please select at least 1 skill or specify in Other to continue.",
        );
        return;
      }
    }

    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    } else {
      setIsFinishing(true);

      const finalSkills = [
        ...selectedSkills,
        ...(skillsOtherActive && skillsOther.trim()
          ? [skillsOther.trim()]
          : []),
      ];
      const targetMilestone =
        professionOtherActive && professionOther.trim()
          ? professionOther.trim()
          : selectedProfession || "Software Engineer";

      const surveyPayload: UserSurveyData = {
        subjects: selectedSubjects,
        subjectsOther: subjectsOtherActive ? subjectsOther : undefined,
        hobbies: selectedHobbies,
        hobbiesOther: hobbiesOtherActive ? hobbiesOther : undefined,
        age: calculatedStage.age ? `${calculatedStage.age}` : ageInput,
        ageInput: ageInput,
        learningStage: calculatedStage.stage,
        targetProfession: targetMilestone,
        professionOther: professionOtherActive ? professionOther : undefined,
        startingSkills:
          finalSkills.length > 0 ? finalSkills : ["System Architecture"],
        skillsOther: skillsOtherActive ? skillsOther : undefined,
        completedAt: new Date().toISOString(),
      };

      setTimeout(() => {
        finishOnboarding(
          finalSkills.length > 0 ? finalSkills : ["System Architecture"],
          targetMilestone,
          surveyPayload,
        );
        setIsFinishing(false);
      }, 500);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    setHasSkippedToPreview(true);
    setOnboardingActive(false);
  };

  const currentMascotEmotion = isLoadingDynamic
    ? "deep_thinking"
    : dynamicQuestion?.mascotEmotion ||
      (step === 1
        ? "planning"
        : step === 2
          ? "encouragement"
          : step === 3
            ? "thinking"
            : step === 4
              ? "deep_thinking"
              : "success");

  const currentMascotNote =
    dynamicQuestion?.mascotNote ||
    (step === 1
      ? "Select your core subjects. Huddle personalizes technical analogies and paths around your background."
      : step === 2
        ? "Hobbies help create intuitive mental models and engineering analogies."
        : step === 3
          ? "15 minutes of deliberate practice daily builds tangible technical proof."
          : step === 4
            ? "Select your primary engineering role target."
            : "Choose which skill to focus on in your 4-day sprint.");

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#111111] text-[#1A1A1A] dark:text-[#FAFAF9] flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans transition-colors selection:bg-[#F46653] selection:text-white relative">
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto max-w-md w-[calc(100vw-2rem)] animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1A1A1A] dark:bg-[#222222] text-white text-xs font-bold shadow-soft-lg border-2 border-black/20 dark:border-white/15">
            <div className="flex items-center gap-2.5 min-w-0">
              <AlertCircle className="w-4 h-4 text-[#EBAB23] shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 text-[#99A1AF] hover:text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Dismiss message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
      <header className="max-w-2xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Huddle"
            className="w-9 h-9 rounded-xl object-contain shadow-xs"
          />
          <div>
            <span className="font-black text-base tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9]">
              Huddle
            </span>
            <span className="block ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
              Technical Onboarding Survey
            </span>
          </div>
        </div>

        <button
          onClick={handleSkip}
          disabled={isLoadingDynamic || isFinishing}
          className="text-xs font-bold text-[#4A5565] hover:text-[#1A1A1A] dark:text-[#D1D5DC] dark:hover:text-white transition-colors px-4 py-2 rounded-full bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 hover:border-[#F46653] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          Preview Mode →
        </button>
      </header>

      <main className="max-w-2xl w-full mx-auto my-auto py-6 sm:py-8">
        {isIntro ? (
          <div
            onClick={handleFastForwardOrStart}
            className={`transition-all duration-700 ease-out cursor-pointer select-none ${
              !introFadedIn
                ? "opacity-0 translate-y-6 scale-95"
                : isExitingIntro
                  ? "opacity-0 -translate-y-8 scale-95 transition-all duration-400 ease-in"
                  : "opacity-100 translate-y-0 scale-100"
            }`}
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[26rem] md:h-[26rem] flex items-center justify-center transition-transform hover:scale-102 duration-300">
                <img
                  src="/mascot_encouragement.svg"
                  alt="Spark"
                  className="w-full h-full object-contain filter drop-shadow-2xl"
                />
                <span className="absolute top-6 right-8 sm:top-10 sm:right-14 w-5 h-5 rounded-full bg-[#00B875] ring-4 ring-[#FAFAF9] dark:ring-[#111111] animate-pulse" />
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border-2 border-[#FFD8CD] dark:border-[#F46653]/30 text-xs font-extrabold uppercase tracking-wider shadow-xs">
                <span>Spark - Your AI Companion</span>
              </div>

              <div className="max-w-xl w-full text-center space-y-5 px-2">
                <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug min-h-[5rem]">
                  {typedText}
                  {!isTypingComplete && (
                    <span className="inline-block w-2.5 h-6 ml-1.5 bg-[#F46653] animate-pulse rounded-xs align-middle" />
                  )}
                </p>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartSurvey();
                    }}
                    className="duo-button-primary relative overflow-hidden group px-8 py-4 text-sm sm:text-base flex items-center gap-2.5 cursor-pointer"
                  >
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                    <span className="relative z-10">Let's find your path</span>
                    <ArrowRight className="w-4 h-4 relative z-10" />
                  </button>

                  <span className="text-xs text-[#6A7282] dark:text-[#99A1AF] font-semibold">
                    {isTypingComplete
                      ? "Press Enter or spacebar to begin"
                      : "Click anywhere to fast-forward"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
            <div className="mb-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#6A7282] dark:text-[#99A1AF]">
                <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Step {step} of {totalSteps}
                </span>
                <span className="text-xs font-mono font-bold text-[#F46653]">
                  {Math.round((step / totalSteps) * 100)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F46653] transition-all duration-300 rounded-full"
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            </div>

            <div className="mb-6 p-5 rounded-[26px] bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/30 shadow-soft flex items-center gap-5 transition-colors">
              <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                <img
                  src={mascotMap[currentMascotEmotion] || "/mascot_idle.svg"}
                  alt="Spark"
                  className="w-full h-full object-contain filter drop-shadow-md"
                />
              </div>
              <div className="text-xs text-[#672C00] dark:text-[#FEC96B] flex-1">
                <div className="ds-eyebrow text-[#AA6B00] dark:text-[#EBAB23] mb-1">
                  Spark - Your AI Companion
                </div>
                <p className="leading-relaxed text-xs sm:text-sm font-semibold text-[#441600] dark:text-[#FAFAF9]">
                  {isLoadingDynamic ? (
                    <span className="inline-flex items-center gap-1.5 text-[#D73525] dark:text-[#FFBAAB]">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Calibrating next step...
                    </span>
                  ) : (
                    currentMascotNote
                  )}
                </p>
              </div>
            </div>

            {isLoadingDynamic ? (
              <div className="py-10 px-6 rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-200 select-none pointer-events-none">
                <div className="w-16 h-16 p-2 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/15 border-2 border-[#FFD8CD] dark:border-[#F46653]/30 flex items-center justify-center">
                  <img
                    src="/mascot_deep_thinking.svg"
                    alt="Spark Thinking"
                    className="w-full h-full object-contain opacity-90"
                  />
                </div>

                <div className="space-y-1.5 max-w-sm">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#F46653] text-xs font-extrabold uppercase tracking-wider">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Calibrating</span>
                  </div>
                  <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    Calibrating Step {step}...
                  </h3>
                  <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
                    Evaluating path options for your selected discipline.
                  </p>
                </div>

                <div className="w-full max-w-md space-y-2.5 pt-2">
                  <div className="h-12 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] animate-pulse flex items-center px-4 gap-3">
                    <div className="w-4 h-4 rounded bg-black/10 dark:bg-white/10" />
                    <div className="h-3 w-40 bg-black/10 dark:bg-white/10 rounded" />
                  </div>
                  <div className="h-12 rounded-2xl bg-[#F2F0E9] dark:bg-[#222222] animate-pulse flex items-center px-4 gap-3">
                    <div className="w-4 h-4 rounded bg-black/10 dark:bg-white/10" />
                    <div className="h-3 w-48 bg-black/10 dark:bg-white/10 rounded" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <span className="ds-eyebrow text-[#F46653]">
                    {step === 1 && "Step 1: Focus Area"}
                    {step === 2 && "Step 2: Mental Models & Analogies"}
                    {step === 3 && "Step 3: Learning Stage"}
                    {step === 4 && "Step 4: Target Role"}
                    {step === 5 && "Step 5: Starting Sprint Skill"}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tighter text-[#1A1A1A] dark:text-[#FAFAF9] mt-1 leading-tight">
                    {step === 1
                      ? "What are your core engineering interests?"
                      : step === 3
                        ? "What is your current engineering stage?"
                        : dynamicQuestion?.question ||
                          (step === 2
                            ? "What are your hobbies or outside interests?"
                            : step === 4
                              ? "What role are you targeting?"
                              : "Which skill would you like to practice first?")}
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1 leading-relaxed">
                    {step === 1
                      ? "Select one or more topics. You can also specify custom areas."
                      : step === 3
                        ? "Huddle calibrates daily scope and challenge depth to your experience."
                        : dynamicQuestion?.subtitle ||
                          "Select the option that best fits your goals."}
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  {step === 3 && (
                    <div className="p-5 rounded-[24px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 shadow-soft space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-xl bg-[#EDFEFF] dark:bg-[#2CC8FF]/15 text-[#0088C5] dark:text-[#2CC8FF]">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div>
                            <label
                              htmlFor="age-birthyear-input"
                              className="font-extrabold text-xs sm:text-sm text-[#1A1A1A] dark:text-[#FAFAF9] block"
                            >
                              Age or Birth Year
                            </label>
                            <p className="text-[11px] text-[#6A7282] dark:text-[#99A1AF]">
                              Enter your age or birth year (e.g. 24 or 2002)
                            </p>
                          </div>
                        </div>
                        {calculatedStage.age && (
                          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
                            {calculatedStage.age} years old
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          id="age-birthyear-input"
                          type="number"
                          min={10}
                          max={2026}
                          placeholder="e.g. 24"
                          value={ageInput}
                          onChange={(e) => {
                            const val = e.target.value;
                            setAgeInput(val);
                            const computed = getStageFromInput(val);
                            if (computed.age) {
                              setSelectedAge(
                                `${computed.stage} (${computed.age} yrs old)`,
                              );
                              setAgeOtherActive(false);
                            }
                          }}
                          className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-base font-black font-mono"
                        />
                      </div>

                      <div className="p-3 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/15 border-2 border-[#00B875]/25 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#00B875] shrink-0" />
                          <span className="text-[#007438] dark:text-[#6EE7B7] font-semibold">
                            Calculated level:{" "}
                            <strong className="font-black">{calculatedStage.stage}</strong>
                          </span>
                        </div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25">
                          {calculatedStage.badge}
                        </span>
                      </div>

                      <div className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF] pt-1">
                        Or select a level directly:
                      </div>
                    </div>
                  )}

                  {step === 1 &&
                    baseSubjects.map((sub) => {
                      const isSelected = selectedSubjects.includes(sub.title);
                      return (
                        <button
                          key={sub.id}
                          onClick={() =>
                            toggleSelection(
                              selectedSubjects,
                              setSelectedSubjects,
                              sub.title,
                              subjectsOtherActive,
                            )
                          }
                          className={`w-full p-4 rounded-[20px] border-2 text-left transition-all flex items-center justify-between group cursor-pointer ${
                            isSelected
                              ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15 shadow-sm"
                              : "border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] hover:border-[#FFBAAB] dark:hover:border-[#F46653]/50"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors shrink-0 ${
                                isSelected
                                  ? "bg-[#F46653] border-[#D73525] text-white"
                                  : "border-black/15 dark:border-white/20 bg-[#FAFAF9] dark:bg-[#222222]"
                              }`}
                            >
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-extrabold text-sm text-[#1A1A1A] dark:text-[#FAFAF9]">
                                  {sub.title}
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#4A5565] dark:text-[#D1D5DC]">
                                  {sub.badge}
                                </span>
                              </div>
                              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                                {sub.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}

                  {step > 1 &&
                    dynamicQuestion?.options?.map((opt) => {
                      const isMulti = dynamicQuestion.isMultiple;
                      const isSelected = isMulti
                        ? step === 2
                          ? selectedHobbies.includes(opt.title)
                          : selectedSkills.includes(opt.title)
                        : step === 3
                          ? selectedAge === opt.title
                          : selectedProfession === opt.title;

                      const handleSelect = () => {
                        if (step === 2) {
                          toggleSelection(
                            selectedHobbies,
                            setSelectedHobbies,
                            opt.title,
                            hobbiesOtherActive,
                          );
                        } else if (step === 3) {
                          handleSelectAge(opt.title);
                        } else if (step === 4) {
                          handleSelectProfession(opt.title);
                        } else if (step === 5) {
                          toggleSelection(
                            selectedSkills,
                            setSelectedSkills,
                            opt.title,
                            skillsOtherActive,
                          );
                        }
                      };

                      return (
                        <button
                          key={opt.id}
                          onClick={handleSelect}
                          className={`w-full p-4 rounded-[20px] border-2 text-left transition-all flex items-center justify-between group cursor-pointer ${
                            isSelected
                              ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15 shadow-sm"
                              : "border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] hover:border-[#FFBAAB] dark:hover:border-[#F46653]/50"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors shrink-0 ${
                                isSelected
                                  ? "bg-[#F46653] border-[#D73525] text-white"
                                  : "border-black/15 dark:border-white/20 bg-[#FAFAF9] dark:bg-[#222222]"
                              }`}
                            >
                              {isSelected && (
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-extrabold text-sm text-[#1A1A1A] dark:text-[#FAFAF9]">
                                  {opt.title}
                                </span>
                                {opt.badge && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#4A5565] dark:text-[#D1D5DC]">
                                    {opt.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                                {opt.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}

                  <div
                    className={`p-4 rounded-[20px] border-2 transition-all ${
                      (step === 1 && subjectsOtherActive) ||
                      (step === 2 && hobbiesOtherActive) ||
                      (step === 3 && ageOtherActive) ||
                      (step === 4 && professionOtherActive) ||
                      (step === 5 && skillsOtherActive)
                        ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15 shadow-sm"
                        : "border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id={`other-check-step-${step}`}
                        checked={
                          step === 1
                            ? subjectsOtherActive
                            : step === 2
                              ? hobbiesOtherActive
                              : step === 3
                                ? ageOtherActive
                                : step === 4
                                  ? professionOtherActive
                                  : skillsOtherActive
                        }
                        onChange={(e) => {
                          const checked = e.target.checked;
                          if (step === 1) setSubjectsOtherActive(checked);
                          if (step === 2) setHobbiesOtherActive(checked);
                          if (step === 3) {
                            setAgeOtherActive(checked);
                            if (checked) setSelectedAge("");
                          }
                          if (step === 4) {
                            setProfessionOtherActive(checked);
                            if (checked) setSelectedProfession("");
                          }
                          if (step === 5) setSkillsOtherActive(checked);
                        }}
                        className="w-4 h-4 rounded text-[#F46653] accent-[#F46653] cursor-pointer"
                      />
                      <label
                        htmlFor={`other-check-step-${step}`}
                        className="text-xs sm:text-sm font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9] cursor-pointer shrink-0"
                      >
                        Other:
                      </label>
                      <input
                        type="text"
                        placeholder="Type custom response..."
                        value={
                          step === 1
                            ? subjectsOther
                            : step === 2
                              ? hobbiesOther
                              : step === 3
                                ? ageOther
                                : step === 4
                                  ? professionOther
                                  : skillsOther
                        }
                        onFocus={() => {
                          if (step === 1) setSubjectsOtherActive(true);
                          if (step === 2) setHobbiesOtherActive(true);
                          if (step === 3) setAgeOtherActive(true);
                          if (step === 4) setProfessionOtherActive(true);
                          if (step === 5) setSkillsOtherActive(true);
                        }}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (step === 1) {
                            setSubjectsOther(val);
                            setSubjectsOtherActive(true);
                          }
                          if (step === 2) {
                            setHobbiesOther(val);
                            setHobbiesOtherActive(true);
                          }
                          if (step === 3) {
                            setAgeOther(val);
                            setAgeOtherActive(true);
                            if (val.trim()) setSelectedAge("");
                          }
                          if (step === 4) {
                            setProfessionOther(val);
                            setProfessionOtherActive(true);
                            if (val.trim()) setSelectedProfession("");
                          }
                          if (step === 5) {
                            setSkillsOther(val);
                            setSkillsOtherActive(true);
                          }
                        }}
                        className="flex-1 bg-transparent border-b-2 border-black/15 dark:border-white/15 px-2 py-1 text-xs sm:text-sm font-medium text-[#1A1A1A] dark:text-[#FAFAF9] placeholder-[#99A1AF] focus:outline-none focus:border-[#F46653] transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {!isIntro && (
        <footer className="max-w-2xl w-full mx-auto flex items-center justify-between pt-5 border-t-2 border-black/8 dark:border-white/10">
          <button
            onClick={handleBack}
            disabled={step === 1 || isFinishing || isLoadingDynamic}
            className="duo-button-secondary px-5 py-2.5 text-xs disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF] hidden sm:inline">
              {isLoadingDynamic
                ? "Calibrating..."
                : step === totalSteps
                  ? "Ready to begin sprint"
                  : `Next: Step ${step + 1}`}
            </span>
            <button
              onClick={handleNext}
              disabled={isFinishing || isLoadingDynamic}
              className="duo-button-primary px-6 py-2.5 text-xs sm:text-sm flex items-center gap-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {isFinishing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing Sprint...</span>
                </>
              ) : isLoadingDynamic ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : step === totalSteps ? (
                <>
                  <span>Launch Sprint</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};
