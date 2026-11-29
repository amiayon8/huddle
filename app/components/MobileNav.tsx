"use client";

import React from "react";
import {
  Compass,
  Flame,
  Map as MapIcon,
  Users,
  Globe,
  User as UserIcon,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { ActiveTab } from "../types/huddle";

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab } = useHuddle();

  const navigationItems: {
    id: ActiveTab;
    label: string;
    icon: React.ElementType;
  }[] = [
    { id: "dashboard", label: "Sprint", icon: Flame },
    { id: "growth_map", label: "Growth", icon: MapIcon },
    { id: "squad", label: "Squad", icon: Users },
    { id: "community", label: "Forum", icon: Globe },
    { id: "profile", label: "Profile", icon: UserIcon },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t-2 border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-xl px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-colors">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            (item.id === "dashboard" &&
              (activeTab === "dashboard" ||
                activeTab === "sprint" ||
                activeTab === "overview")) ||
            (item.id === "growth_map" &&
              (activeTab === "growth_map" || activeTab === "journey")) ||
            (item.id === "squad" && activeTab === "squad") ||
            (item.id === "community" &&
              (activeTab === "community" || activeTab === "macro_squad")) ||
            (item.id === "profile" && activeTab === "profile");

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? "bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#2BA29D] font-extrabold"
                  : "text-[#6A7282] dark:text-[#99A1AF] hover:text-[#1A1A1A] dark:hover:text-[#FAFAF9]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[11px] mt-1 leading-none font-bold tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
