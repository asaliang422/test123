"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "layout-dashboard" },
  { href: "/projects", label: "專案", icon: "folder" },
  { href: "/generate", label: "內容生成", icon: "sparkles" },
  { href: "/billing", label: "方案與帳務", icon: "credit-card" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[280px] flex-col bg-dark-card border-r border-dark-border p-6 gap-5">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
          <SparklesIcon size={20} color="#1e293b" />
        </div>
        <span className="text-base font-semibold text-text-primary">
          GenFlow AI
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1.5">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex h-11 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-dark-purple-tint font-semibold text-accent-light"
                  : "font-medium text-text-secondary hover:bg-dark-secondary/30"
              }`}
            >
              {isActive && (
                <div className="w-1 self-stretch rounded-sm bg-accent" />
              )}
              <NavIcon name={item.icon} active={isActive} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer */}
      <div className="flex h-14 items-center gap-2.5 rounded-2xl border border-dark-border px-3 py-2.5">
        <img src="https://images.unsplash.com/photo-1582576988722-2015ed23421e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80" alt="Avatar" className="h-8 w-8 rounded-full object-cover" />
        <span className="text-[13px] font-semibold text-text-primary">
          Asa Liang
        </span>
        <svg
          className="ml-auto h-[18px] w-[18px] text-text-secondary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m7 15 5 5 5-5" />
          <path d="m7 9 5-5 5 5" />
        </svg>
      </div>
    </aside>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const color = active ? "#7c3aed" : "#9ca3af";
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "layout-dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "folder":
      return (
        <svg {...props}>
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
        </svg>
      );
    case "sparkles":
      return <SparklesIcon size={18} color={color} />;
    case "credit-card":
      return (
        <svg {...props}>
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      );
    default:
      return null;
  }
}

function SparklesIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 01-1.275 1.275L3 12l5.813 1.912a2 2 0 011.275 1.275L12 21l1.912-5.813a2 2 0 011.275-1.275L21 12l-5.813-1.912a2 2 0 01-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
