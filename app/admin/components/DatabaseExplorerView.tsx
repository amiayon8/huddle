"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Database,
  Search,
  RefreshCw,
  Download,
  Code2,
  Copy,
  Check,
  X,
  Eye,
  EyeOff,
  Filter,
  Layers,
  Table,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

interface DatabaseExplorerViewProps {
  privacySafeMode: boolean;
  isRevealed: (id: string) => boolean;
  toggleRevealItem: (id: string) => void;
  maskEmail: (email: string, id?: string) => string;
  maskId: (id: string, customItemId?: string) => string;
  truncateId: (id: string) => string;
}

export const KNOWN_DATABASE_TABLES = [
  { id: "profiles", name: "User Profiles & Surveys", category: "Core & Auth" },
  {
    id: "questionnaire_config",
    name: "Survey Questions Config",
    category: "Core & Auth",
  },
  {
    id: "admin_audit_logs",
    name: "Admin Audit Trail",
    category: "Core & Auth",
  },

  {
    id: "sprints",
    name: "Sprints (4-Day Cadence)",
    category: "Sprints & Drills",
  },
  {
    id: "sprint_tasks",
    name: "Sprint Tasks & Proofs",
    category: "Sprints & Drills",
  },
  {
    id: "focus_sessions",
    name: "Persistent Focus Timer Logs",
    category: "Sprints & Drills",
  },
  {
    id: "task_templates",
    name: "Curriculum Drill Templates",
    category: "Sprints & Drills",
  },
  {
    id: "practice_curriculum",
    name: "Practice Curriculum Modules",
    category: "Sprints & Drills",
  },
  {
    id: "practice_session_progress",
    name: "Session Notes & Code",
    category: "Sprints & Drills",
  },

  { id: "squads", name: "Micro-Squads", category: "Squads & Cohorts" },
  {
    id: "squad_members",
    name: "Squad Memberships",
    category: "Squads & Cohorts",
  },
  {
    id: "squad_activity_pings",
    name: "Daily Standup Pings",
    category: "Squads & Cohorts",
  },
  {
    id: "squad_projects",
    name: "Squad Projects & Repos",
    category: "Squads & Cohorts",
  },
  {
    id: "squad_reports",
    name: "Squad Safety Reports",
    category: "Squads & Cohorts",
  },
  {
    id: "macro_squad_updates",
    name: "Macro Circle Broadcasts",
    category: "Squads & Cohorts",
  },

  {
    id: "community_posts",
    name: "Community Discussions",
    category: "Community",
  },
  {
    id: "creators",
    name: "Curriculum Mentors & Creators",
    category: "Community",
  },
  { id: "creator_posts", name: "Creator Walkthroughs", category: "Community" },

  {
    id: "portfolio_items",
    name: "Verified Portfolio Proofs",
    category: "Career & Reputation",
  },
  {
    id: "real_world_proofs",
    name: "Production Proof Deliverables",
    category: "Career & Reputation",
  },
  {
    id: "career_timeline",
    name: "Career Milestones",
    category: "Career & Reputation",
  },
  {
    id: "skills_health",
    name: "Skill Decay & Health",
    category: "Career & Reputation",
  },

  { id: "roadmaps", name: "Skill Roadmaps", category: "Interactive & Systems" },
  {
    id: "binge_quizzes",
    name: "Anti-Doomscroll Quizzes",
    category: "Interactive & Systems",
  },
  {
    id: "notifications",
    name: "User Notifications",
    category: "Interactive & Systems",
  },
  {
    id: "mascot_messages",
    name: "Spark Mascot Guidance Feed",
    category: "Interactive & Systems",
  },
  {
    id: "search_suggestions",
    name: "Global Search Suggestions",
    category: "Interactive & Systems",
  },
];

