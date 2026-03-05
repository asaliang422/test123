export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <h1 className="text-lg md:text-xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-xs md:text-[13px] text-text-tertiary">
          追蹤生成用量、額度與專案進度
        </p>
      </div>

      {/* Metrics Row - 2 cols on mobile, 3 cols on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        <StatCard
          label="生成次數（本月）"
          value="1,284"
          description="+12% 近 30 天"
          icon="sparkles"
        />
        <StatCard
          label="剩餘額度"
          value="3,600 點"
          description="預估可生成 72 篇文章"
          icon="coins"
        />
        <StatCard
          label="活躍專案"
          value="8"
          description="本週新增 2 個"
          icon="folder"
          className="col-span-2 md:col-span-1"
        />
      </div>

      {/* Recent Projects */}
      <div className="rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        <div className="flex items-center justify-between">
          <h2 className="text-sm md:text-[15px] font-bold text-text-primary">最近專案</h2>
          <button className="text-xs md:text-[13px] font-semibold text-accent-light hover:underline">
            查看全部
          </button>
        </div>

        <div className="mt-3 md:mt-4 flex flex-col gap-2">
          <ProjectRow
            title="品牌重塑：官網文案產生器"
            meta="行銷文案 · 2 小時前"
            showBadge
          />
          <ProjectRow
            title="SEO：部落格內容批次生成"
            meta="長文文章 · 昨天"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
  icon,
  className = "",
}: {
  label: string;
  value: string;
  description: string;
  icon: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 md:gap-2.5 rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 md:h-[167px] shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] md:text-xs font-medium text-text-tertiary">{label}</span>
        <div className="flex h-7 w-7 md:h-9 md:w-9 items-center justify-center rounded-lg md:rounded-xl bg-dark-secondary">
          <CardIcon name={icon} />
        </div>
      </div>
      <div className="text-2xl md:text-[34px] font-bold leading-[1.08] text-text-primary">
        {value}
      </div>
      <div className="text-[10px] md:text-xs font-medium text-text-tertiary">{description}</div>
    </div>
  );
}

function CardIcon({ name }: { name: string }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#7c3aed",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3-1.912 5.813a2 2 0 01-1.275 1.275L3 12l5.813 1.912a2 2 0 011.275 1.275L12 21l1.912-5.813a2 2 0 011.275-1.275L21 12l-5.813-1.912a2 2 0 01-1.275-1.275L12 3Z" />
          <path d="M5 3v4" />
          <path d="M19 17v4" />
          <path d="M3 5h4" />
          <path d="M17 19h4" />
        </svg>
      );
    case "coins":
      return (
        <svg {...props}>
          <circle cx="8" cy="8" r="6" />
          <path d="M18.09 10.37A6 6 0 1110.34 18" />
          <path d="M7 6h1v4" />
          <path d="m16.71 13.88.7.71-2.82 2.82" />
        </svg>
      );
    case "folder":
      return (
        <svg {...props}>
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
        </svg>
      );
    default:
      return null;
  }
}

function ProjectRow({
  title,
  meta,
  showBadge = false,
}: {
  title: string;
  meta: string;
  showBadge?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-dark-border bg-dark-bg px-3 py-3 md:px-4 md:h-16">
      <div className="flex flex-col gap-0.5 min-w-0 flex-1 mr-3">
        <span className="text-xs md:text-[13px] font-semibold text-text-primary truncate">
          {title}
        </span>
        <span className="text-[10px] md:text-[11px] text-text-tertiary">{meta}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {showBadge && (
          <span className="inline-flex h-5 md:h-6 items-center rounded-full border border-accent/30 bg-dark-purple-tint px-2 md:px-2.5 text-[10px] md:text-[11px] font-bold text-accent-light">
            進行中
          </span>
        )}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9,18 15,12 9,6" />
        </svg>
      </div>
    </div>
  );
}
