"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Target,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Grid,
  Zap,
} from "lucide-react";
import { UserActivityDay, fetchUserActivityDays } from "../lib/supabase";
import { useHuddle } from "../context/HuddleContext";

export interface ActivityCalendarProps {
  userId?: string;
  activityDays?: UserActivityDay[];
  userName?: string;
  isOwnProfile?: boolean;
}

export const ActivityCalendar: React.FC<ActivityCalendarProps> = ({
  userId,
  activityDays: initialDays,
  userName = "Engineer",
  isOwnProfile = false,
}) => {
  const { secondsFocusedToday, user } = useHuddle();
  const [days, setDays] = useState<UserActivityDay[]>(initialDays || []);
  const [loading, setLoading] = useState<boolean>(!initialDays);
  const [selectedDay, setSelectedDay] = useState<UserActivityDay | null>(null);
  const [viewMode, setViewMode] = useState<"heatmap" | "monthly">("heatmap");
  const [monthOffset, setMonthOffset] = useState<number>(0);

  useEffect(() => {
    if (initialDays && initialDays.length > 0) {
      setDays(initialDays);
      setLoading(false);
      return;
    }

    const targetId = userId || user.id;
    if (!targetId) return;

    let isMounted = true;
    setLoading(true);
    fetchUserActivityDays(targetId, 84)
      .then((res) => {
        if (isMounted) {
          setDays(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load activity days:", err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userId, user.id, initialDays]);

  const processedDays = useMemo(() => {
    if (!days || days.length === 0) return [];
    if (!isOwnProfile) return days;

    const todayStr = new Date().toISOString().split("T")[0];
    const liveMinutesToday = Math.round(secondsFocusedToday / 60);

    return days.map((day) => {
      if (day.date === todayStr) {
        const updatedMinutes = Math.max(day.activeMinutes, liveMinutesToday);
        let intensity: 0 | 1 | 2 | 3 | 4 = 0;
        if (updatedMinutes >= 60) intensity = 4;
        else if (updatedMinutes >= 40) intensity = 3;
        else if (updatedMinutes >= 20) intensity = 2;
        else if (updatedMinutes > 0) intensity = 1;

        return {
          ...day,
          activeMinutes: updatedMinutes,
          drillsCount: Math.max(day.drillsCount, updatedMinutes > 0 ? 1 : 0),
          intensity,
        };
      }
      return day;
    });
  }, [days, isOwnProfile, secondsFocusedToday]);

  const stats = useMemo(() => {
    if (!processedDays || processedDays.length === 0) {
      return {
        totalMinutes: 0,
        totalHours: "0.0",
        activeDaysCount: 0,
        activeDaysRatio: "0%",
        currentStreak: 0,
        bestDayMinutes: 0,
        bestDayDate: null as string | null,
        totalDrills: 0,
      };
    }

    let totalMins = 0;
    let activeCount = 0;
    let bestMins = 0;
    let bestDate: string | null = null;
    let totalDrills = 0;

    processedDays.forEach((d) => {
      totalMins += d.activeMinutes;
      if (d.activeMinutes > 0) activeCount++;
      if (d.activeMinutes > bestMins) {
        bestMins = d.activeMinutes;
        bestDate = d.date;
      }
      totalDrills += d.drillsCount;
    });

    let streak = 0;
    for (let i = processedDays.length - 1; i >= 0; i--) {
      if (processedDays[i].activeMinutes > 0) {
        streak++;
      } else {
        if (i === processedDays.length - 1) continue;
        break;
      }
    }

    const ratio = Math.round(
      (activeCount / Math.max(1, processedDays.length)) * 100,
    );

    return {
      totalMinutes: totalMins,
      totalHours: (totalMins / 60).toFixed(1),
      activeDaysCount: activeCount,
      activeDaysRatio: `${ratio}%`,
      currentStreak: streak,
      bestDayMinutes: bestMins,
      bestDayDate: bestDate,
      totalDrills,
    };
  }, [processedDays]);

  const activeSelected =
    selectedDay ||
    (processedDays.length > 0 ? processedDays[processedDays.length - 1] : null);

  const heatmapWeeks = useMemo(() => {
    if (!processedDays || processedDays.length === 0) return [];

    const weeks: UserActivityDay[][] = [];
    let currentWeek: UserActivityDay[] = [];

    const firstDate = new Date(processedDays[0].date);
    const startDayOfWeek = (firstDate.getDay() + 6) % 7;

    for (let i = 0; i < startDayOfWeek; i++) {
      currentWeek.push({
        date: `pad-${i}`,
        activeMinutes: -1,
        drillsCount: 0,
        intensity: 0,
      });
    }

    processedDays.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      weeks.push(currentWeek);
    }

    return weeks;
  }, [processedDays]);

  const monthLabels = useMemo(() => {
    if (heatmapWeeks.length === 0) return [];
    const labels: { label: string; weekIndex: number }[] = [];
    let lastMonth = "";

    heatmapWeeks.forEach((week, wIdx) => {
      const validDay = week.find((d) => d.activeMinutes >= 0);
      if (validDay) {
        const d = new Date(validDay.date);
        const m = d.toLocaleDateString("en-US", { month: "short" });
        if (m !== lastMonth) {
          labels.push({ label: m, weekIndex: wIdx });
          lastMonth = m;
        }
      }
    });

    return labels;
  }, [heatmapWeeks]);

  const targetMonthDate = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + monthOffset);
    return d;
  }, [monthOffset]);

  const monthlyCalendarData = useMemo(() => {
    const year = targetMonthDate.getFullYear();
    const month = targetMonthDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const dayMap = new Map<string, UserActivityDay>();
    processedDays.forEach((d) => dayMap.set(d.date, d));

    const leadingBlanks = (firstDay.getDay() + 6) % 7;
    const cells: {
      dateStr: string;
      dayNum: number | null;
      data?: UserActivityDay;
    }[] = [];

    for (let i = 0; i < leadingBlanks; i++) {
      cells.push({ dateStr: `blank-start-${i}`, dayNum: null });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const monthStr = String(month + 1).padStart(2, "0");
      const dayStr = String(d).padStart(2, "0");
      const fullDateStr = `${year}-${monthStr}-${dayStr}`;
      cells.push({
        dateStr: fullDateStr,
        dayNum: d,
        data: dayMap.get(fullDateStr),
      });
    }

    return {
      monthLabel: firstDay.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      cells,
    };
  }, [targetMonthDate, processedDays]);

  const getCellColorClass = (intensity: number, isPad: boolean) => {
    if (isPad) return "invisible";
    switch (intensity) {
      case 1:
        return "bg-[#E1FFDA] dark:bg-[#00B875]/20 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/30";
      case 2:
        return "bg-[#85ECA4] dark:bg-[#00B875]/45 text-[#005528] dark:text-white border border-[#00B875]/50";
      case 3:
        return "bg-[#00B875] text-white border border-[#009656] shadow-2xs";
      case 4:
        return "bg-[#009656] text-white border border-[#007438] ring-1 ring-[#00B875]/35";
      case 0:
      default:
        return "bg-[#FAFAF9] dark:bg-[#222222] border border-black/8 dark:border-white/10 text-transparent";
    }
  };

  const formatMinutes = (mins: number) => {
    if (mins <= 0) return "0 mins";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  };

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

  if (loading) {
    return (
      <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-6 space-y-4 animate-pulse">
        <div className="h-6 w-48 bg-[#F2F0E9] dark:bg-[#222222] rounded-md" />
        <div className="h-28 bg-[#FAFAF9] dark:bg-[#222222] rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="rounded-[28px] border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] p-5 sm:p-6 space-y-5 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-black/8 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] border border-[#00B875]/25 flex items-center justify-center">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Active Focus & Practice Calendar
            </h2>
          </div>
          <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] mt-1">
            Verified deliberate engineering focus and drills logged over the
            last 12 weeks.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-full bg-[#F2F0E9] dark:bg-[#222222] border border-black/8 dark:border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setViewMode("heatmap")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              viewMode === "heatmap"
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                : "text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#1A1A1A] dark:hover:text-white"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>12-Week Grid</span>
          </button>
          <button
            onClick={() => setViewMode("monthly")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
              viewMode === "monthly"
                ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white shadow-xs"
                : "text-[#4A5565] dark:text-[#D1D5DC] hover:text-[#1A1A1A] dark:hover:text-white"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Monthly View</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-[#ECFFF5] dark:bg-[#00B875]/12 border-2 border-[#00B875]/20 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#1A1A1A] text-[#00B875] flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
              {stats.totalHours} hrs
            </div>
            <div className="text-[11px] text-[#007438] dark:text-[#6EE7B7] font-bold">
              Total Focus
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#EEF8F7] dark:bg-[#2BA29D]/12 border-2 border-[#C5E3E3] dark:border-[#2BA29D]/25 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#1A1A1A] text-[#2BA29D] flex items-center justify-center shrink-0">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
              {stats.activeDaysCount} Days ({stats.activeDaysRatio})
            </div>
            <div className="text-[11px] text-[#1D7F7B] dark:text-[#8FD0CC] font-bold">
              Active Consistency
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FFFAE9] dark:bg-[#EBAB23]/12 border-2 border-[#FFE2A9] dark:border-[#EBAB23]/25 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#1A1A1A] flex items-center justify-center shrink-0">
            <img
              src="/icons/meteor-svgrepo-com.svg"
              alt="Streak"
              className="w-4 h-4 object-contain"
            />
          </div>
          <div>
            <div className="text-sm font-black text-[#672C00] dark:text-[#FAFAF9]">
              {stats.currentStreak} Days
            </div>
            <div className="text-[11px] text-[#AA6B00] dark:text-[#FEC96B] font-bold">
              Current Streak
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#EDFEFF] dark:bg-[#2CC8FF]/12 border-2 border-[#DEFAFF] dark:border-[#2CC8FF]/25 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#1A1A1A] text-[#0088C5] dark:text-[#2CC8FF] flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
              {formatMinutes(stats.bestDayMinutes)}
            </div>
            <div className="text-[11px] text-[#0088C5] dark:text-[#2CC8FF] font-bold">
              Best Day Record
            </div>
          </div>
        </div>
      </div>

      {viewMode === "heatmap" ? (
        <div className="space-y-3">
          <div className="overflow-x-auto pb-2 pt-1 hide-scrollbar">
            <div className="min-w-[640px] space-y-1.5">
              <div className="flex text-[11px] text-[#6A7282] dark:text-[#99A1AF] font-bold pl-8 relative h-4">
                {monthLabels.map((m, idx) => (
                  <span
                    key={idx}
                    className="absolute"
                    style={{ left: `${m.weekIndex * 15 + 32}px` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex gap-2 items-start">
                <div className="flex flex-col justify-between text-[10px] text-[#6A7282] dark:text-[#99A1AF] font-bold h-[105px] pr-1 py-0.5 select-none shrink-0">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                  <span>Sun</span>
                </div>

                <div className="flex gap-1.5">
                  {heatmapWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1.5">
                      {week.map((day, dIdx) => {
                        const isPad = day.activeMinutes < 0;
                        const isSelected = activeSelected?.date === day.date;

                        return (
                          <button
                            key={dIdx}
                            disabled={isPad}
                            onClick={() => !isPad && setSelectedDay(day)}
                            onMouseEnter={() => !isPad && setSelectedDay(day)}
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[4px] transition-all cursor-pointer ${getCellColorClass(
                              day.intensity,
                              isPad,
                            )} ${
                              isSelected
                                ? "ring-2 ring-[#2BA29D] scale-125 z-10"
                                : "hover:scale-115 hover:z-10"
                            }`}
                            title={
                              isPad
                                ? ""
                                : `${day.date}: ${formatMinutes(day.activeMinutes)} (${day.drillsCount} drills)`
                            }
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t-2 border-black/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {activeSelected ? (
              <div className="flex items-center gap-2.5 text-xs text-[#1A1A1A] dark:text-[#FAFAF9] animate-in fade-in">
                <span className="font-extrabold">
                  {formatFullDate(activeSelected.date)}:
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7] font-extrabold border border-[#00B875]/25">
                  {formatMinutes(activeSelected.activeMinutes)} active focus
                </span>
                {activeSelected.drillsCount > 0 && (
                  <span className="font-medium text-[#6A7282] dark:text-[#99A1AF]">
                    • {activeSelected.drillsCount} drill
                    {activeSelected.drillsCount > 1 ? "s" : ""} completed
                  </span>
                )}
              </div>
            ) : (
              <div className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
                Hover over any day cell to inspect active time.
              </div>
            )}

            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6A7282] dark:text-[#99A1AF] self-end sm:self-auto">
              <span>Less</span>
              <span className="w-3 h-3 rounded-[3px] bg-[#FAFAF9] dark:bg-[#222222] border border-black/15 dark:border-white/15" />
              <span className="w-3 h-3 rounded-[3px] bg-[#E1FFDA] border border-[#00B875]/30" />
              <span className="w-3 h-3 rounded-[3px] bg-[#85ECA4] border border-[#00B875]/50" />
              <span className="w-3 h-3 rounded-[3px] bg-[#00B875] border border-[#009656]" />
              <span className="w-3 h-3 rounded-[3px] bg-[#009656] border border-[#007438]" />
              <span>More</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-black text-sm text-[#1A1A1A] dark:text-[#FAFAF9]">
              {monthlyCalendarData.monthLabel}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMonthOffset((prev) => prev - 1)}
                className="p-1.5 rounded-full border-2 border-black/10 dark:border-white/10 hover:border-[#2BA29D] text-[#1A1A1A] dark:text-[#FAFAF9] cursor-pointer"
                title="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMonthOffset(0)}
                disabled={monthOffset === 0}
                className={`px-3 py-1 rounded-full text-xs font-extrabold border-2 border-black/10 dark:border-white/10 ${
                  monthOffset === 0
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:border-[#2BA29D] cursor-pointer text-[#1A1A1A] dark:text-[#FAFAF9]"
                }`}
              >
                Current
              </button>
              <button
                onClick={() => setMonthOffset((prev) => prev + 1)}
                disabled={monthOffset >= 0}
                className={`p-1.5 rounded-full border-2 border-black/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9] ${
                  monthOffset >= 0
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:border-[#2BA29D] cursor-pointer"
                }`}
                title="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span
                key={d}
                className="text-[11px] font-bold text-[#6A7282] dark:text-[#99A1AF] py-1"
              >
                {d}
              </span>
            ))}

            {monthlyCalendarData.cells.map((cell, idx) => {
              if (cell.dayNum === null) {
                return (
                  <div
                    key={idx}
                    className="h-14 rounded-2xl bg-[#FAFAF9]/60 dark:bg-[#222222]/40"
                  />
                );
              }

              const data = cell.data;
              const hasActivity = data && data.activeMinutes > 0;
              const isSelected = activeSelected?.date === cell.dateStr;

              return (
                <button
                  key={idx}
                  onClick={() => data && setSelectedDay(data)}
                  className={`h-14 p-1.5 rounded-2xl border-2 flex flex-col justify-between items-start text-left transition-all cursor-pointer ${
                    hasActivity
                      ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 border-[#00B875]/30 hover:border-[#00B875]"
                      : "bg-white dark:bg-[#222222] border-black/10 dark:border-white/10 hover:border-[#2BA29D]"
                  } ${isSelected ? "ring-2 ring-[#2BA29D] shadow-xs" : ""}`}
                >
                  <span
                    className={`text-[11px] font-extrabold ${
                      hasActivity
                        ? "text-[#007438] dark:text-[#6EE7B7]"
                        : "text-[#6A7282] dark:text-[#99A1AF]"
                    }`}
                  >
                    {cell.dayNum}
                  </span>

                  {hasActivity ? (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white/80 dark:bg-[#1A1A1A] text-[#007438] dark:text-[#6EE7B7]">
                      {formatMinutes(data.activeMinutes)}
                    </span>
                  ) : (
                    <span className="text-[9.5px] opacity-40">
                      Rest
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeSelected && (
            <div className="p-3.5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] border-2 border-black/8 dark:border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#00B875]" />
                <span className="font-extrabold text-[#1A1A1A] dark:text-[#FAFAF9]">
                  {formatFullDate(activeSelected.date)}:
                </span>
                <span className="font-medium text-[#6A7282] dark:text-[#99A1AF]">
                  {formatMinutes(activeSelected.activeMinutes)} active focus
                  time logged
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-[#1A1A1A] text-[11px] font-bold text-[#1A1A1A] dark:text-[#FAFAF9] border border-black/10 dark:border-white/10">
                {activeSelected.drillsCount} deliberate drill
                {activeSelected.drillsCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
