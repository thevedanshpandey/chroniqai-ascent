import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";

type ScalePreset = "two" | "threeFour" | "fivePlus";
type RevenueModel = "retainer" | "oneTime";

const PROFILE_TIERS: Record<
  ScalePreset,
  {
    label: string;
    subtitle: string;
    monthlyOutreach: number;
    monthlyReplies: number;
    monthlyMeetings: number;
  }
> = {
  two: {
    label: "2 Executive Profiles",
    subtitle: "Focused founder-led setup",
    monthlyOutreach: 900,
    monthlyReplies: 74,
    monthlyMeetings: 20,
  },
  threeFour: {
    label: "3–4 Team Profiles",
    subtitle: "Recommended balanced setup",
    monthlyOutreach: 1800,
    monthlyReplies: 148,
    monthlyMeetings: 35,
  },
  fivePlus: {
    label: "5+ Team Profiles",
    subtitle: "Larger outreach team",
    monthlyOutreach: 2800,
    monthlyReplies: 230,
    monthlyMeetings: 50,
  },
};

const CLOSE_RATES = [15, 20, 25, 30];

interface RevenueFunnelSectionProps {
  onOpenAudit: () => void;
}

export function RevenueFunnelSection({ onOpenAudit }: RevenueFunnelSectionProps) {
  const [tier, setTier] = useState<ScalePreset>("threeFour");
  const [revenueModel, setRevenueModel] = useState<RevenueModel>("retainer");
  const [dealValue, setDealValue] = useState<number>(5000);
  const [closeRate, setCloseRate] = useState<number>(20);

  const selectedTier = PROFILE_TIERS[tier];

  const calculations = useMemo(() => {
    // Explicit verified math:
    // New clients per month = qualified meetings × close rate
    // New monthly revenue / MRR added per month = new clients × client value
    // Month-end MRR = previous MRR + new MRR (explicitly assumes 0% churn for illustration)
    const newClientsPerMonth = (selectedTier.monthlyMeetings * closeRate) / 100;
    const monthlyNewRevenue = Math.round(newClientsPerMonth * dealValue);

    const trajectory = [1, 2, 3, 4, 5, 6].map((monthIdx) => ({
      month: `Month ${monthIdx}`,
      value: Math.round(monthIdx * monthlyNewRevenue),
    }));

    const monthThreePoint = trajectory[2];
    const monthSixPoint = trajectory[5];

    return {
      newClientsPerMonth: Number.isInteger(newClientsPerMonth)
        ? String(newClientsPerMonth)
        : newClientsPerMonth.toFixed(1),
      monthlyNewRevenue,
      monthSixEndValue: monthSixPoint.value,
      monthThreePoint,
      monthSixPoint,
      trajectory,
    };
  }, [selectedTier.monthlyMeetings, dealValue, closeRate]);

  const isRetainer = revenueModel === "retainer";

  return (
    <section
      id="calculator"
      className="relative py-10 sm:py-24 bg-[#05080F] border-t border-[#1B2738] text-left scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[12%] w-[520px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.12)_0%,transparent_70%)] blur-[70px]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10 space-y-6 sm:space-y-10">
        {/* Header & Model Toggle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end pb-5 sm:pb-7 border-b border-[#1B2738]">
          <div className="lg:col-span-7 space-y-2">
            <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
              Interactive Pipeline Estimator
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.65rem, 3.4vw, 3.1rem)" }}
            >
              Estimate your meeting and revenue capacity.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end justify-end gap-3">
            <p className="font-sans text-sm text-[#BFC9D8] leading-relaxed lg:text-right max-w-md">
              Model your numbers using recurring monthly retainers or one-time project engagements.
            </p>
            <div
              role="group"
              aria-label="Revenue model"
              className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-lg bg-[#0C1320] border border-[#1B2738] gap-1 sm:gap-0"
            >
              <button
                type="button"
                onClick={() => setRevenueModel("retainer")}
                className={`min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-md font-sans text-xs font-medium transition-colors cursor-pointer truncate ${
                  isRetainer
                    ? "bg-[#0066FF] text-[#F5F7FA]"
                    : "text-[#A0AEC0] hover:text-[#F5F7FA]"
                }`}
              >
                Monthly Retainers
              </button>
              <button
                type="button"
                onClick={() => setRevenueModel("oneTime")}
                className={`min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-md font-sans text-xs font-medium transition-colors cursor-pointer truncate ${
                  !isRetainer
                    ? "bg-[#0066FF] text-[#F5F7FA]"
                    : "text-[#A0AEC0] hover:text-[#F5F7FA]"
                }`}
              >
                One-Time Projects
              </button>
            </div>
          </div>
        </div>

        {/* Open Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
          {/* Left Simplified Controls */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-7">
            {/* Control 1: Active Profiles */}
            <div className="space-y-2">
              <label className="block font-sans text-xs font-medium text-[#BFC9D8]">
                1. Team LinkedIn profiles available
              </label>
              <div className="divide-y divide-[#1B2738] border-y border-[#1B2738]">
                {(["two", "threeFour", "fivePlus"] as ScalePreset[]).map((key) => {
                  const item = PROFILE_TIERS[key];
                  const active = tier === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTier(key)}
                      className={`w-full min-h-[48px] py-2.5 sm:py-3.5 px-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? "bg-[#0066FF]/12 text-[#F5F7FA]"
                          : "bg-transparent text-[#A0AEC0] hover:bg-[#080D16]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                            active ? "bg-[#4295FF]" : "bg-[#1B2738]"
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="font-display text-sm font-medium text-[#F5F7FA]">
                            {item.label}
                          </div>
                          <div className="font-sans text-xs text-[#8A99AD]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#4295FF] tabular-nums shrink-0">
                        ~{item.monthlyMeetings} calls/mo
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Control 2: Client Deal Value */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs gap-2">
                <label htmlFor="deal-value-slider" className="font-medium text-[#BFC9D8]">
                  {isRetainer
                    ? "2. Monthly retainer per client"
                    : "2. One-time project fee per client"}
                </label>
                <span className="font-mono text-sm font-semibold text-[#4295FF] tabular-nums">
                  ${dealValue.toLocaleString()}
                  {isRetainer ? "/mo" : ""}
                </span>
              </div>
              <div className="min-h-[44px] flex items-center">
                <input
                  id="deal-value-slider"
                  type="range"
                  min={2500}
                  max={15000}
                  step={500}
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="chroniq-slider w-full cursor-pointer"
                />
              </div>
              <div className="flex justify-between font-mono text-[11px] text-[#8A99AD] tabular-nums">
                <span>$2,500{isRetainer ? "/mo" : ""}</span>
                <span>$15,000+{isRetainer ? "/mo" : ""}</span>
              </div>
            </div>

            {/* Control 3: Close Rate */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#BFC9D8]">
                3. Your sales call close rate
              </div>
              <div className="grid grid-cols-4 gap-2">
                {CLOSE_RATES.map((rate) => {
                  const active = closeRate === rate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setCloseRate(rate)}
                      className={`min-h-[44px] py-2 rounded-lg border font-mono text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                        active
                          ? "bg-[#0066FF] border-[#4295FF] text-[#F5F7FA]"
                          : "bg-[#080D16] border-[#1B2738] text-[#BFC9D8] hover:text-[#F5F7FA]"
                      }`}
                    >
                      {rate}%
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Open Results & Chart */}
          <div className="lg:col-span-7 lg:pl-10 lg:border-l lg:border-[#1B2738] space-y-5 sm:space-y-7">
            {/* Verified KPI Output Row */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pb-4 sm:pb-6 border-b border-[#1B2738]">
              <div>
                <div className="font-sans text-[11px] sm:text-xs text-[#8A99AD]">
                  Calls / Mo
                </div>
                <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F5F7FA] tabular-nums mt-1">
                  ~{selectedTier.monthlyMeetings}
                </div>
                <div className="font-mono text-[10px] sm:text-xs text-[#A0AEC0] tabular-nums mt-0.5 sm:mt-1">
                  {calculations.newClientsPerMonth} clients/mo
                </div>
              </div>

              <div>
                <div className="font-sans text-[11px] sm:text-xs text-[#8A99AD]">
                  {isRetainer ? "New MRR / Mo" : "Monthly Rev"}
                </div>
                <div className="font-display text-xl sm:text-3xl lg:text-4xl font-semibold text-[#F5F7FA] tabular-nums mt-1">
                  ${calculations.monthlyNewRevenue.toLocaleString()}
                </div>
                <div className="font-sans text-[10px] sm:text-xs text-[#A0AEC0] mt-0.5 sm:mt-1">
                  {isRetainer ? "Added monthly" : "Monthly billing"}
                </div>
              </div>

              <div>
                <div className="font-sans text-[11px] sm:text-xs text-[#4295FF]">
                  {isRetainer ? "Month-6 MRR" : "6-Mo Total"}
                </div>
                <div className="font-display text-xl sm:text-3xl lg:text-4xl font-semibold text-[#4295FF] tabular-nums mt-1">
                  ${calculations.monthSixEndValue.toLocaleString()}
                  {isRetainer ? <span className="text-xs sm:text-base font-normal text-[#A0AEC0]">/mo</span> : null}
                </div>
                <div className="font-sans text-[10px] sm:text-xs text-[#27D9A1] mt-0.5 sm:mt-1">
                  {isRetainer ? "Growing MRR" : "Cumulative total"}
                </div>
              </div>
            </div>

            {/* Linear Accumulation Chart */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#BFC9D8]">
                  {isRetainer
                    ? "Illustrative 6-Month Active MRR (Month-End = Previous MRR + New MRR)"
                    : "Illustrative 6-Month Cumulative Project Revenue"}
                </span>
                <span className="font-sans text-[#8A99AD]">
                  Illustrative projection
                </span>
              </div>

              <div className="w-full h-[185px] sm:h-[215px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={calculations.trajectory}
                    margin={{ top: 14, right: 14, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="calcCurveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0066FF" stopOpacity={0.42} />
                        <stop offset="95%" stopColor="#0066FF" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#A0AEC0", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#8A99AD", fontSize: 11, fontFamily: "Geist Mono" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${Math.round(v / 1000)}K`}
                    />
                    <Tooltip
                      allowEscapeViewBox={{ x: false, y: false }}
                      wrapperStyle={{ zIndex: 20 }}
                      contentStyle={{
                        backgroundColor: "#0C1320",
                        border: "1px solid #1B2738",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#F5F7FA",
                      }}
                      formatter={(val: number) => [
                        `$${val.toLocaleString()}${isRetainer ? "/mo" : ""}`,
                        isRetainer ? "Illustrative Month-End MRR" : "Illustrative Cumulative Project Revenue",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#4295FF"
                      strokeWidth={2.25}
                      fill="url(#calcCurveFill)"
                    />
                    <ReferenceDot
                      x={calculations.monthThreePoint.month}
                      y={calculations.monthThreePoint.value}
                      r={4}
                      fill="#0066FF"
                      stroke="#F5F7FA"
                      strokeWidth={1.5}
                    />
                    <ReferenceDot
                      x={calculations.monthSixPoint.month}
                      y={calculations.monthSixPoint.value}
                      r={5}
                      fill="#27D9A1"
                      stroke="#05080F"
                      strokeWidth={1.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Transparent Formula Disclosure + Contextual CTA */}
            <div className="pt-5 border-t border-[#1B2738] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-md">
                <div className="font-mono text-xs text-[#BFC9D8] tabular-nums">
                  {selectedTier.monthlyMeetings} meetings × {closeRate}% close rate = {calculations.newClientsPerMonth} clients × ${dealValue.toLocaleString()} = ${calculations.monthlyNewRevenue.toLocaleString()}/mo
                </div>
                <p className="font-sans text-xs text-[#8A99AD] leading-relaxed">
                  {isRetainer
                    ? "Illustrative projection assuming 0% monthly churn for simplicity (actual retention varies). Not a guarantee of specific revenue."
                    : "Illustrative projection based on your inputs and past benchmarks—not a guarantee of specific revenue."}
                </p>
              </div>

              <LuxuryButton
                type="button"
                variant="primary"
                size="default"
                onClick={onOpenAudit}
                className="w-full sm:w-auto shrink-0"
              >
                <span>Book a Free Strategy Call</span>
                <ArrowRight size={15} />
              </LuxuryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