export const DatabaseExplorerView: React.FC<DatabaseExplorerViewProps> = ({
  privacySafeMode,
  isRevealed,
  toggleRevealItem,
  maskEmail,
  maskId,
  truncateId,
}) => {
  const [selectedTable, setSelectedTable] = useState("profiles");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [rowLimit, setRowLimit] = useState(50);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState<{
    table: string;
    columns: string[];
    rows: any[];
    totalRows: number;
    error?: string;
  }>({
    table: "profiles",
    columns: [],
    rows: [],
    totalRows: 0,
  });

  const [catalog, setCatalog] = useState<
    Array<{ id: string; name: string; category: string; rowCount?: number }>
  >(KNOWN_DATABASE_TABLES);

  const [inspectingJson, setInspectingJson] = useState<{
    title: string;
    data: any;
  } | null>(null);

  const [copiedJson, setCopiedJson] = useState(false);

  const fetchTableData = async (tableName: string, limit = rowLimit) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/database?table=${encodeURIComponent(tableName)}&limit=${limit}`,
      );
      const json = await res.json();
      if (json.success) {
        setTableData({
          table: json.table,
          columns: json.columns || [],
          rows: json.rows || [],
          totalRows: json.totalRows ?? (json.rows?.length || 0),
        });
        setSelectedTable(json.table);
      } else {
        setTableData((prev) => ({
          ...prev,
          error: json.error || "Failed to query table",
        }));
      }
    } catch (err: any) {
      setTableData((prev) => ({
        ...prev,
        error: err.message || "Failed to fetch table data",
      }));
    } finally {
      setLoading(false);
    }
  };

  const fetchCatalog = async () => {
    try {
      const res = await fetch("/api/admin/database?action=catalog");
      const json = await res.json();
      if (json.success && json.tables) {
        setCatalog(json.tables);
      }
    } catch (err) {
      console.error("Failed to load catalog:", err);
    }
  };

  useEffect(() => {
    fetchCatalog();
    fetchTableData(selectedTable);
  }, []);

  const handleTableSelect = (tableId: string) => {
    setSelectedTable(tableId);
    fetchTableData(tableId, rowLimit);
  };

  const categories = useMemo(() => {
    const set = new Set<string>();
    catalog.forEach((t) => set.add(t.category));
    return Array.from(set);
  }, [catalog]);

  const filteredCatalog = useMemo(() => {
    return catalog.filter((t) => {
      if (categoryFilter !== "all" && t.category !== categoryFilter)
        return false;
      return true;
    });
  }, [catalog, categoryFilter]);

  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return tableData.rows;
    const q = searchQuery.toLowerCase();
    return tableData.rows.filter((row) => {
      return Object.values(row).some((val) => {
        if (val === null || val === undefined) return false;
        if (typeof val === "object")
          return JSON.stringify(val).toLowerCase().includes(q);
        return String(val).toLowerCase().includes(q);
      });
    });
  }, [tableData.rows, searchQuery]);

  const handleExportJson = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(tableData.rows, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${tableData.table}_export.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCopyJson = (data: any) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    }
  };

  const renderCellValue = (colName: string, val: any, rowId?: string) => {
    if (val === null || val === undefined) {
      return (
        <span className="text-[#99A1AF] italic font-mono text-[11px]">
          null
        </span>
      );
    }

    const lowerCol = colName.toLowerCase();
    const strVal = String(val);

    if (typeof val === "boolean") {
      return (
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
            val
              ? "bg-[#ECFFF5] dark:bg-[#00B875]/15 text-[#007438] dark:text-[#6EE7B7]"
              : "bg-[#F2F0E9] dark:bg-[#222222] text-[#6A7282] dark:text-[#99A1AF]"
          }`}
        >
          {strVal}
        </span>
      );
    }

    if (typeof val === "object") {
      const isArr = Array.isArray(val);
      const label = isArr
        ? `[${val.length} items]`
        : `{${Object.keys(val).length} keys}`;
      return (
        <button
          onClick={() =>
            setInspectingJson({
              title: `${tableData.table}.${colName}`,
              data: val,
            })
          }
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] hover:bg-[#DDF1F0] font-mono text-[10px] font-bold transition-colors cursor-pointer"
        >
          <Code2 className="w-3 h-3" />
          <span>{label}</span>
        </button>
      );
    }

    if (lowerCol.includes("email")) {
      return (
        <span className="font-mono text-[#1A1A1A] dark:text-[#FAFAF9]">
          {maskEmail(strVal, rowId)}
        </span>
      );
    }

    if (
      lowerCol === "id" ||
      lowerCol.endsWith("_id") ||
      lowerCol.includes("token")
    ) {
      return (
        <span
          className="font-mono text-[#6A7282] dark:text-[#99A1AF]"
          title={strVal}
        >
          {maskId(strVal, rowId)}
        </span>
      );
    }

    if (
      lowerCol.includes("_at") ||
      lowerCol.includes("date") ||
      lowerCol.includes("time")
    ) {
      const parsedDate = new Date(strVal);
      if (!isNaN(parsedDate.getTime())) {
        return (
          <span className="font-mono text-[#6A7282] dark:text-[#99A1AF] text-[11px]" title={strVal}>
            {parsedDate.toLocaleDateString()} {parsedDate.toLocaleTimeString()}
          </span>
        );
      }
    }

    return (
      <span className="truncate max-w-xs block text-[#1A1A1A] dark:text-[#FAFAF9] font-medium">
        {strVal}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="p-6 rounded-[28px] bg-[#F2F0E9] dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="w-9 h-9 rounded-2xl bg-[#2BA29D] text-white flex items-center justify-center shadow-xs">
              <Database className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-black tracking-tight text-[#1A1A1A] dark:text-[#FAFAF9]">
              Supabase Database Explorer
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#ECFFF5] dark:bg-[#00B875]/15 border border-[#00B875]/25 text-[#007438] dark:text-[#6EE7B7] text-[10px] font-extrabold">
              26 Tables Live
            </span>
          </div>
          <p className="text-xs font-medium text-[#4A5565] dark:text-[#D1D5DC]">
            Real-time table viewer for all production PostgreSQL entities,
            survey payloads, and curriculum models.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => fetchTableData(selectedTable, rowLimit)}
            disabled={loading}
            className="duo-button-secondary px-3.5 py-2 text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#2BA29D]" : ""}`}
            />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleExportJson}
            disabled={tableData.rows.length === 0}
            className="duo-button-primary px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Table JSON</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="ds-eyebrow text-[10px] text-[#6A7282] dark:text-[#99A1AF]">
            Database Catalog ({catalog.length} Tables)
          </span>
          <div className="flex flex-wrap items-center gap-1 text-xs">
            <button
              onClick={() => setCategoryFilter("all")}
              className={`px-3 py-1 rounded-full text-[11px] font-extrabold cursor-pointer transition-colors ${
                categoryFilter === "all"
                  ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white"
                  : "text-[#6A7282] dark:text-[#99A1AF] hover:text-[#1A1A1A] dark:hover:text-white"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold cursor-pointer transition-colors ${
                  categoryFilter === cat
                    ? "bg-[#1A1A1A] dark:bg-[#2BA29D] text-white"
                    : "text-[#6A7282] dark:text-[#99A1AF] hover:text-[#1A1A1A] dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {filteredCatalog.map((t) => {
            const isSelected = selectedTable === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleTableSelect(t.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-2 border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#EEF8F7] dark:bg-[#2BA29D]/15 text-[#1D7F7B] dark:text-[#8FD0CC] border-[#2BA29D] shadow-xs"
                    : "bg-white dark:bg-[#1A1A1A] border-black/10 dark:border-white/10 text-[#4A5565] dark:text-[#D1D5DC] hover:border-[#2BA29D]"
                }`}
              >
                <Table
                  className={`w-3.5 h-3.5 ${isSelected ? "text-[#2BA29D]" : "text-[#99A1AF]"}`}
                />
                <span>{t.id}</span>
                {t.rowCount !== undefined && (
                  <span
                    className={`text-[9.5px] font-bold px-2 py-0.2 rounded-full tabular-nums ${
                      isSelected
                        ? "bg-[#2BA29D] text-white"
                        : "bg-[#F2F0E9] dark:bg-[#2D2D2D] text-[#4A5565] dark:text-[#D1D5DC]"
                    }`}
                  >
                    {t.rowCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 rounded-[28px] bg-white dark:bg-[#1A1A1A] border-2 border-black/10 dark:border-white/10 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-3 border-b-2 border-black/8 dark:border-white/10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9]">
              public.{tableData.table}
            </span>
            <span className="text-[11px] text-[#6A7282] dark:text-[#99A1AF] font-semibold">
              Showing {filteredRows.length} of {tableData.totalRows} rows •{" "}
              {tableData.columns.length} columns
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#6A7282] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search within table..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ds-input w-full pl-9 pr-3 py-1.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-medium placeholder-[#99A1AF]"
              />
            </div>

            <select
              value={rowLimit}
              onChange={(e) => {
                const limit = parseInt(e.target.value, 10);
                setRowLimit(limit);
                fetchTableData(selectedTable, limit);
              }}
              className="ds-input px-3 py-1.5 bg-[#FAFAF9] dark:bg-[#222222] text-xs font-bold cursor-pointer"
            >
              <option value={25}>25 rows</option>
              <option value={50}>50 rows</option>
              <option value={100}>100 rows</option>
              <option value={200}>200 rows</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center space-y-2">
            <RefreshCw className="w-6 h-6 text-[#2BA29D] animate-spin mx-auto" />
            <p className="text-xs font-medium text-[#6A7282] dark:text-[#99A1AF]">
              Querying Supabase table data...
            </p>
          </div>
        ) : tableData.error ? (
          <div className="p-4 rounded-2xl bg-[#FFEBF5] dark:bg-[#ED6295]/15 border-2 border-[#ED6295]/30 text-[#AB0056] dark:text-[#FFBAE0] text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{tableData.error}</span>
          </div>
        ) : tableData.columns.length === 0 ? (
          <div className="py-12 text-center text-[#6A7282] dark:text-[#99A1AF] text-xs font-medium">
            Table public.{tableData.table} contains 0 records.
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-black/8 dark:border-white/10 overflow-x-auto max-h-[600px] overflow-y-auto">
            <table className="w-full text-left text-xs divide-y divide-black/8 dark:divide-white/10">
              <thead className="bg-[#FAFAF9] dark:bg-[#222222] sticky top-0 z-10 text-[10px] font-extrabold text-[#6A7282] dark:text-[#99A1AF] uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 px-3 w-10 text-center opacity-70">
                    #
                  </th>
                  {tableData.columns.map((col) => (
                    <th key={col} className="py-2.5 px-3 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8 font-sans">
                {filteredRows.map((row, idx) => {
                  const rowId = row.id || `row-${idx}`;
                  return (
                    <tr
                      key={rowId}
                      className="hover:bg-[#EEF8F7]/60 dark:hover:bg-[#222222]/60 transition-colors"
                    >
                      <td className="py-2.5 px-3 text-center text-[#6A7282] font-mono text-[10px]">
                        {idx + 1}
                      </td>
                      {tableData.columns.map((col) => (
                        <td key={col} className="py-2.5 px-3 whitespace-nowrap">
                          {renderCellValue(col, row[col], rowId)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {inspectingJson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-xl max-h-[85vh] bg-white dark:bg-[#1A1A1A] border-[3px] border-black/15 dark:border-white/15 rounded-[28px] shadow-soft-lg p-6 overflow-hidden flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/8 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#2BA29D]" />
                <h3 className="text-sm font-black text-[#1A1A1A] dark:text-[#FAFAF9] font-mono">
                  {inspectingJson.title}
                </h3>
              </div>
              <button
                onClick={() => setInspectingJson(null)}
                className="p-1.5 rounded-full text-[#6A7282] hover:text-[#1A1A1A] hover:bg-[#F2F0E9] dark:hover:text-white dark:hover:bg-[#2D2D2D] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto rounded-2xl bg-[#1A1A1A] p-4 border border-black/15">
              <pre className="font-mono text-xs text-[#2CC8FF] overflow-x-auto leading-relaxed">
                {JSON.stringify(inspectingJson.data, null, 2)}
              </pre>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t-2 border-black/8 dark:border-white/10">
              <button
                onClick={() => handleCopyJson(inspectingJson.data)}
                className="duo-button-primary px-4 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {copiedJson ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
              <button
                onClick={() => setInspectingJson(null)}
                className="duo-button-secondary px-4 py-1.5 text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
