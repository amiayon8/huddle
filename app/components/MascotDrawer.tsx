"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  Plus,
  History,
  MessageSquare,
  Trash2,
  Clock,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { useHuddle } from "../context/HuddleContext";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { SparkChatMessage, SparkChatSession } from "../types/huddle";
import { addMascotMessageToDb } from "../lib/supabase";

export const MascotDrawer: React.FC = () => {
  const { mascotOpen, setMascotOpen, sprint, reshuffleSprint, user } =
    useHuddle();

  const [chatInput, setChatInput] = useState("");
  const [currentMascotEmotion, setCurrentMascotEmotion] =
    useState<string>("idle");
  const [isThinking, setIsThinking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [sessions, setSessions] = useState<SparkChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const mascotMap: Record<string, string> = {
    idle: "/mascot_idle.svg",
    encouragement: "/mascot_encouragement.svg",
    thinking: "/mascot_thinking.svg",
    deep_thinking: "/mascot_deep_thinking.svg",
    planning: "/mascot_planning.svg",
    success: "/mascot_success.svg",
    error: "/mascot_error.svg",
  };

  const getStorageKey = () => `huddle_spark_sessions_${user.id || "user-1"}`;

  const createDefaultMessages = (): SparkChatMessage[] => {
    const skill = sprint?.skillTitle || "System Architecture";
    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    return [
      {
        id: `msg-${Date.now()}-1`,
        sender: "spark",
        text: `Hi ${user.name || "there"}! I'm Spark - your AI Companion for **${skill}**.\n\nWhether you need task-specific instructions broken down step by step, help verifying your progress, or advice on your long-term Growth Map, I am right here by your side. What can we tackle today?`,
        mascotSvg: "/mascot_idle.svg",
        timestamp: currentTime,
      },
    ];
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storageKey = getStorageKey();
      try {
        const saved =
          localStorage.getItem(storageKey) ||
          localStorage.getItem(`huddle_spark_sessions_${user.id || "user-1"}`);
        if (saved) {
          const parsed: SparkChatSession[] = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSessions(parsed);
            setCurrentSessionId(parsed[0].id);
            return;
          }
        }
      } catch (e) {
        console.error(e);
      }

      const initialSession: SparkChatSession = {
        id: `sess-${Date.now()}`,
        title: `Topic: ${sprint.skillTitle}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: createDefaultMessages(),
        skillFocus: sprint.skillTitle,
      };

      setSessions([initialSession]);
      setCurrentSessionId(initialSession.id);
      try {
        localStorage.setItem(storageKey, JSON.stringify([initialSession]));
      } catch (e) {
        console.error(e);
      }
    }
  }, [user.id]);

  const saveSessions = (updated: SparkChatSession[]) => {
    setSessions(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(getStorageKey(), JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const activeSession =
    sessions.find((s) => s.id === currentSessionId) || sessions[0];
  const messages = activeSession?.messages || [];

  useEffect(() => {
    if (mascotOpen && !showHistory) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, mascotOpen, isThinking, showHistory]);

  const handleStartNewChat = () => {
    const newSession: SparkChatSession = {
      id: `sess-${Date.now()}`,
      title: `Topic: ${sprint.skillTitle}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: createDefaultMessages(),
      skillFocus: sprint.skillTitle,
    };
    const updated = [newSession, ...sessions];
    saveSessions(updated);
    setCurrentSessionId(newSession.id);
    setShowHistory(false);
  };

  const handleSelectSession = (id: string) => {
    setCurrentSessionId(id);
    setShowHistory(false);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = sessions.filter((s) => s.id !== id);
    if (updated.length === 0) {
      const reset = [
        {
          id: `sess-${Date.now()}`,
          title: `Topic: ${sprint.skillTitle}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          messages: createDefaultMessages(),
          skillFocus: sprint.skillTitle,
        },
      ];
      saveSessions(reset);
      setCurrentSessionId(reset[0].id);
    } else {
      saveSessions(updated);
      if (currentSessionId === id) {
        setCurrentSessionId(updated[0].id);
      }
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isThinking) return;

    const userText = chatInput.trim();
    setChatInput("");

    const userMessage: SparkChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const newMessages = [...messages, userMessage];

    if (activeSession) {
      const updatedSession: SparkChatSession = {
        ...activeSession,
        updatedAt: new Date().toISOString(),
        messages: newMessages,
      };
      saveSessions(
        sessions.map((s) => (s.id === updatedSession.id ? updatedSession : s)),
      );
    }

    if (user.id) {
      addMascotMessageToDb(
        { id: `msg-${Date.now()}`, context: "chat", text: userText },
        user.id,
      );
    }

    setIsThinking(true);
    setCurrentMascotEmotion("thinking");

    try {
      const response = await fetch("/api/mascot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: messages.slice(-8),
          messages: [...messages.slice(-8), { sender: "user", text: userText }],
          userContext: {
            name: user.name,
            currentSkill: sprint.skillTitle,
            currentDay: sprint.currentDay,
            totalDays: sprint.durationDays || 6,
          },
          sprintContext: {
            skillTitle: sprint.skillTitle,
            currentDay: sprint.currentDay,
            durationDays: sprint.durationDays || 6,
          },
        }),
      });

      const data = await response.json();
      const sparkReply =
        data.reply ||
        "I am here to help. Could you tell me more about what you would like to explore?";
      const emotion = data.emotion || "encouragement";
      const aiChatTitle = data.chatTitle;

      const sparkMessage: SparkChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "spark",
        text: sparkReply,
        mascotSvg: data.mascotSvg || mascotMap[emotion] || "/mascot_idle.svg",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const finalMessages = [...newMessages, sparkMessage];
      if (activeSession) {
        const finalSession: SparkChatSession = {
          ...activeSession,
          title: aiChatTitle || activeSession.title,
          updatedAt: new Date().toISOString(),
          messages: finalMessages,
        };
        saveSessions(
          sessions.map((s) => (s.id === finalSession.id ? finalSession : s)),
        );
      }

      if (user.id) {
        addMascotMessageToDb(
          { id: `msg-${Date.now() + 1}`, context: "chat", text: sparkReply },
          user.id,
        );
      }

      setCurrentMascotEmotion(emotion);
    } catch {
      const fallbackReply =
        "I am currently having trouble connecting. Let's continue in a moment, or try asking your question again.";
      const errorMsg: SparkChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "spark",
        text: fallbackReply,
        mascotSvg: "/mascot_idle.svg",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const finalMessages = [...newMessages, errorMsg];
      if (activeSession) {
        const finalSession: SparkChatSession = {
          ...activeSession,
          updatedAt: new Date().toISOString(),
          messages: finalMessages,
        };
        saveSessions(
          sessions.map((s) => (s.id === finalSession.id ? finalSession : s)),
        );
      }
      setCurrentMascotEmotion("idle");
    } finally {
      setIsThinking(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setChatInput(question);
  };

  if (!mascotOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="flex-1" onClick={() => setMascotOpen(false)} />

      <div className="w-full sm:w-[480px] bg-white dark:bg-[#1A1A1A] border-l-2 border-black/10 dark:border-white/10 shadow-soft-lg flex flex-col justify-between animate-in slide-in-from-right duration-150">
        <div className="p-4 sm:p-5 border-b-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF6F2] dark:bg-[#F46653]/15 border-2 border-[#FFD8CD] dark:border-[#F46653]/30 p-1 flex items-center justify-center shrink-0">
              <img
                src={mascotMap[currentMascotEmotion] || "/mascot_idle.svg"}
                alt="Spark"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-black text-sm tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
                Spark - Your AI Companion
              </h3>
              <p
                className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF] truncate max-w-[180px] sm:max-w-[220px]"
                title={activeSession?.title}
              >
                {showHistory
                  ? "Conversation history"
                  : activeSession?.title || "Ask questions or explore concepts"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleStartNewChat}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full border-2 border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] text-[#1A1A1A] dark:text-[#FAFAF9] hover:border-[#F46653] text-xs font-extrabold transition-colors cursor-pointer"
              title="Start a new conversation"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New</span>
            </button>

            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 rounded-full border-2 text-xs font-medium transition-colors cursor-pointer ${
                showHistory
                  ? "border-[#F46653] text-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15"
                  : "border-black/10 dark:border-white/10 text-[#6A7282] dark:text-[#99A1AF] hover:border-[#F46653]"
              }`}
              title="View conversation history"
            >
              <History className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMascotOpen(false)}
              className="p-2 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showHistory ? (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHistory(false)}
                  className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-[#F2F0E9] dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <h4 className="font-black text-xs text-[#1A1A1A] dark:text-[#FAFAF9]">
                  Previous conversations ({sessions.length})
                </h4>
              </div>
            </div>

            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
              Choose any past conversation to pick up right where you left off.
            </p>

            <div className="space-y-2.5">
              {sessions.map((sess) => {
                const isActive = sess.id === currentSessionId;
                const dateFormatted = new Date(
                  sess.updatedAt,
                ).toLocaleDateString([], {
                  month: "short",
                  day: "numeric",
                });

                return (
                  <div
                    key={sess.id}
                    onClick={() => handleSelectSession(sess.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-colors cursor-pointer flex items-center justify-between ${
                      isActive
                        ? "border-[#F46653] bg-[#FFF6F2] dark:bg-[#F46653]/15"
                        : "border-black/10 dark:border-white/10 bg-white dark:bg-[#222222] hover:border-[#F46653]"
                    }`}
                  >
                    <div className="space-y-1 min-w-0 pr-3">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-[#F46653] shrink-0" />
                        <h5 className="font-extrabold text-xs text-[#1A1A1A] dark:text-[#FAFAF9] truncate">
                          {sess.title}
                        </h5>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#6A7282] dark:text-[#99A1AF]">
                        <span>{dateFormatted}</span>
                        <span>•</span>
                        <span>{sess.messages.length} messages</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => handleDeleteSession(sess.id, e)}
                        className="p-1.5 rounded-full text-[#6A7282] hover:text-[#D03075] hover:bg-[#FFEBF5] dark:hover:bg-[#ED6295]/15 transition-colors cursor-pointer"
                        title="Delete conversation"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <ChevronRight className="w-4 h-4 text-[#6A7282]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
            {messages.map((m, idx) => (
              <div
                key={m.id || idx}
                className={`flex items-start gap-3 ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.sender === "spark" && (
                  <div className="w-8 h-8 rounded-xl bg-[#FFF6F2] dark:bg-[#F46653]/15 border border-[#FFD8CD] dark:border-[#F46653]/30 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={m.mascotSvg || "/mascot_idle.svg"}
                      alt="Spark"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                <div className="space-y-1 max-w-[85%]">
                  <div
                    className={`p-3.5 rounded-2xl leading-relaxed font-medium ${
                      m.sender === "user"
                        ? "bg-[#F46653] text-white font-semibold"
                        : "bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] border-2 border-black/8 dark:border-white/10"
                    }`}
                  >
                    {m.sender === "user" ? (
                      <span>{m.text}</span>
                    ) : (
                      <MarkdownRenderer content={m.text} />
                    )}
                  </div>
                  {m.timestamp && (
                    <div
                      className={`text-[10px] font-mono text-[#6A7282] dark:text-[#99A1AF] px-1 ${
                        m.sender === "user" ? "text-right" : "text-left"
                      }`}
                    >
                      {m.timestamp}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2.5 text-[#6A7282] dark:text-[#99A1AF] text-xs py-2">
                <div className="w-8 h-8 rounded-xl bg-[#FFF6F2] dark:bg-[#F46653]/15 border border-[#FFD8CD] dark:border-[#F46653]/30 p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/mascot_thinking.svg"
                    alt="Thinking"
                    className="w-full h-full object-contain opacity-80"
                  />
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FAFAF9] dark:bg-[#222222] text-[#1A1A1A] dark:text-[#FAFAF9] border-2 border-black/8 dark:border-white/10 text-xs font-semibold flex items-center gap-2">
                  <div className="w-2.5 h-2.5 border-2 border-[#F46653] border-t-transparent rounded-full animate-spin" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        )}

        {!showHistory && (
          <div className="p-4 border-t-2 border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#222222] space-y-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {[
                sprint?.tasks?.find((t) => !t.completed)
                  ? `How do I complete "${sprint.tasks.find((t) => !t.completed)?.title}" step by step?`
                  : "What should I complete today to keep my momentum?",
                "How does today's milestone contribute to my bigger goal?",
                "Can you give me practical, actionable guidance for this topic?",
                "What edge cases should I look out for before submitting evidence?",
              ].map((prompt, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleQuickQuestion(prompt)}
                  className="px-3 py-1.5 rounded-full bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 text-[#1A1A1A] dark:text-[#FAFAF9] text-[11px] font-bold hover:border-[#F46653] transition-colors shrink-0 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSendMessage}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask Spark anything about your task, code, or growth path..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isThinking}
                className="ds-input flex-1 px-4 py-2.5 text-xs font-medium placeholder:text-[#99A1AF]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isThinking}
                className="duo-button-primary p-2.5 disabled:opacity-40 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
