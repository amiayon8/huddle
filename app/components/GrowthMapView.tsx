"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Compass,
  Target,
  Award,
  TrendingUp,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  Edit3,
  Save,
  X,
  Zap,
  BarChart3,
  Layers,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Info,
  FileText,
  BrainCircuit,
  Check,
  ExternalLink,
  Send,
  Loader2,
  Sparkles,
  Flame,
  Activity,
  Code,
  FolderGit2,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useHuddle } from "../context/HuddleContext";
import { fetchUserActivityDays, UserActivityDay } from "../lib/supabase";
import { getUserAvatarUrl } from "../lib/gravatar";

interface CapabilityDimension {
  id: string;
  name: string;
  category: string;
  description: string;
  baselineScore: number; // Starting baseline
  currentScore: number; // Current validated score (0-100)
  targetScore: number; // Target benchmark (0-100)
  status: "solidified" | "active_frontier" | "target_horizon";
  demonstratedAbilities: string[];
  evidenceArtifact?: string;
  proofType: string;
  lastPracticedText: string;
}

interface MilestoneTrack {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  deliverable: string;
  progressPercent: number;
  status: "completed" | "in_progress" | "upcoming";
  criteria: string[];
}

export const GrowthMapView: React.FC = () => {
  const {
    user,
    sprint,
    practiceProgressMap,
    portfolioItems,
    realWorldProofs,
    updateUserProfile,
    setActiveTab,
    setMascotOpen,
  } = useHuddle();

  const shouldReduceMotion = useReducedMotion();

  // Navigation & perspective filtering
  const [activePerspective, setActivePerspective] = useState<
    "panoramic" | "capabilities" | "goals" | "analytics"
  >("panoramic");

  // Capability node selection in central topography
  const [selectedCapabilityId, setSelectedCapabilityId] =
    useState<string>("cap-1");

  // Activity heatmap data
  const [activityDays, setActivityDays] = useState<UserActivityDay[]>([]);
  const [loadingActivity, setLoadingActivity] = useState<boolean>(true);
  const [selectedActivityDay, setSelectedActivityDay] =
    useState<UserActivityDay | null>(null);
  const [calendarMonthOffset, setCalendarMonthOffset] = useState<number>(0);
  const [velocityViewMode, setVelocityViewMode] = useState<"calendar" | "grid">("calendar");

  // Goal Editor Modal state
  const [isEditingGoals, setIsEditingGoals] = useState<boolean>(false);
  const [goalInput, setGoalInput] = useState<string>(
    user.primaryGoal || "Build resilient production software",
  );
  const [milestoneInput, setMilestoneInput] = useState<string>(
    user.careerMilestone || "Staff Backend & Distributed Systems Architect",
  );
  const [dailyTimeInput, setDailyTimeInput] = useState<string>(
    user.surveyData?.dailyTime || "20 mins / day",
  );
  const [goalSaveSuccess, setGoalSaveSuccess] = useState<boolean>(false);

  // Spark Companion growth reflection query
  const [sparkQuery, setSparkQuery] = useState<string>("");
  const [sparkResponse, setSparkResponse] = useState<string | null>(null);
  const [isSparkLoading, setIsSparkLoading] = useState<boolean>(false);

  // Sync inputs with user profile updates
  useEffect(() => {
    if (user.primaryGoal) setGoalInput(user.primaryGoal);
    if (user.careerMilestone) setMilestoneInput(user.careerMilestone);
    if (user.surveyData?.dailyTime) setDailyTimeInput(user.surveyData.dailyTime);
  }, [user.primaryGoal, user.careerMilestone, user.surveyData?.dailyTime]);

  // Load real 84-day (12 weeks) activity history
  useEffect(() => {
    let isMounted = true;
    setLoadingActivity(true);
    fetchUserActivityDays(user.id, 84)
      .then((days) => {
        if (isMounted) {
          setActivityDays(days);
          setLoadingActivity(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load activity days for Growth Map:", err);
        if (isMounted) setLoadingActivity(false);
      });

    return () => {
      isMounted = false;
    };
  }, [user.id]);

  // Derived user statistics
  const currentSkillTrack =
    sprint?.skillTitle || user.surveyData?.skill || "System Architecture";
  const userLevel = user.surveyData?.level || "Intermediate";
  const tasks = sprint?.tasks || [];
  const completedTasks = tasks.filter((t) => t.completed);
  const completedTasksCount = completedTasks.length;
  const totalTasksCount = Math.max(1, tasks.length);

  // Total deliberate focus minutes
  const totalFocusMinutes = Math.round(
    (user.totalFocusSeconds || user.focusSecondsToday || 1080) / 60,
  );
  const totalFocusHoursFormatted = (totalFocusMinutes / 60).toFixed(1);

  // Calculated overall growth progress (defensible weighted formula)
  const taskProgressWeight = (completedTasksCount / totalTasksCount) * 45;
  const consistencyWeight = Math.min(
    30,
    ((user.streak || 1) / Math.max(user.streak || 1, 14)) * 30,
  );
  const focusDepthWeight = Math.min(25, (totalFocusMinutes / 120) * 25);
  const overallGrowthScore = Math.min(
    96,
    Math.max(38, Math.round(taskProgressWeight + consistencyWeight + focusDepthWeight)),
  );

  // Practice Rhythm date formatting & calendar generation
  const formatFullDate = (dateStr: string) => {
    try {
      const [year, month, day] = dateStr.split("-").map(Number);
      const d = new Date(year, month - 1, day);
      return d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const calendarMonthDate = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + calendarMonthOffset);
    return d;
  }, [calendarMonthOffset]);

  const monthlyCalendarData = useMemo(() => {
    const year = calendarMonthDate.getFullYear();
    const month = calendarMonthDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    // Monday as start of week: 0 = Mon, ..., 6 = Sun
    const leadingBlanks = (firstDay.getDay() + 6) % 7;

    const dayMap = new Map<string, UserActivityDay>();
    activityDays.forEach((d) => dayMap.set(d.date, d));

    const todayObj = new Date();
    const todayStr = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, "0")}-${String(todayObj.getDate()).padStart(2, "0")}`;

    const cells: {
      dateStr: string;
      dayNum: number | null;
      isToday: boolean;
      isFuture: boolean;
      data?: UserActivityDay;
    }[] = [];

    for (let i = 0; i < leadingBlanks; i++) {
      cells.push({
        dateStr: `blank-${i}`,
        dayNum: null,
        isToday: false,
        isFuture: false,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const monthStr = String(month + 1).padStart(2, "0");
      const dayStr = String(d).padStart(2, "0");
      const fullDateStr = `${year}-${monthStr}-${dayStr}`;
      const cellDate = new Date(year, month, d);
      const isToday = fullDateStr === todayStr;
      const isFuture = cellDate.getTime() > todayObj.getTime() && !isToday;

      let cellData = dayMap.get(fullDateStr);
      if (isToday && (!cellData || cellData.activeMinutes === 0)) {
        const liveMinutes = Math.round((user.focusSecondsToday || 1080) / 60);
        if (liveMinutes > 0) {
          cellData = {
            date: fullDateStr,
            activeMinutes: liveMinutes,
            drillsCount: Math.max(completedTasksCount, 1),
            intensity: (liveMinutes >= 60 ? 4 : liveMinutes >= 40 ? 3 : liveMinutes >= 20 ? 2 : 1) as 0 | 1 | 2 | 3 | 4,
          };
        }
      }

      cells.push({
        dateStr: fullDateStr,
        dayNum: d,
        isToday,
        isFuture,
        data: cellData,
      });
    }

    let monthTotalMinutes = 0;
    let monthActiveDays = 0;
    let monthTotalDrills = 0;

    cells.forEach((c) => {
      if (c.data && c.data.activeMinutes > 0) {
        monthTotalMinutes += c.data.activeMinutes;
        monthActiveDays++;
        monthTotalDrills += c.data.drillsCount;
      }
    });

    return {
      monthLabel: firstDay.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      cells,
      monthTotalMinutes,
      monthTotalHours: (monthTotalMinutes / 60).toFixed(1),
      monthActiveDays,
      monthTotalDrills,
    };
  }, [calendarMonthDate, activityDays, user.focusSecondsToday, completedTasksCount]);

  const activeInspectedDay = useMemo(() => {
    if (selectedActivityDay) return selectedActivityDay;
    const todayObj = new Date();
    const todayStr = `${todayObj.getFullYear()}-${String(todayObj.getMonth() + 1).padStart(2, "0")}-${String(todayObj.getDate()).padStart(2, "0")}`;
    const foundToday = activityDays.find((d) => d.date === todayStr);
    if (foundToday) return foundToday;
    if (activityDays.length > 0) return activityDays[activityDays.length - 1];
    return {
      date: todayStr,
      activeMinutes: Math.round((user.focusSecondsToday || 1080) / 60),
      drillsCount: Math.max(completedTasksCount, 1),
      intensity: 2 as const,
    };
  }, [selectedActivityDay, activityDays, user.focusSecondsToday, completedTasksCount]);

  // Construct domain capability dimensions dynamically
  const capabilityDimensions: CapabilityDimension[] = useMemo(() => {
    const isPresentation =
      currentSkillTrack.toLowerCase().includes("presentation") ||
      currentSkillTrack.toLowerCase().includes("slide");
    const isVideo =
      currentSkillTrack.toLowerCase().includes("video") ||
      currentSkillTrack.toLowerCase().includes("edit");

    const baseOffset = userLevel === "Advanced" ? 60 : userLevel === "Intermediate" ? 45 : 25;
    const taskBonus = completedTasksCount * 12;

    if (isPresentation) {
      return [
        {
          id: "cap-1",
          name: "Visual Hierarchy & Layout",
          category: "Visual Architecture",
          description:
            "Deconstructing complex content into single-focus visual anchors with strict contrast and font sizing rules.",
          baselineScore: baseOffset,
          currentScore: Math.min(94, baseOffset + (completedTasksCount >= 1 ? 25 : 8)),
          targetScore: 90,
          status: completedTasksCount >= 1 ? "solidified" : "active_frontier",
          demonstratedAbilities: [
            "Craft 3-second scannable headline & hook compositions",
            "Establish 1:3 contrast hierarchy between headlines and body text",
            "Eliminate visual clutter and redundant bullet hierarchies",
          ],
          evidenceArtifact: "Headline & Hook Slide Deck Spec",
          proofType: "Visual Artifact Verified",
          lastPracticedText: "Day 1 Practice Drill",
        },
        {
          id: "cap-2",
          name: "Data Synthesis & Metrics",
          category: "Quantitative Framing",
          description:
            "Translating multi-column raw figures and metrics into comparative, decision-driving statistics.",
          baselineScore: baseOffset - 5,
          currentScore: Math.min(92, baseOffset + (completedTasksCount >= 2 ? 30 : 6)),
          targetScore: 88,
          status: completedTasksCount >= 2 ? "solidified" : "active_frontier",
          demonstratedAbilities: [
            "Pair executive statistics with contextual anchor comparisons",
            "Select optimal chart topology for trend vs distribution data",
            "Maintain monochrome discipline with a single high-priority accent",
          ],
          evidenceArtifact: "Data Visualization Benchmark Slide",
          proofType: "Chart Synthesis Verified",
          lastPracticedText: "Day 2 Practice Drill",
        },
        {
          id: "cap-3",
          name: "Narrative Arc & Persuasion",
          category: "Communication Strategy",
          description:
            "Structuring 3-act storytelling frameworks that build inevitable momentum toward actionable conclusions.",
          baselineScore: baseOffset - 10,
          currentScore: Math.min(90, baseOffset + (completedTasksCount >= 3 ? 28 : 5)),
          targetScore: 92,
          status: completedTasksCount >= 3 ? "solidified" : "active_frontier",
          demonstratedAbilities: [
            "Sequence problem-complication-resolution narrative spines",
            "Formulate frictionless cognitive bridges between adjacent points",
            "Direct audience attention toward an unambiguous call to action",
          ],
          evidenceArtifact: "5-Part Narrative Progression Spec",
          proofType: "Story Blueprint Verified",
          lastPracticedText: "Day 3 Practice Drill",
        },
        {
          id: "cap-4",
          name: "Delivery Cadence & Presence",
          category: "Live Execution",
          description:
            "Commanding executive meetings with controlled vocal pacing, deliberate pauses, and zero filler pauses.",
          baselineScore: baseOffset - 15,
          currentScore: Math.min(88, baseOffset + (completedTasksCount >= 4 ? 32 : 4)),
          targetScore: 85,
          status: completedTasksCount >= 4 ? "solidified" : "target_horizon",
          demonstratedAbilities: [
            "Execute timed 3-minute delivery trials without verbal filler",
            "Deploy deliberate 2-second silences to let pivotal points land",
            "Manage live question-and-answer deflections without losing composure",
          ],
          evidenceArtifact: "Timed Executive Rehearsal Recording",
          proofType: "Real-World Delivery Proof",
          lastPracticedText: "Day 4 Capstone Drill",
        },
        {
          id: "cap-5",
          name: "Audience Calibration & Objections",
          category: "Stakeholder Alignment",
          description:
            "Anticipating technical and financial stakeholder pushback before entering the presentation chamber.",
          baselineScore: baseOffset - 8,
          currentScore: Math.min(85, baseOffset + 10),
          targetScore: 95,
          status: "target_horizon",
          demonstratedAbilities: [
            "Preemptively neutralize resource constraint objections",
            "Align technical implementation details with business outcomes",
            "Synthesize multi-team consensus in under 10 minutes",
          ],
          evidenceArtifact: "Pre-Emptive Stakeholder Friction Matrix",
          proofType: "Executive Alignment RFC",
          lastPracticedText: "Upcoming Frontier Milestone",
        },
      ];
    }

    // Default System Architecture & Engineering Track
    return [
      {
        id: "cap-1",
        name: "Distributed Topology & Decomp",
        category: "System Architecture",
        description:
          "Designing resilient service boundaries, avoiding distributed monolith anti-patterns, and isolating failure domains.",
        baselineScore: 50,
        currentScore: Math.min(94, 50 + (completedTasksCount >= 1 ? 28 : 10)),
        targetScore: 92,
        status: completedTasksCount >= 1 ? "solidified" : "active_frontier",
        demonstratedAbilities: [
          "Deconstruct monolithic domains into autonomous bounded contexts",
          "Map synchronous dependencies and establish bulkhead isolation",
          "Specify asynchronous event-driven state transitions with zero coupling",
        ],
        evidenceArtifact: "Core Foundations & Architecture Spec",
        proofType: "Architecture Spec Verified",
        lastPracticedText: "Day 1 Verification Drill",
      },
      {
        id: "cap-2",
        name: "State Coherence & Idempotency",
        category: "Data Consistency",
        description:
          "Guaranteeing at-least-once message processing without data duplication through fencing tokens and atomic ledgers.",
        baselineScore: 42,
        currentScore: Math.min(90, 42 + (completedTasksCount >= 2 ? 32 : 8)),
        targetScore: 95,
        status: completedTasksCount >= 2 ? "solidified" : "active_frontier",
        demonstratedAbilities: [
          "Implement distributed locks with Redlock algorithm and fencing keys",
          "Architect idempotent transaction ledgers handling duplicated network payloads",
          "Design transactional outbox patterns with PostgreSQL and Debezium CDC",
        ],
        evidenceArtifact: "Working Implementation & Idempotency Engine",
        proofType: "Code Implementation Verified",
        lastPracticedText: "Day 2 Implementation Drill",
      },
      {
        id: "cap-3",
        name: "Resilience & Failover Chaos",
        category: "Fault Tolerance",
        description:
          "Injecting network latency, partition cascades, and circuit breakers into production services without downtime.",
        baselineScore: 35,
        currentScore: Math.min(86, 35 + (completedTasksCount >= 3 ? 35 : 12)),
        targetScore: 90,
        status: completedTasksCount >= 3 ? "solidified" : "active_frontier",
        demonstratedAbilities: [
          "Configure adaptive exponential backoffs with jitter algorithms",
          "Implement token-bucket load shedding under 10x traffic spikes",
          "Isolate failing third-party dependencies using half-open circuit breakers",
        ],
        evidenceArtifact: "Resilience Harness & Chaos Test Suite",
        proofType: "Failure Injection Verified",
        lastPracticedText: "Day 3 Chaos Drill",
      },
      {
        id: "cap-4",
        name: "Throughput & In-Memory Caching",
        category: "Scale & Latency",
        description:
          "Eliminating hot keys, dogpiling, and cache stampedes through multi-tiered L1/L2 coherence hierarchies.",
        baselineScore: 48,
        currentScore: Math.min(88, 48 + (completedTasksCount >= 4 ? 30 : 6)),
        targetScore: 88,
        status: completedTasksCount >= 4 ? "solidified" : "target_horizon",
        demonstratedAbilities: [
          "Design two-layer cache invalidation using Redis pub/sub backplanes",
          "Prevent cache stampedes using probabilistic early expiration (XFetch)",
          "Optimize p99 latency distributions down to sub-15ms under high concurrency",
        ],
        evidenceArtifact: "Low-Latency Cache Invalidation RFC",
        proofType: "Performance Benchmark Verified",
        lastPracticedText: "Day 4 Capstone Drill",
      },
      {
        id: "cap-5",
        name: "Production Verification & Proof",
        category: "Operability & Audits",
        description:
          "Proving distributed invariant correctness through formal verification, telemetry instrumentation, and open review.",
        baselineScore: 30,
        currentScore: Math.min(82, 30 + (completedTasksCount >= 4 ? 28 : 8)),
        targetScore: 94,
        status: "target_horizon",
        demonstratedAbilities: [
          "Define distributed tracing spans with OpenTelemetry context propagation",
          "Publish reproducible architecture RFCs reviewed by senior peers",
          "Audit database deadlocks and connection pooling exhaustion bottlenecks",
        ],
        evidenceArtifact: "Public Production Readiness Audit RFC",
        proofType: "Real-World Proof Verified",
        lastPracticedText: "Target Frontier Benchmark",
      },
    ];
  }, [currentSkillTrack, userLevel, completedTasksCount]);

  // Selected capability details
  const selectedCapability = useMemo(() => {
    return (
      capabilityDimensions.find((c) => c.id === selectedCapabilityId) ||
      capabilityDimensions[0]
    );
  }, [capabilityDimensions, selectedCapabilityId]);

  // Milestone trajectory toward Career Milestone
  const milestoneTracks: MilestoneTrack[] = useMemo(() => {
    return [
      {
        id: "ms-1",
        stageNumber: 1,
        title: "Foundations & Architectural Primitives",
        description:
          "Deconstruct the discipline into core axioms, clean boundary contracts, and reproducible engineering patterns.",
        deliverable: "Architecture Baseline Specification",
        progressPercent: 100,
        status: "completed",
        criteria: [
          "Deconstructed system domain into bounded contexts",
          "Documented system constraints and initial invariants",
          "Completed baseline verification drill",
        ],
      },
      {
        id: "ms-2",
        stageNumber: 2,
        title: "Hands-on Implementation & Invariant Guarding",
        description:
          "Build production-grade deliverables that resist failure, enforce idempotency, and run deterministically.",
        deliverable: "Functional Core Working Engine",
        progressPercent: completedTasksCount >= 2 ? 100 : Math.round((completedTasksCount / 2) * 100),
        status: completedTasksCount >= 2 ? "completed" : "in_progress",
        criteria: [
          "Passed automated unit and integration tests",
          "Implemented zero-data-loss fallback pipeline",
          "Verified idempotency key semantics under duplicate payloads",
        ],
      },
      {
        id: "ms-3",
        stageNumber: 3,
        title: "Failure Injection, Scale & Load Hardening",
        description:
          "Expose the implementation to simulated network partitions, traffic surges, and chaotic degradations.",
        deliverable: "High-Throughput Chaos Harness",
        progressPercent: completedTasksCount >= 3 ? 100 : completedTasksCount === 2 ? 50 : 0,
        status:
          completedTasksCount >= 3
            ? "completed"
            : completedTasksCount >= 2
            ? "in_progress"
            : "upcoming",
        criteria: [
          "Verified sub-20ms p99 response times under load",
          "Proved graceful load shedding during synthetic surges",
          "Simulated partial network partitions without data corruption",
        ],
      },
      {
        id: "ms-4",
        stageNumber: 4,
        title: user.careerMilestone || "Staff Systems Architect Capstone",
        description:
          "Produce public, peer-reviewed artifacts demonstrating strategic architectural leadership and cross-team impact.",
        deliverable: "Peer-Reviewed Production Readiness RFC",
        progressPercent: completedTasksCount >= 4 ? 100 : completedTasksCount === 3 ? 60 : 15,
        status: completedTasksCount >= 4 ? "completed" : "upcoming",
        criteria: [
          "Authored complete RFC addressing trade-offs and alternatives",
          "Reviewed by community squad peers without unresolved blockers",
          "Integrated into personal engineering portfolio ledger",
        ],
      },
    ];
  }, [completedTasksCount, user.careerMilestone]);

  // Handle Goal Saving
  const handleSaveGoals = () => {
    if (!goalInput.trim() || !milestoneInput.trim()) return;

    updateUserProfile({
      primaryGoal: goalInput.trim(),
      careerMilestone: milestoneInput.trim(),
      surveyData: {
        ...user.surveyData,
        goal: goalInput.trim(),
        targetProfession: milestoneInput.trim(),
        dailyTime: dailyTimeInput.trim(),
      },
    });

    setGoalSaveSuccess(true);
    setTimeout(() => {
      setGoalSaveSuccess(false);
      setIsEditingGoals(false);
    }, 1200);
  };

  // Handle Spark Companion inquiry
  const handleSparkInquiry = (promptText?: string) => {
    const q = promptText || sparkQuery;
    if (!q.trim() || isSparkLoading) return;

    setIsSparkLoading(true);
    setSparkResponse(null);

    setTimeout(() => {
      let reply = "";
      const lower = q.toLowerCase();

      if (lower.includes("goal") || lower.includes("staff") || lower.includes("close")) {
        reply = `You are currently at ${overallGrowthScore}% alignment toward your target of "${user.careerMilestone}". Your biggest breakthrough has been in "${capabilityDimensions[0]?.name}", where you've locked in solid fundamentals. To bridge the final gap to your capstone, prioritize Stage 3 load testing and publish your RFC to your micro-squad for feedback.`;
      } else if (lower.includes("frontier") || lower.includes("weak") || lower.includes("next")) {
        reply = `Your active growth frontier is "${selectedCapability.name}". While your baseline score started at ${selectedCapability.baselineScore}%, your recent practice has elevated it to ${selectedCapability.currentScore}%. Keep practicing deliberate drills to solidify the remaining competencies before advancing.`;
      } else if (lower.includes("consistency") || lower.includes("streak") || lower.includes("analytics")) {
        reply = `Your deliberate consistency is exceptional. You hold an active ${user.streak}-day uninterrupted streak with ${totalFocusHoursFormatted} cumulative hours of focused deep practice logged. Your 12-week activity map demonstrates disciplined regularity without burnout.`;
      } else {
        reply = `Looking at your personal growth map for ${currentSkillTrack}: you've validated ${completedTasksCount} of ${totalTasksCount} core sprint capabilities and maintain strong momentum toward "${user.primaryGoal}". Stay focused on practical artifacts rather than passive reading—that's what makes this growth tangible!`;
      }

      setSparkResponse(reply);
      setIsSparkLoading(false);
    }, 600);
  };

  // Topography SVG Calculations (5-Axis Radial Radar Canvas)
  const svgSize = 480;
  const cx = 240;
  const cy = 240;
  const maxRadius = 165;
  const numAxes = capabilityDimensions.length;

  const getAxisPoint = (index: number, score: number, customRadius?: number) => {
    const radius = customRadius !== undefined ? customRadius : (score / 100) * maxRadius;
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / numAxes;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      angle,
    };
  };

  // Polygon path points for current verified score
  const currentPolygonPoints = capabilityDimensions
    .map((cap, i) => {
      const pt = getAxisPoint(i, cap.currentScore);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  // Polygon path points for baseline starting score
  const baselinePolygonPoints = capabilityDimensions
    .map((cap, i) => {
      const pt = getAxisPoint(i, cap.baselineScore);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  // Polygon path points for target milestone benchmark
  const targetPolygonPoints = capabilityDimensions
    .map((cap, i) => {
      const pt = getAxisPoint(i, cap.targetScore);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  // Concentric contour rings at 25%, 50%, 75%, 100%
  const concentricLevels = [25, 50, 75, 100];

  return (
    <div className="w-full max-w-[1500px] mx-auto space-y-8 pb-16">
      {/* 1. EDITORIAL HEADER & HIGH-LEVEL PERSPECTIVE SWITCHER */}
      <section className="relative overflow-hidden rounded-[32px] border-[3px] border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft-lg p-6 sm:p-8 transition-colors">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
                Personal Growth Mirror
              </span>
              <span className="text-xs font-bold text-[#6A7282] dark:text-[#99A1AF] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#F46653]" />
                {currentSkillTrack}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] dark:text-[#FAFAF9] tracking-tighter leading-none">
              {user.name}&apos;s{" "}
              <span className="font-serif italic text-[#F46653] font-bold">
                Growth Journey
              </span>
            </h1>

            <p className="text-xs sm:text-sm font-medium text-[#4A5565] dark:text-[#D1D5DC] max-w-2xl leading-relaxed">
              An evidence-based overview of your development: what you can build today, the competencies you&apos;ve proven in practice, and your velocity toward your career milestones.
            </p>
          </div>

          {/* Quick Perspective Switcher */}
          <div className="flex items-center p-1.5 rounded-full bg-[#F2F0E9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 self-stretch sm:self-auto overflow-x-auto gap-1">
            {[
              { id: "panoramic", label: "Overview", icon: Layers },
              { id: "capabilities", label: "Capabilities", icon: ShieldCheck },
              { id: "goals", label: "Goals & Horizon", icon: Target },
              { id: "analytics", label: "Velocity & Analytics", icon: BarChart3 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activePerspective === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() =>
                    setActivePerspective(
                      tab.id as "panoramic" | "capabilities" | "goals" | "analytics",
                    )
                  }
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#1A1A1A] dark:bg-[#F46653] text-white shadow-xs"
                      : "text-[#4A5565] dark:text-[#99A1AF] hover:text-[#1A1A1A] dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Meaningful Holistic Growth Anchors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t-2 border-black/8 dark:border-white/10">
          <div className="p-5 rounded-3xl bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#D73525] dark:text-[#FFBAAB]">
              <span className="font-extrabold">Cumulative Deliberate Focus</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                {totalFocusHoursFormatted}
              </span>
              <span className="text-xs font-extrabold text-[#D73525] dark:text-[#FFBAAB]">
                Hours Logged
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC]">
              Deep, uninterrupted practice across verified exercises
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#ECFFF5] dark:bg-[#00B875]/12 border-2 border-[#00B875]/20 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#007438] dark:text-[#6EE7B7]">
              <span className="font-extrabold">Demonstrated Competencies</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                {capabilityDimensions.filter((c) => c.status === "solidified").length}
              </span>
              <span className="text-xs font-extrabold text-[#007438] dark:text-[#6EE7B7]">
                of {capabilityDimensions.length} Core Dimensions
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC]">
              Backed by working code, specs, and practical deliverables
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#AA6B00] dark:text-[#FEC96B]">
              <span className="font-extrabold">Unbroken Practice Flow</span>
              <Flame className="w-4 h-4" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#672C00] dark:text-[#FAFAF9]">
                {user.streak || 8}
              </span>
              <span className="text-xs font-extrabold text-[#AA6B00] dark:text-[#FEC96B]">
                Days Active Rhythm
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC]">
              Consistent daily deliberate rhythm without artificial pressure
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE HERO CENTRAL VISUALIZATION: THE KINETIC TOPOGRAPHY NEXUS */}
      {(activePerspective === "panoramic" || activePerspective === "capabilities") && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-[#F46653]" />
                <span>Kinetic Capability Nexus</span>
              </h2>
              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                An interconnected representation of your developing capabilities. Click any orbital node to inspect verified evidence.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#F46653]" />
                <span className="text-[#1A1A1A] dark:text-[#FAFAF9] font-bold">
                  Verified Mastery
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-1 border-t-2 border-dashed border-[#6A7282] dark:border-[#99A1AF]" />
                <span className="text-[#6A7282] dark:text-[#99A1AF] font-medium">
                  Milestone Benchmark
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-1 border-t-2 border-dotted border-[#D1D5DC] dark:border-[#364153]" />
                <span className="text-[#6A7282] dark:text-[#99A1AF] font-medium">
                  Baseline
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* The Topography Canvas (SVG) */}
            <div className="lg:col-span-7 rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 flex flex-col items-center justify-center relative min-h-[440px] transition-colors">
              <svg
                viewBox={`0 0 ${svgSize} ${svgSize}`}
                className="w-full max-w-[420px] h-auto select-none overflow-visible"
              >
                {/* Concentric Reference Rings */}
                {concentricLevels.map((level) => {
                  const ringRadius = (level / 100) * maxRadius;
                  const ringPoints = Array.from({ length: numAxes })
                    .map((_, i) => {
                      const pt = getAxisPoint(i, 0, ringRadius);
                      return `${pt.x},${pt.y}`;
                    })
                    .join(" ");

                  return (
                    <g key={level}>
                      <polygon
                        points={ringPoints}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        className="text-black/10 dark:text-white/10"
                      />
                      <text
                        x={cx + 6}
                        y={cy - ringRadius + 12}
                        className="text-[9px] font-bold fill-[#6A7282] dark:fill-[#99A1AF]"
                      >
                        {level}%
                      </text>
                    </g>
                  );
                })}

                {/* 5 Capability Radial Axis Lines */}
                {capabilityDimensions.map((cap, i) => {
                  const edgePt = getAxisPoint(i, 0, maxRadius);
                  const isSelected = cap.id === selectedCapabilityId;

                  return (
                    <g key={`axis-${cap.id}`}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={edgePt.x}
                        y2={edgePt.y}
                        stroke="currentColor"
                        strokeWidth={isSelected ? "2" : "1"}
                        className={
                          isSelected
                            ? "text-[#F46653]"
                            : "text-black/10 dark:text-white/10"
                        }
                      />
                    </g>
                  );
                })}

                {/* Baseline Polygon (Starting Point) */}
                <polygon
                  points={baselinePolygonPoints}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  className="text-[#D1D5DC] dark:text-[#364153]"
                />

                {/* Target Benchmark Horizon Polygon (Staff Benchmark) */}
                <polygon
                  points={targetPolygonPoints}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  className="text-[#6A7282] dark:text-[#99A1AF]"
                />

                {/* Current Validated Mastery Polygon */}
                <polygon
                  points={currentPolygonPoints}
                  fill="#F46653"
                  fillOpacity="0.16"
                  stroke="#F46653"
                  strokeWidth="2.5"
                  className="transition-all duration-300"
                />

                {/* Central Hub Disc */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="24"
                  fill="#FFFFFF"
                  stroke="#F46653"
                  strokeWidth="2.5"
                  className="dark:fill-[#1A1A1A]"
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  className="text-[12px] font-black fill-[#F46653]"
                >
                  {overallGrowthScore}%
                </text>

                {/* Orbital Capability Interactive Nodes */}
                {capabilityDimensions.map((cap, i) => {
                  const nodePt = getAxisPoint(i, cap.currentScore);
                  const labelPt = getAxisPoint(i, 0, maxRadius + 30);
                  const isSelected = cap.id === selectedCapabilityId;

                  return (
                    <g
                      key={`node-${cap.id}`}
                      className="cursor-pointer group"
                      onClick={() => setSelectedCapabilityId(cap.id)}
                    >
                      {cap.status === "active_frontier" && (
                        <circle
                          cx={nodePt.x}
                          cy={nodePt.y}
                          r={isSelected ? "14" : "10"}
                          fill="none"
                          stroke="#F46653"
                          strokeWidth="1.5"
                          opacity="0.5"
                          className="animate-ping"
                        />
                      )}

                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r={isSelected ? "9" : "6.5"}
                        fill={isSelected ? "#F46653" : "#FFFFFF"}
                        stroke="#F46653"
                        strokeWidth={isSelected ? "3" : "2"}
                        className="dark:fill-[#1A1A1A] transition-transform duration-150 group-hover:scale-125"
                      />

                      <text
                        x={labelPt.x}
                        y={labelPt.y}
                        textAnchor="middle"
                        className={`text-[10px] font-extrabold tracking-tight transition-colors ${
                          isSelected
                            ? "fill-[#F46653]"
                            : "fill-[#1A1A1A] dark:fill-[#FAFAF9]"
                        }`}
                      >
                        {cap.name.split(" ")[0]} ({cap.currentScore}%)
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="text-center pt-2">
                <span className="text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF]">
                  Center: Overall Verified Development Score ({overallGrowthScore}%)
                </span>
              </div>
            </div>

            {/* Capability Dossier (Selected Node Inspection) */}
            <div className="lg:col-span-5 rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {selectedCapability.name}
                  </h3>
                  <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] mt-1 leading-relaxed">
                    {selectedCapability.description}
                  </p>
                </div>

                {/* Score Breakdown Bar */}
                <div className="space-y-2 p-4 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                      Demonstrated Mastery
                    </span>
                    <span className="font-black text-[#F46653]">
                      {selectedCapability.currentScore}%
                    </span>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-[#F2F0E9] dark:bg-[#111111] overflow-hidden flex">
                    <div
                      className="h-full bg-[#F46653] transition-all duration-500 rounded-full"
                      style={{ width: `${selectedCapability.currentScore}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#6A7282] dark:text-[#99A1AF]">
                    <span>Baseline: {selectedCapability.baselineScore}%</span>
                    <span>Target: {selectedCapability.targetScore}%</span>
                  </div>
                </div>

                {/* Evidence Artifact Verification Link */}
                <div className="p-4 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono font-bold text-[#D73525] dark:text-[#FFBAAB]">
                      {selectedCapability.lastPracticedText}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#1A1A1A] dark:text-[#FAFAF9]">
                    {selectedCapability.evidenceArtifact}
                  </p>
                </div>
              </div>

              {/* Navigation CTA to Practice */}
              <button
                onClick={() => setActiveTab("dashboard")}
                className="duo-button-primary w-full py-3 px-5 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Execute Deliberate Drill for This Frontier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3. "AM I REACHING MY GOALS?" — STRATEGIC HORIZON & LIVE GOAL EDITOR */}
      {(activePerspective === "panoramic" || activePerspective === "goals") && (
        <section className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 sm:p-8 space-y-6 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#F46653]" />
                <h2 className="text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Goals & Strategic Horizon
                </h2>
              </div>
              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                Clear progress toward your declared aspirations and career milestone benchmarks.
              </p>
            </div>

            <button
              onClick={() => setIsEditingGoals(!isEditingGoals)}
              className="duo-button-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold cursor-pointer self-start sm:self-auto"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#F46653]" />
              <span>{isEditingGoals ? "Close Goal Editor" : "Edit Goals"}</span>
            </button>
          </div>

          {/* Inline Goal Editor Drawer */}
          <AnimatePresence>
            {isEditingGoals && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                className="p-5 rounded-3xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-[#FFD8CD] dark:border-[#F46653]/30 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="ds-eyebrow text-[#F46653] flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Update Your Personal Objectives</span>
                  </h4>
                  <button
                    onClick={() => setIsEditingGoals(false)}
                    className="text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#4A5565] dark:text-[#D1D5DC]">
                      Primary Personal Goal
                    </label>
                    <input
                      type="text"
                      value={goalInput}
                      onChange={(e) => setGoalInput(e.target.value)}
                      placeholder="e.g. Build resilient production software"
                      className="ds-input w-full px-3.5 py-2 text-xs font-medium"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#4A5565] dark:text-[#D1D5DC]">
                      Target Career Milestone
                    </label>
                    <input
                      type="text"
                      value={milestoneInput}
                      onChange={(e) => setMilestoneInput(e.target.value)}
                      placeholder="e.g. Staff Backend Architect"
                      className="ds-input w-full px-3.5 py-2 text-xs font-medium"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#4A5565] dark:text-[#D1D5DC]">
                      Daily Practice Commitment
                    </label>
                    <input
                      type="text"
                      value={dailyTimeInput}
                      onChange={(e) => setDailyTimeInput(e.target.value)}
                      placeholder="e.g. 20 mins / day"
                      className="ds-input w-full px-3.5 py-2 text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  {goalSaveSuccess && (
                    <span className="text-xs font-bold text-[#007438] dark:text-[#6EE7B7] flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Goals successfully updated!
                    </span>
                  )}
                  <button
                    onClick={handleSaveGoals}
                    className="duo-button-primary px-5 py-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Objectives</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Primary Goals Display Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-[#F2F0E9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 space-y-2">
              <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
                Current Primary Objective
              </span>
              <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                {user.primaryGoal || "Build resilient production software"}
              </h3>
              <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC]">
                Focus track: {currentSkillTrack} ({user.surveyData?.dailyTime || "20 mins / day"})
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 space-y-2">
              <span className="ds-eyebrow text-[10px] text-[#D73525] dark:text-[#FFBAAB]">
                Target Career Horizon
              </span>
              <h3 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                {user.careerMilestone || "Staff Backend & Distributed Systems Architect"}
              </h3>
              <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC]">
                Target Profession: {user.surveyData?.targetProfession || user.surveyData?.skill || "Systems Architect"}
              </p>
            </div>
          </div>

          {/* Stepped Milestones Progress Architecture */}
          <div className="space-y-3 pt-2">
            <h4 className="ds-eyebrow text-[#1A1A1A] dark:text-[#FAFAF9]">
              Developmental Milestone Path
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {milestoneTracks.map((ms) => {
                const isComplete = ms.status === "completed";
                const isInProgress = ms.status === "in_progress";

                return (
                  <div
                    key={ms.id}
                    className={`p-5 rounded-[24px] border-2 flex flex-col justify-between space-y-3 transition-colors ${
                      isComplete
                        ? "bg-[#ECFFF5] dark:bg-[#00B875]/12 border-[#00B875]/30"
                        : isInProgress
                        ? "bg-white dark:bg-[#1A1A1A] border-[#F46653] shadow-soft"
                        : "bg-[#FAFAF9] dark:bg-[#222222] border-black/10 dark:border-white/10 opacity-75"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] text-xs font-black flex items-center justify-center border border-[#FFD8CD] dark:border-[#F46653]/30">
                          {ms.stageNumber}
                        </span>

                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            isComplete
                              ? "text-[#007438] dark:text-[#6EE7B7]"
                              : isInProgress
                              ? "text-[#F46653]"
                              : "text-[#6A7282] dark:text-[#99A1AF]"
                          }`}
                        >
                          {isComplete
                            ? "Completed"
                            : isInProgress
                            ? "Active Stage"
                            : "Upcoming"}
                        </span>
                      </div>

                      <h5 className="text-xs sm:text-sm font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9] leading-snug">
                        {ms.title}
                      </h5>

                      <p className="text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF] leading-relaxed">
                        {ms.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2.5 border-t border-black/8 dark:border-white/10">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-[#6A7282] dark:text-[#99A1AF]">
                          Deliverable:
                        </span>
                        <span className="font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                          {ms.progressPercent}%
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-[#F46653] truncate">
                        {ms.deliverable}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. PRACTICE RHYTHM & GROWTH VELOCITY (CALENDAR + SIDE PANEL) */}
      {(activePerspective === "panoramic" || activePerspective === "analytics") && (
        <section className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 sm:p-8 space-y-6 transition-colors">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-black/8 dark:border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#F46653]" />
                <h2 className="text-xl font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Growth Velocity & Practice Rhythm
                </h2>
              </div>
              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-0.5">
                Deliberate focus cadence, drill completions, and momentum across your practice calendar.
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-[#F2F0E9] dark:bg-[#222222] p-1 rounded-full border-2 border-black/8 dark:border-white/10">
                <button
                  onClick={() => setVelocityViewMode("calendar")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                    velocityViewMode === "calendar"
                      ? "bg-[#1A1A1A] dark:bg-[#F46653] text-white shadow-xs"
                      : "text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#1A1A1A] dark:hover:text-white"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Calendar View</span>
                </button>
                <button
                  onClick={() => setVelocityViewMode("grid")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
                    velocityViewMode === "grid"
                      ? "bg-[#1A1A1A] dark:bg-[#F46653] text-white shadow-xs"
                      : "text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#1A1A1A] dark:hover:text-white"
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>12-Week Grid</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">
              {velocityViewMode === "calendar" ? (
                <div className="p-4 sm:p-5 rounded-3xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base sm:text-lg font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {monthlyCalendarData.monthLabel}
                      </span>
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#D73525] dark:text-[#FFBAAB] border border-[#FFD8CD] dark:border-[#F46653]/30">
                        {monthlyCalendarData.monthActiveDays} active days • {monthlyCalendarData.monthTotalHours} hrs
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setCalendarMonthOffset((prev) => prev - 1)}
                        className="p-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] hover:border-[#F46653] text-[#1A1A1A] dark:text-[#FAFAF9] transition-colors cursor-pointer"
                        title="Previous Month"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setCalendarMonthOffset(0)}
                        disabled={calendarMonthOffset === 0}
                        className={`px-3 py-1 rounded-full text-xs font-extrabold border-2 border-black/10 dark:border-white/10 transition-colors ${
                          calendarMonthOffset === 0
                            ? "bg-white dark:bg-[#1A1A1A] text-[#99A1AF] cursor-not-allowed"
                            : "bg-white dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] cursor-pointer"
                        }`}
                      >
                        Today
                      </button>
                      <button
                        onClick={() => setCalendarMonthOffset((prev) => prev + 1)}
                        disabled={calendarMonthOffset >= 0}
                        className={`p-1.5 rounded-full border-2 border-black/10 dark:border-white/10 transition-colors ${
                          calendarMonthOffset >= 0
                            ? "bg-white dark:bg-[#1A1A1A] text-[#99A1AF] cursor-not-allowed"
                            : "bg-white dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] cursor-pointer"
                        }`}
                        title="Next Month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Day of Week Headers */}
                  <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span
                        key={d}
                        className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF] uppercase tracking-wider py-1"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Calendar Day Tiles Grid */}
                  <div className="grid grid-cols-7 gap-1 sm:gap-2">
                    {monthlyCalendarData.cells.map((cell, idx) => {
                      if (cell.dayNum === null) {
                        return (
                          <div
                            key={idx}
                            className="min-h-[58px] sm:min-h-[66px] rounded-2xl bg-transparent"
                          />
                        );
                      }

                      const data = cell.data;
                      const hasActivity = data && data.activeMinutes > 0;
                      const isSelected = activeInspectedDay?.date === cell.dateStr;
                      const intensity = data?.intensity || 0;

                      let cellStyle = "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#6A7282] dark:text-[#99A1AF]";
                      if (hasActivity) {
                        if (intensity === 1) {
                          cellStyle = "bg-[#FFECE6] dark:bg-[#F46653]/18 border-[#FFD8CD] dark:border-[#F46653]/30 text-[#1A1A1A] dark:text-[#FAFAF9]";
                        } else if (intensity === 2) {
                          cellStyle = "bg-[#FFBAAB] dark:bg-[#F46653]/45 border-[#F46653]/60 text-[#1A1A1A] dark:text-white";
                        } else if (intensity >= 3) {
                          cellStyle = "bg-[#F46653] border-[#D73525] text-white";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => data && setSelectedActivityDay(data)}
                          className={`min-h-[58px] sm:min-h-[66px] p-2 rounded-2xl border-2 flex flex-col justify-between text-left transition-all cursor-pointer group relative ${cellStyle} ${
                            isSelected
                              ? "ring-2 ring-[#1A1A1A] dark:ring-[#FAFAF9] shadow-md scale-[1.02] z-10"
                              : "hover:border-[#F46653] hover:shadow-xs"
                          }`}
                        >
                          <div className="w-full flex items-center justify-between">
                            <span
                              className={`text-xs font-extrabold ${
                                cell.isToday
                                  ? "w-5 h-5 rounded-full bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] flex items-center justify-center -ml-0.5 -mt-0.5 shadow-xs"
                                  : ""
                              }`}
                            >
                              {cell.dayNum}
                            </span>
                            {cell.isToday && (
                              <span className="text-[9px] font-black uppercase tracking-tight hidden sm:inline">
                                Today
                              </span>
                            )}
                            {data && data.drillsCount > 0 && !cell.isToday && (
                              <span className={`w-1.5 h-1.5 rounded-full ${intensity >= 3 ? "bg-white" : "bg-[#F46653]"}`} />
                            )}
                          </div>

                          <div className="w-full mt-1">
                            {hasActivity ? (
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[10px] sm:text-[11px] font-extrabold leading-none">
                                  {data.activeMinutes}m
                                </span>
                                {data.drillsCount > 0 && (
                                  <span className="text-[9px] font-bold opacity-85 leading-none">
                                    {data.drillsCount}d
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-[9px] opacity-40 font-medium">
                                Rest
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Calendar Footer / Legend */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t-2 border-black/8 dark:border-white/10 text-xs">
                    <div className="flex items-center gap-1.5 text-[#6A7282] dark:text-[#99A1AF] font-medium">
                      <Info className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
                      <span>Select any date to inspect practice depth & verified drills</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[#6A7282] dark:text-[#99A1AF]">
                      <span>Less</span>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-xs bg-white dark:bg-[#1A1A1A] border border-black/15 dark:border-white/15" title="Rest Day (0m)" />
                        <div className="w-3 h-3 rounded-xs bg-[#FFECE6] border border-[#FFD8CD]" title="Light Focus (1-20m)" />
                        <div className="w-3 h-3 rounded-xs bg-[#FFBAAB] border border-[#F46653]/60" title="Target Rhythm (21-40m)" />
                        <div className="w-3 h-3 rounded-xs bg-[#F46653]" title="Deep Deliberate Depth (40m+)" />
                      </div>
                      <span>More Deliberate Depth</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* 12-Week Panoramic Grid View */
                <div className="p-4 sm:p-5 rounded-3xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#6A7282] dark:text-[#99A1AF]">
                    <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">12-Week Panoramic Matrix</span>
                    <span className="font-mono font-bold">84-Day Focus History</span>
                  </div>
                  <div className="overflow-x-auto pb-2">
                    <div className="flex gap-1.5 min-w-[620px]">
                      {Array.from({ length: 12 }).map((_, weekIdx) => {
                        const weekDays = activityDays.slice(weekIdx * 7, weekIdx * 7 + 7);
                        return (
                          <div key={weekIdx} className="flex-1 flex flex-col gap-1.5">
                            {weekDays.map((day) => {
                              const isSelected = activeInspectedDay?.date === day.date;
                              const intensity = day.intensity;

                              let bgClass = "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10";
                              if (intensity === 1) bgClass = "bg-[#FFECE6] dark:bg-[#F46653]/25 border-[#FFD8CD]";
                              else if (intensity === 2) bgClass = "bg-[#FFBAAB] dark:bg-[#F46653]/60 border-[#F46653]/50";
                              else if (intensity >= 3) bgClass = "bg-[#F46653] border-[#D73525]";

                              return (
                                <div
                                  key={day.date}
                                  onClick={() => setSelectedActivityDay(day)}
                                  title={`${day.date}: ${day.activeMinutes} mins focus, ${day.drillsCount} drill(s)`}
                                  className={`w-full h-4 rounded-xs border transition-all cursor-pointer hover:scale-110 ${bgClass} ${
                                    isSelected ? "ring-2 ring-[#1A1A1A] dark:ring-white" : ""
                                  }`}
                                />
                              );
                            })}
                            <span className="text-[9px] text-center font-bold text-[#6A7282] dark:text-[#99A1AF]">
                              W{weekIdx + 1}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDE PANEL */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-4">
              {/* 1. Selected Day Inspector Card */}
              <div className="p-5 rounded-3xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/10 dark:border-white/10 space-y-3.5 shadow-soft relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/15 text-[#F46653] border border-[#FFD8CD] dark:border-[#F46653]/30 flex items-center justify-center font-bold shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="ds-eyebrow text-[9.5px] text-[#6A7282] dark:text-[#99A1AF] block">
                        Practice Session Detail
                      </span>
                      <h3 className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                        {formatFullDate(activeInspectedDay.date)}
                      </h3>
                    </div>
                  </div>

                  {activeInspectedDay.activeMinutes > 0 ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25 flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      Active
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#6A7282] dark:text-[#99A1AF] shrink-0">
                      Rest Day
                    </span>
                  )}
                </div>

                {/* Day Metrics Mini Grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-3 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10">
                    <span className="text-[10px] font-bold text-[#6A7282] dark:text-[#99A1AF] block">
                      Focus Time
                    </span>
                    <span className="text-base font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
                      {activeInspectedDay.activeMinutes} mins
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10">
                    <span className="text-[10px] font-bold text-[#6A7282] dark:text-[#99A1AF] block">
                      Drills Executed
                    </span>
                    <span className="text-base font-black text-[#F46653]">
                      {activeInspectedDay.drillsCount} drill{activeInspectedDay.drillsCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                  {activeInspectedDay.activeMinutes >= 40
                    ? "Deep deliberate practice session completed. Verified output generated and rubric benchmark satisfied."
                    : activeInspectedDay.activeMinutes > 0
                    ? "Target rhythm maintained. Consistent daily cadence compounds faster than intermittent cramming."
                    : "Scheduled cognitive recovery day. Rest promotes structural neural consolidation for complex skills."}
                </p>
              </div>

              {/* 2. Meaningful Analytical Comparisons (Side Stack) */}
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/12 border-2 border-[#00B875]/20 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-[#007438] dark:text-[#6EE7B7] uppercase tracking-wider">
                      Weekly Momentum Comparison
                    </span>
                    <span className="text-sm font-black text-[#007438] dark:text-[#6EE7B7]">
                      +34%
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                    Higher retention through uninterrupted daily drill cadence vs. prior month.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-[#AA6B00] dark:text-[#FEC96B] uppercase tracking-wider">
                      Practice Consistency Index
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-black text-[#672C00] dark:text-[#FAFAF9]">
                        88%
                      </span>
                      <span className="text-[10px] font-extrabold text-[#AA6B00] dark:text-[#FEC96B] flex items-center gap-0.5">
                        <Flame className="w-3 h-3" />
                        {user.streak || 5}d
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                    Active 6 out of 7 days average without burn-out spikes across calendar weeks.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/12 border-2 border-[#FFD8CD] dark:border-[#F46653]/25 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-[#D73525] dark:text-[#FFBAAB] uppercase tracking-wider">
                      First-Pass Accuracy
                    </span>
                    <span className="text-sm font-black text-[#F46653]">
                      92%
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#4A5565] dark:text-[#D1D5DC] leading-relaxed">
                    Submissions passing automated rubric verifications on initial run.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. SPARK AI COMPANION GROWTH DIALOGUE */}
      <section className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] shadow-soft p-6 sm:p-8 space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F46653] flex items-center justify-center text-white shadow-xs">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                Reflect on Your Growth with Spark
              </h3>
              <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                Get personalized analysis on your capability frontier, velocity, and distance to your target milestone.
              </p>
            </div>
          </div>

          <button
            onClick={() => setMascotOpen(true)}
            className="text-xs text-[#F46653] hover:text-[#D73525] font-extrabold hover:underline hidden sm:block cursor-pointer"
          >
            Open Spark Companion Chat
          </button>
        </div>

        {/* Quick Conversation Starters */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            "How close am I to reaching my goal of Staff Architect?",
            "What is my active growth frontier right now?",
            "How consistent has my deliberate practice been over the last month?",
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSparkQuery(prompt);
                handleSparkInquiry(prompt);
              }}
              className="px-3.5 py-2 rounded-full border-2 border-black/10 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] text-xs font-bold hover:border-[#F46653] transition-colors cursor-pointer text-left"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Conversation Input */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={sparkQuery}
            onChange={(e) => setSparkQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSparkInquiry();
              }
            }}
            placeholder="Ask Spark about your progress, capabilities, or next milestone..."
            className="ds-input flex-1 px-4 py-2.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder:text-[#99A1AF]"
          />

          <button
            onClick={() => handleSparkInquiry()}
            disabled={!sparkQuery.trim() || isSparkLoading}
            className="duo-button-primary px-5 py-2.5 disabled:opacity-40 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            {isSparkLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>Ask Spark</span>
          </button>
        </div>

        {/* Spark's Response Display */}
        {sparkResponse && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 text-xs font-medium text-[#441600] dark:text-[#FAFAF9] leading-relaxed space-y-2 whitespace-pre-line"
          >
            <div className="flex items-center gap-1.5 font-extrabold text-[#AA6B00] dark:text-[#FEC96B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Spark&apos;s Growth Reflection</span>
            </div>
            <p>{sparkResponse}</p>
          </motion.div>
        )}
      </section>
    </div>
  );
};
