"use client";

import { useState } from "react";

export function TopBar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="flex h-14 md:h-[72px] items-center justify-between border-b border-dark-border bg-dark-card px-4 md:px-6">
      {/* Mobile: Brand + search toggle */}
      <div className="flex items-center gap-3 md:hidden">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 01-1.275 1.275L3 12l5.813 1.912a2 2 0 011.275 1.275L12 21l1.912-5.813a2 2 0 011.275-1.275L21 12l-5.813-1.912a2 2 0 01-1.275-1.275L12 3Z" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-text-primary">GenFlow AI</span>
      </div>

      {/* Desktop: Search bar */}
      <div className="relative hidden md:block">
        <svg
          className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-text-tertiary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="搜尋專案 / 模板 / 內容…"
          className="h-11 w-[560px] rounded-full border border-dark-border bg-dark-bg pl-11 pr-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Mobile search toggle */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="flex h-9 w-9 md:hidden items-center justify-center rounded-full border border-dark-border bg-dark-bg text-text-tertiary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
        <button className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border border-dark-border bg-dark-bg text-text-tertiary hover:text-text-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 01-3.46 0" />
          </svg>
        </button>
        <img src="https://images.unsplash.com/photo-1582576988722-2015ed23421e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80" alt="Avatar" className="h-9 w-9 md:h-10 md:w-10 rounded-full border-2 border-white object-cover" />
      </div>

      {/* Mobile search overlay */}
      {searchOpen && (
        <div className="absolute inset-x-0 top-14 z-50 border-b border-dark-border bg-dark-card p-3 md:hidden">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="搜尋專案 / 模板 / 內容…"
              autoFocus
              className="h-10 w-full rounded-xl border border-dark-border bg-dark-bg pl-9 pr-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none"
            />
          </div>
        </div>
      )}
    </header>
  );
}
