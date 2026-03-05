"use client";

import { useState } from "react";

const tabs = ["全部專案", "活躍", "已完成", "草稿"];

const projects = [
  {
    name: "品牌重塑：官網文案產生器",
    desc: "自動產生多版本官網文案",
    type: "行銷文案",
    owner: "Asa Liang",
    time: "2 小時前",
    status: "進行中",
    statusActive: true,
  },
  {
    name: "SEO：部落格內容批次生成",
    desc: "批次產生高品質 SEO 文章",
    type: "長文文章",
    owner: "Asa Liang",
    time: "昨天",
    status: "已完成",
    statusActive: false,
  },
  {
    name: "客服回覆模板庫（FAQ）",
    desc: "建立常見問題的自動回覆範本",
    type: "客服",
    owner: "Kevin Wu",
    time: "3 天前",
    status: "草稿",
    statusActive: false,
  },
  {
    name: "產品發佈：多語系公告模板",
    desc: "支援多語系的產品更新公告",
    type: "產品公告",
    owner: "Sara Chen",
    time: "1 週前",
    status: "暫停",
    statusActive: false,
  },
  {
    name: "社群媒體排程與內容產生",
    desc: "自動產生並排程社群貼文",
    type: "社群媒體",
    owner: "Asa Liang",
    time: "2 週前",
    status: "進行中",
    statusActive: true,
  },
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("全部專案");

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Page Title */}
      <div className="flex items-start md:items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg md:text-xl font-bold text-text-primary">專案</h1>
          <p className="text-xs md:text-[13px] text-text-tertiary">
            管理與追蹤所有內容生成專案
          </p>
        </div>
        <button className="flex h-9 md:h-10 items-center gap-1.5 md:gap-2 rounded-full bg-accent px-3.5 md:px-5 text-xs md:text-[13px] font-semibold text-white hover:bg-accent/90 shrink-0">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span className="hidden sm:inline">新建專案</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 md:gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-7 md:h-8 whitespace-nowrap rounded-full px-2.5 md:px-3.5 py-1 md:py-1.5 text-[11px] md:text-xs transition-colors ${
                activeTab === tab
                  ? "bg-white/15 font-semibold text-white"
                  : "border border-dark-border font-medium text-text-tertiary hover:text-text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-text-tertiary">
          排序：最近更新
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </div>
      </div>

      {/* Desktop: Table */}
      <div className="hidden md:block rounded-2xl border border-dark-border bg-dark-card p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-bold text-text-primary">專案列表</h2>
          <button className="flex h-8 items-center gap-1.5 rounded-full border border-dark-border px-3.5 py-1.5 text-xs font-medium text-text-tertiary hover:text-text-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7,10 12,15 17,10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            匯出
          </button>
        </div>
        <div>
          <div className="grid grid-cols-[300px_120px_120px_120px_100px_1fr] gap-0 border-b border-dark-border px-4 py-3">
            <span className="text-xs font-semibold text-text-tertiary">專案名稱</span>
            <span className="text-xs font-semibold text-text-tertiary">類型</span>
            <span className="text-xs font-semibold text-text-tertiary">建立者</span>
            <span className="text-xs font-semibold text-text-tertiary">最近更新</span>
            <span className="text-xs font-semibold text-text-tertiary">狀態</span>
            <span className="text-xs font-semibold text-text-tertiary text-right">操作</span>
          </div>
          {projects.map((project, i) => (
            <div
              key={i}
              className="grid grid-cols-[300px_120px_120px_120px_100px_1fr] gap-0 border-b border-dark-border/50 last:border-b-0 px-4 py-3 hover:bg-dark-secondary/10"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-text-primary truncate w-[280px]">{project.name}</span>
                {project.desc && <span className="text-[11px] text-text-tertiary truncate w-[280px]">{project.desc}</span>}
              </div>
              <span className="flex items-center text-xs text-text-primary">{project.type}</span>
              <span className="flex items-center text-xs text-text-primary">{project.owner}</span>
              <span className="flex items-center text-xs text-text-tertiary">{project.time}</span>
              <div className="flex items-center">
                <StatusBadge status={project.status} active={project.statusActive} />
              </div>
              <div className="flex items-center justify-end">
                <button className="p-1 text-text-secondary hover:text-text-primary">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9,18 15,12 9,6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Card list */}
      <div className="flex flex-col gap-3 md:hidden">
        {projects.map((project, i) => (
          <div
            key={i}
            className="rounded-2xl border border-dark-border bg-dark-card p-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-text-primary truncate">
                  {project.name}
                </div>
                {project.desc && (
                  <div className="mt-0.5 text-[11px] text-text-tertiary truncate">
                    {project.desc}
                  </div>
                )}
              </div>
              <StatusBadge status={project.status} active={project.statusActive} />
            </div>
            <div className="mt-3 flex items-center gap-4 text-[11px] text-text-tertiary">
              <span className="flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                </svg>
                {project.type}
              </span>
              <span>{project.owner}</span>
              <span className="ml-auto">{project.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status, active }: { status: string; active: boolean }) {
  return (
    <span
      className={`inline-flex h-5 md:h-6 items-center rounded-full px-2 md:px-2.5 text-[10px] md:text-[11px] font-bold ${
        active
          ? "bg-dark-purple-tint text-accent-light border border-accent/30"
          : "bg-dark-bg text-text-tertiary border border-dark-border"
      }`}
    >
      {status}
    </span>
  );
}
