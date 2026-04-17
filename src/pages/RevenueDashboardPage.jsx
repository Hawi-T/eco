import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
  Eye,
  ListFilter,
  Search,
  ArrowUpDown,
  Ellipsis,
  ShoppingBag,
  WalletCards,
  UserRoundPlus,
  PieChart,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const DAILY_REVENUE = [28, 34, 32, 54, 80, 26, 78];
const WEEKLY_REVENUE = [30, 36, 35, 48, 66, 58, 50];

const DAILY_ORDERS_VS_REFUNDS = [
  { label: "W1", orders: 56, refunds: 12 },
  { label: "W2", orders: 74, refunds: 16 },
  { label: "W3", orders: 44, refunds: 10 },
  { label: "W4", orders: 82, refunds: 18 },
];

const WEEKLY_ORDERS_VS_REFUNDS = [
  { label: "W1", orders: 65, refunds: 14 },
  { label: "W2", orders: 88, refunds: 19 },
  { label: "W3", orders: 57, refunds: 13 },
  { label: "W4", orders: 95, refunds: 21 },
];

const TABS = ["All order", "Completed", "Pending", "Canceled"];

const TRANSACTIONS = [
  { id: "#CUST001", name: "John Doe", date: "01-01-2025", total: "$2,904", method: "CC", status: "Completed" },
  { id: "#CUST001", name: "John Doe", date: "01-01-2025", total: "$2,904", method: "PayPal", status: "Completed" },
  { id: "#CUST001", name: "Emily Davis", date: "01-01-2025", total: "$2,904", method: "PayPal", status: "Pending" },
  { id: "#CUST001", name: "Jane Smith", date: "01-01-2025", total: "$2,904", method: "CC", status: "Canceled" },
  { id: "#CUST002", name: "Michael Brown", date: "01-02-2025", total: "$1,730", method: "CC", status: "Completed" },
  { id: "#CUST003", name: "Sophia Wilson", date: "01-03-2025", total: "$980", method: "PayPal", status: "Pending" },
  { id: "#CUST004", name: "Noah Martinez", date: "01-04-2025", total: "$3,144", method: "CC", status: "Completed" },
  { id: "#CUST005", name: "Olivia Lee", date: "01-05-2025", total: "$1,209", method: "PayPal", status: "Canceled" },
  { id: "#CUST006", name: "Liam Clark", date: "01-06-2025", total: "$2,405", method: "CC", status: "Completed" },
  { id: "#CUST007", name: "Ava Walker", date: "01-07-2025", total: "$840", method: "PayPal", status: "Pending" },
  { id: "#CUST008", name: "William Hall", date: "01-08-2025", total: "$3,201", method: "CC", status: "Completed" },
  { id: "#CUST009", name: "Charlotte Young", date: "01-09-2025", total: "$1,012", method: "PayPal", status: "Completed" },
];

const METRICS = [
  {
    label: "Total Revenue",
    value: "$428,930.00",
    delta: "+12.5%",
    deltaTone: "positive",
    icon: WalletCards,
    iconTone: "brand",
  },
  {
    label: "Avg. Order Value",
    value: "$156.40",
    delta: "+4.2%",
    deltaTone: "positive",
    icon: ShoppingBag,
    iconTone: "brand",
  },
  {
    label: "Acquisition Cost",
    value: "$28.15",
    delta: "-2.1%",
    deltaTone: "negative",
    icon: UserRoundPlus,
    iconTone: "destructive",
  },
  {
    label: "Profit Margin",
    value: "32.4%",
    delta: "+0.8%",
    deltaTone: "positive",
    icon: PieChart,
    iconTone: "positive",
  },
];

function buildSmoothPath(points) {
  if (points.length < 2) return "";

  const path = [`M ${points[0].x} ${points[0].y}`];

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    const previous = points[index - 1] ?? current;
    const afterNext = points[index + 2] ?? next;

    const controlPoint1X = current.x + (next.x - previous.x) / 6;
    const controlPoint1Y = current.y + (next.y - previous.y) / 6;
    const controlPoint2X = next.x - (afterNext.x - current.x) / 6;
    const controlPoint2Y = next.y - (afterNext.y - current.y) / 6;

    path.push(
      `C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${next.x} ${next.y}`
    );
  }

  return path.join(" ");
}

function getStatusClass(status) {
  if (status === "Completed") return "text-primary";
  if (status === "Pending") return "text-accent";
  return "text-destructive";
}

function getStatusDotClass(status) {
  if (status === "Completed") return "bg-primary";
  if (status === "Pending") return "bg-accent";
  return "bg-destructive";
}

function getDeltaBadgeClass(deltaTone) {
  return deltaTone === "negative"
    ? "bg-destructive/10 text-destructive"
    : "bg-accent text-accent-foreground";
}

