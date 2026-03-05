export default function BillingPage() {
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <h1 className="text-lg md:text-xl font-bold text-text-primary">方案與帳務</h1>
        <p className="text-xs md:text-[13px] text-text-tertiary">
          管理訂閱方案、查看用量與帳單紀錄
        </p>
      </div>

      {/* Pricing Cards - stack on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {/* Starter */}
        <div className="flex flex-col gap-4 rounded-2xl border border-dark-border bg-dark-card p-5 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
          <div className="flex items-center justify-between md:block">
            <span className="text-sm font-bold text-text-primary">Starter</span>
            <div className="flex items-end gap-1 md:mt-2">
              <span className="text-2xl md:text-[28px] font-bold text-text-primary">NT$490</span>
              <span className="text-[13px] text-text-tertiary">/ 月</span>
            </div>
          </div>
          <p className="hidden md:block text-xs leading-relaxed text-text-tertiary">
            適合個人或小型團隊入門使用
          </p>
          <div className="flex flex-col gap-2">
            <Feature text="500 點 / 月" />
            <Feature text="3 個專案" />
            <Feature text="基本模板" />
          </div>
          <button className="flex h-10 items-center justify-center rounded-full border border-dark-border text-[13px] font-semibold text-text-tertiary hover:bg-dark-secondary/30">
            目前方案
          </button>
        </div>

        {/* Pro */}
        <div className="flex flex-col gap-4 rounded-2xl border-2 border-accent bg-dark-card p-5 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
          <div className="flex items-center justify-between">
            <div className="md:w-full">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-text-primary">Pro</span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
                  推薦
                </span>
              </div>
              <div className="flex items-end gap-1 mt-1 md:mt-2">
                <span className="text-2xl md:text-[28px] font-bold text-text-primary">NT$1,490</span>
                <span className="text-[13px] text-text-tertiary">/ 月</span>
              </div>
            </div>
          </div>
          <p className="hidden md:block text-xs leading-relaxed text-text-tertiary">
            適合成長中的行銷團隊
          </p>
          <div className="flex flex-col gap-2">
            <Feature text="5,000 點 / 月" />
            <Feature text="無限專案" />
            <Feature text="全部模板 + 優先支援" />
          </div>
          <button className="flex h-10 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-white hover:bg-accent/90">
            升級方案
          </button>
        </div>

        {/* Enterprise */}
        <div className="flex flex-col gap-4 rounded-2xl border border-dark-border bg-dark-card p-5 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
          <div className="flex items-center justify-between md:block">
            <span className="text-sm font-bold text-text-primary">Enterprise</span>
            <div className="flex items-end gap-1 md:mt-2">
              <span className="text-xl md:text-[28px] font-bold text-text-primary">請聯繫我們</span>
            </div>
          </div>
          <p className="hidden md:block text-xs leading-relaxed text-text-tertiary">
            專為大型企業訂製的專屬方案
          </p>
          <div className="flex flex-col gap-2">
            <Feature text="無限點數" />
            <Feature text="無限專案 + 團隊協作" />
            <Feature text="專屬客戶經理 + SLA" />
          </div>
          <button className="flex h-10 items-center justify-center rounded-full border border-dark-border text-[13px] font-semibold text-text-tertiary hover:bg-dark-secondary/30">
            聯絡業務
          </button>
        </div>
      </div>

      {/* Billing History */}
      <div className="rounded-2xl border border-dark-border bg-dark-card p-4 md:p-6 shadow-[0_10px_34px_-18px_rgba(17,24,39,0.07)]">
        <h2 className="text-sm md:text-[15px] font-bold text-text-primary">帳單紀錄</h2>

        {/* Desktop: Table */}
        <div className="mt-4 hidden md:block">
          <div className="flex h-10 items-center border-b border-dark-border px-4">
            <span className="w-[200px] text-xs font-semibold text-text-tertiary">日期</span>
            <span className="w-[200px] text-xs font-semibold text-text-tertiary">方案</span>
            <span className="w-[200px] text-xs font-semibold text-text-tertiary">金額</span>
            <span className="flex-1 text-xs font-semibold text-text-tertiary">狀態</span>
          </div>
          <BillingTableRow date="2026/03/01" plan="Starter" amount="NT$490" hasBorder />
          <BillingTableRow date="2026/02/01" plan="Starter" amount="NT$490" />
        </div>

        {/* Mobile: Card list */}
        <div className="mt-3 flex flex-col gap-2 md:hidden">
          <BillingCard date="2026/03/01" plan="Starter" amount="NT$490" />
          <BillingCard date="2026/02/01" plan="Starter" amount="NT$490" />
        </div>
      </div>
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-text-primary">
      <span className="text-accent">✓</span>
      {text}
    </div>
  );
}

function BillingTableRow({
  date,
  plan,
  amount,
  hasBorder = false,
}: {
  date: string;
  plan: string;
  amount: string;
  hasBorder?: boolean;
}) {
  return (
    <div className={`flex h-11 items-center px-4 ${hasBorder ? "border-b border-dark-border" : ""}`}>
      <span className="w-[200px] text-xs text-text-primary">{date}</span>
      <span className="w-[200px] text-xs text-text-primary">{plan}</span>
      <span className="w-[200px] text-xs text-text-primary">{amount}</span>
      <div className="flex-1">
        <span className="inline-flex h-6 items-center rounded-full border border-dark-border bg-dark-bg px-2.5 text-[11px] font-bold text-text-tertiary">
          已付款
        </span>
      </div>
    </div>
  );
}

function BillingCard({
  date,
  plan,
  amount,
}: {
  date: string;
  plan: string;
  amount: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-dark-border bg-dark-bg px-3.5 py-3">
      <div className="flex flex-col gap-0.5">
        <span className="text-xs font-semibold text-text-primary">{date}</span>
        <span className="text-[11px] text-text-tertiary">{plan} · {amount}</span>
      </div>
      <span className="inline-flex h-5 items-center rounded-full border border-dark-border bg-dark-card px-2 text-[10px] font-bold text-text-tertiary">
        已付款
      </span>
    </div>
  );
}
