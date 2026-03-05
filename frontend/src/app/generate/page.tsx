"use client";

import { useState } from "react";

const templates = [
  { id: "marketing", name: "行銷文案", desc: "官網、廣告、社群貼文", icon: "file-text" },
  { id: "blog", name: "長文文章 / 部落格", desc: "SEO 優化、內容行銷", icon: "book-open" },
  { id: "support", name: "客服回覆模板", desc: "FAQ、工單回覆", icon: "mail" },
];

type MobileTab = "settings" | "preview";

export default function GeneratePage() {
  const [selected, setSelected] = useState("marketing");
  const [mobileTab, setMobileTab] = useState<MobileTab>("settings");

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <h1 className="text-lg md:text-xl font-bold text-text-primary">內容生成</h1>
        <p className="text-xs md:text-[13px] text-text-tertiary">
          選擇模板並輸入參數，快速產生高品質內容
        </p>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden rounded-xl border border-dark-border bg-dark-card p-1">
        <button
          onClick={() => setMobileTab("settings")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
            mobileTab === "settings"
              ? "bg-dark-secondary text-text-primary"
              : "text-text-secondary"
          }`}
        >
          設定
        </button>
        <button
          onClick={() => setMobileTab("preview")}
          className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
            mobileTab === "preview"
              ? "bg-dark-secondary text-text-primary"
              : "text-text-secondary"
          }`}
        >
          預覽
        </button>
      </div>

      {/* Desktop: Two Column Layout */}
      <div className="hidden md:flex gap-6 h-[calc(100vh-220px)]">
        <SettingsPanel selected={selected} onSelect={setSelected} />
        <PreviewPanel />
      </div>

      {/* Mobile: Tab content */}
      <div className="md:hidden">
        {mobileTab === "settings" ? (
          <SettingsPanel
            selected={selected}
            onSelect={setSelected}
            onGenerate={() => setMobileTab("preview")}
          />
        ) : (
          <PreviewPanel />
        )}
      </div>
    </div>
  );
}

function SettingsPanel({
  selected,
  onSelect,
  onGenerate,
}: {
  selected: string;
  onSelect: (id: string) => void;
  onGenerate?: () => void;
}) {
  return (
    <div className="flex w-full md:w-[400px] md:shrink-0 flex-col gap-4 md:gap-6">
      {/* Template Select */}
      <div className="rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        <h3 className="text-sm md:text-[15px] font-bold text-text-primary">選擇模板</h3>
        <div className="mt-3 md:mt-4 flex flex-col gap-2">
          {templates.map((tpl) => {
            const isSelected = selected === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => onSelect(tpl.id)}
                className={`flex h-14 items-center gap-3 rounded-xl px-3 md:px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? "bg-dark-purple-tint border border-accent/30"
                    : "bg-dark-bg border border-dark-border hover:border-accent/20"
                }`}
              >
                <TemplateIcon
                  name={tpl.icon}
                  color={isSelected ? "#7c3aed" : "#94a3b8"}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] font-semibold text-text-primary">{tpl.name}</span>
                  <span className="text-[11px] text-text-tertiary">{tpl.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Card */}
      <div className="flex flex-1 flex-col gap-4 rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        <h3 className="text-sm md:text-[15px] font-bold text-text-primary">參數設定</h3>
        <FormField label="產品/服務名稱" placeholder="例如：GenFlow AI" />
        <FormField label="目標受眾" placeholder="例如：中小企業行銷人員" />
        <FormField label="語氣與風格" placeholder="專業、友善、簡潔" />
        <button
          onClick={onGenerate}
          className="mt-2 md:mt-auto flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-[13px] font-semibold text-white hover:bg-accent/90"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 01-1.275 1.275L3 12l5.813 1.912a2 2 0 011.275 1.275L12 21l1.912-5.813a2 2 0 011.275-1.275L21 12l-5.813-1.912a2 2 0 01-1.275-1.275L12 3Z" />
          </svg>
          開始生成
        </button>
      </div>
    </div>
  );
}

function PreviewPanel() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-6">
      <div className="flex flex-1 flex-col gap-4 rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm md:text-[15px] font-bold text-text-primary">生成預覽</h3>
          <span className="inline-flex h-5 md:h-6 items-center rounded-full border border-accent/30 bg-dark-purple-tint px-2 md:px-2.5 text-[10px] md:text-[11px] font-bold text-accent-light">
            行銷文案
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-3 md:gap-4 rounded-xl border border-dark-border bg-dark-bg p-4 md:p-5">
          <h4 className="text-sm md:text-base font-bold text-text-primary">
            標題：讓 AI 幫您寫出更好的內容
          </h4>
          <p className="text-xs md:text-[13px] leading-[1.6] text-text-tertiary">
            GenFlow AI 是一個結合最新AI技術的內容生成平台。無論您是行銷人員、內容創作者或企業主，都能透過簡單的操作快速產生高品質的文案內容。
          </p>
          <p className="text-xs md:text-[13px] leading-[1.6] text-text-tertiary">
            成長策略與數據追蹤功能，幫助您在每個行銷活動中持續優化內容表現，找出最有效的內容策略。
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 md:gap-3">
          <button className="flex h-8 md:h-9 items-center gap-1.5 rounded-full border border-dark-border px-3 md:px-3.5 text-[11px] md:text-xs font-medium text-text-tertiary hover:text-text-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            複製
          </button>
          <button className="flex h-8 md:h-9 items-center gap-1.5 rounded-full bg-accent px-3 md:px-3.5 text-[11px] md:text-xs font-semibold text-white hover:bg-accent/90">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 00-9-9 9.75 9.75 0 00-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 009 9 9.75 9.75 0 006.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
            重新生成
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-text-primary">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="h-10 md:h-11 rounded-xl border border-dark-border bg-dark-card px-3 md:px-4 text-[13px] text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none"
      />
    </div>
  );
}

function TemplateIcon({ name, color }: { name: string; color: string }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "file-text":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14,2 14,8 20,8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case "book-open":
      return (
        <svg {...props}>
          <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </svg>
      );
    case "mail":
      return (
        <svg {...props}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
        </svg>
      );
    default:
      return null;
  }
}