function Pagination({ totalPages, currentPage, onPageChange }) {
  const pages = useMemo(() => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) return [1, 2, 3, 4, 5, "...", totalPages];
    if (currentPage >= totalPages - 2) return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }, [totalPages, currentPage]);

  return (
    <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-4 text-sm text-muted-foreground md:px-6">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 transition-colors hover:bg-surface-soft"
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </button>
      <div className="flex items-center gap-1">
        {pages.map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className="px-2 py-1">
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`h-8 min-w-8 rounded-md px-2 text-sm transition-colors ${
                page === currentPage
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-surface-soft"
              }`}
            >
              {page}
            </button>
          )
        )}
      </div>
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-bold text-foreground transition-colors hover:bg-surface-soft"
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

const RevenueDashboardPage = () => {
  const [timeframe, setTimeframe] = useState("Daily");
  const [activeTab, setActiveTab] = useState("All order");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [methodFilter, setMethodFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");

  const perPage = 4;
  const revenuePoints = timeframe === "Daily" ? DAILY_REVENUE : WEEKLY_REVENUE;
  const orderBars = timeframe === "Daily" ? DAILY_ORDERS_VS_REFUNDS : WEEKLY_ORDERS_VS_REFUNDS;
  const maxRevenue = Math.max(...revenuePoints);
  const minRevenue = Math.min(...revenuePoints);

  const filteredTransactions = useMemo(() => {
    const byTab =
      activeTab === "All order"
        ? TRANSACTIONS
        : TRANSACTIONS.filter((item) => item.status.toLowerCase() === activeTab.toLowerCase());

    const byMethod =
      methodFilter === "all" ? byTab : byTab.filter((item) => item.method.toLowerCase() === methodFilter.toLowerCase());

    const keyword = search.trim().toLowerCase();
    const bySearch = !keyword
      ? byMethod
      : byMethod.filter((item) =>
          [item.id, item.name, item.date, item.total, item.method, item.status]
            .join(" ")
            .toLowerCase()
            .includes(keyword)
        );

    const sorted = [...bySearch].sort((first, second) => {
      if (sortBy === "total-desc") {
        const firstValue = Number(first.total.replace(/[$,]/g, ""));
        const secondValue = Number(second.total.replace(/[$,]/g, ""));
        return secondValue - firstValue;
      }
      if (sortBy === "total-asc") {
        const firstValue = Number(first.total.replace(/[$,]/g, ""));
        const secondValue = Number(second.total.replace(/[$,]/g, ""));
        return firstValue - secondValue;
      }
      if (sortBy === "date-asc") {
        return first.date.localeCompare(second.date);
      }
      return second.date.localeCompare(first.date);
    });

    return sorted;
  }, [activeTab, search, methodFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / perPage));
  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * perPage, currentPage * perPage);

  const chartPoints = revenuePoints.map((value, index) => {
    const x = 8 + (index / (revenuePoints.length - 1)) * 84;
    const normalized = (value - minRevenue) / Math.max(1, maxRevenue - minRevenue);
    const y = 76 - normalized * 56;
    return { x, y, value, day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index] };
  });
  const linePath = buildSmoothPath(chartPoints);
  const areaPath = `${linePath} L ${chartPoints[chartPoints.length - 1].x} 86 L ${chartPoints[0].x} 86 Z`;

  return (
    <div className="min-h-screen bg-surface-soft px-4 py-6 text-foreground md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <header className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border md:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Financial overview</p>
          <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-text-main md:text-3xl">Revenue Dashboard</h1>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent bg-primary/10 px-3 py-2 text-sm font-semibold text-foreground"
              >
                <CalendarDays className="h-4 w-4 text-primary" />
                Oct 1 - Oct 31, 2023
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map(({ label, value, delta, deltaTone, iconTone, icon: Icon }) => (
            <article key={label} className="rounded-3xl bg-card px-6 py-5 ring-1 ring-border">
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                    iconTone === "destructive"
                      ? "bg-destructive/10 text-destructive"
                      : iconTone === "positive"
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${getDeltaBadgeClass(deltaTone)}`}
                >
                  {deltaTone === "negative" ? <TrendingDown className="h-3.5 w-3.5" /> : <TrendingUp className="h-3.5 w-3.5" />}
                  {delta}
                </span>
              </div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-text-muted">{label}</p>
              <p className="mt-2 text-[2.6rem] font-black tracking-tight text-text-main">{value}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="rounded-3xl bg-card p-5 ring-1 ring-border md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-text-main md:text-lg">Revenue over time</h2>
              <div className="inline-flex rounded-xl bg-surface-soft p-1">
                {["Daily", "Weekly"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeframe(item)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      timeframe === item
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-32 rounded-3xl bg-background p-2 md:h-36 md:p-3">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                <line x1="6" y1="24" x2="94" y2="24" className="stroke-border" />
                <line x1="6" y1="52" x2="94" y2="52" className="stroke-border" />
                <line x1="6" y1="86" x2="94" y2="86" className="stroke-border" />
                <path d={areaPath} className="fill-primary/10" />
                <path d={linePath} className="fill-none stroke-primary stroke-[2.8]" vectorEffect="non-scaling-stroke" />
                {chartPoints.map((point) => (
                  <g key={point.day}>
                    <circle cx={point.x} cy={point.y} r="2.4" className="fill-primary/0 hover:fill-primary/20" />
                    <title>{`${point.day}: ${point.value}k revenue`}</title>
                  </g>
                ))}
              </svg>
            </div>
            <div className="mt-3 grid grid-cols-7 text-center text-xs font-semibold text-muted-foreground">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </article>

          <article className="rounded-3xl bg-card p-5 ring-1 ring-border md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-bold text-text-main md:text-lg">Orders vs Refunds</h2>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mb-4 flex items-center gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" /> Orders
              </span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-destructive" /> Refunds
              </span>
            </div>
            <div className="grid h-52 grid-cols-4 items-end gap-4 rounded-2xl bg-surface-soft p-4">
              {orderBars.map((entry) => (
                <div key={entry.label} className="flex flex-col items-center gap-1">
                  <div className="flex h-36 flex-col items-center justify-end gap-1">
                    <div
                      className={`w-5 rounded-t-full bg-primary ${
                        entry.orders > 90 ? "h-36" : entry.orders > 70 ? "h-28" : entry.orders > 50 ? "h-20" : "h-14"
                      }`}
                    >
                      <title>{`${entry.label}: ${entry.orders} orders`}</title>
                    </div>
                    <div className="h-3 w-4 rounded-t-full bg-destructive/30">
                      <title>{`${entry.label}: ${entry.refunds} refunds`}</title>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide text-muted-foreground/80">WK{entry.label.slice(1)}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
          <div className="space-y-4 border-b border-border p-5 md:p-6">
            <h2 className="text-lg font-extrabold text-text-main">Recent Transactions</h2>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap gap-1 rounded-xl bg-surface-soft p-1">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === tab
                        ? "bg-card text-primary ring-1 ring-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                    {tab === "All order" && (
                      <span className="ml-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
                        {TRANSACTIONS.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search payment history"
                    className="h-10 min-w-64 rounded-xl border border-transparent bg-primary/10 pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-border"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setMethodFilter((prev) => (prev === "all" ? "CC" : prev === "CC" ? "PayPal" : "all"));
                    setCurrentPage(1);
                  }}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border text-muted-foreground ${
                    methodFilter === "all" ? "border-border bg-card" : "border-primary/20 bg-primary/10 text-primary"
                  }`}
                  title="Toggle payment filter"
                >
                  <ListFilter className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSortBy((prev) => (prev === "date-desc" ? "total-desc" : prev === "total-desc" ? "total-asc" : "date-desc"));
                    setCurrentPage(1);
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground"
                  title="Toggle sort mode"
                >
                  <ArrowUpDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setMethodFilter("all");
                    setSortBy("date-desc");
                    setCurrentPage(1);
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground"
                  title="Reset table controls"
                >
                  <Ellipsis className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-surface-soft text-left text-xs font-bold uppercase tracking-wide text-text-muted">
                <tr>
                  <th className="px-4 py-3 md:px-6">Customer Id</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3 text-text-main">Status</th>
                  <th className="px-4 py-3 text-right md:px-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {paginatedTransactions.map((transaction) => (
                  <tr key={`${transaction.id}-${transaction.name}-${transaction.date}`} className="text-sm">
                    <td className="px-4 py-4 font-semibold text-text-main md:px-6">{transaction.id}</td>
                    <td className="px-4 py-4 text-foreground">{transaction.name}</td>
                    <td className="px-4 py-4 text-muted-foreground">{transaction.date}</td>
                    <td className="px-4 py-4 font-semibold text-text-main">{transaction.total}</td>
                    <td className="px-4 py-4 text-foreground">{transaction.method}</td>
                    <td className={`px-4 py-6 font-semibold ${getStatusClass(transaction.status)}`}>
                      <span className="inline-flex items-center gap-3 text-[1.02rem] leading-none">
                        <span className={`h-2 w-2 rounded-full ${getStatusDotClass(transaction.status)}`} />
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right md:px-6">
                      <button type="button" className="text-sm font-semibold text-primary transition-opacity hover:opacity-80">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
                {paginatedTransactions.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">
                      No transactions match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
        </section>
      </div>
    </div>
  );
};

export default RevenueDashboardPage;
