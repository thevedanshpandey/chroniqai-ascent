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

const TRAJECTORY_DATA = [
  { month: "Month 1", gravity: 18, legacy: 42 },
  { month: "Month 2", gravity: 31, legacy: 14 },
  { month: "Month 3", gravity: 48, legacy: 38 },
  { month: "Month 4", gravity: 64, legacy: 11 },
  { month: "Month 5", gravity: 82, legacy: 29 },
  { month: "Month 6", gravity: 98, legacy: 15 },
];

const COMPARISON_POINTS = [
  {
    title: "Timing before volume",
    legacy: "Scraped cold lists ignore whether a buyer actually needs help right now.",
    gravity: "Outreach starts around real company growth, hiring, or expansion events.",
  },
  {
    title: "Founder tone over templates",
    legacy: "Generic sequences get ignored and erode your market reputation.",
    gravity: "1-to-1 messages written in your authentic voice across executive profiles.",
  },
  {
    title: "Steady weekly meetings",
    legacy: "Revenue swings sharply whenever referrals pause or reps turn over.",
    gravity: "Qualified sales conversations placed directly on your calendar each week.",
  },
];

export function AcquisitionComparisonSection() {
  return (
    <section
      id="problem"
      className="relative py-12 sm:py-24 bg-[#05080F] text-left overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-12">
        {/* Asymmetric Top Editorial + Layered Trajectory Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-sans text-xs font-medium tracking-[0.04em] text-[#4295FF]">
              Why Most Outbound Fails
            </div>
            <h2
              className="font-display font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F7FA] [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
            >
              Your pipeline shouldn&apos;t depend on chance.
            </h2>
            <p className="font-sans text-base text-[#BFC9D8] leading-relaxed">
              Referrals slow down without warning, and automated cold blasts damage your reputation. Most founders stay caught between quiet quarters and manual inbox chasing.
            </p>

            {/* Open Legend */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-sans">
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <span className="w-5 h-0.5 bg-[#4295FF] rounded-full" />
                <span>ChroniqAI Gravity System</span>
              </div>
              <div className="flex items-center gap-2 text-[#8A99AD]">
                <span className="w-5 h-0.5 border-t border-dashed border-[#8A99AD]" />
                <span>Referrals &amp; Cold Blasts</span>
              </div>
            </div>
          </div>

          {/* Wide Atmospheric Contrast Chart */}
          <div className="lg:col-span-7 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 bg-[radial-gradient(ellipse_at_60%_40%,rgba(0,102,255,0.16),transparent_68%)]"
            />
            <div className="relative pt-4 pb-2 border-t border-b border-[#1B2738]">
              <div className="flex items-center justify-between text-xs text-[#8A99AD] mb-3">
                <span>Monthly qualified pipeline momentum</span>
                <span>Conceptual illustration</span>
              </div>

              <div className="w-full h-[240px] sm:h-[265px]">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart
                    data={TRAJECTORY_DATA}
                    margin={{ top: 18, right: 16, left: -24, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="gravityAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0066FF" stopOpacity={0.38} />
                        <stop offset="95%" stopColor="#0066FF" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148,163,184,0.08)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#8A99AD", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={false}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      allowEscapeViewBox={{ x: false, y: false }}
                      wrapperStyle={{ zIndex: 20 }}
                      contentStyle={{
                        backgroundColor: "#0C1320",
                        border: "1px solid #1B2738",
                        borderRadius: "10px",
                        fontSize: "12px",
                        color: "#F5F7FA",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="legacy"
                      name="Referrals & Cold Blasts"
                      stroke="#8A99AD"
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                      fill="transparent"
                      isAnimationActive={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="gravity"
                      name="ChroniqAI Gravity"
                      stroke="#4295FF"
                      strokeWidth={2.5}
                      fill="url(#gravityAreaGrad)"
                      isAnimationActive={false}
                    />
                    <ReferenceDot
                      x="Month 6"
                      y={98}
                      r={5}
                      fill="#4295FF"
                      stroke="#05080F"
                      strokeWidth={2}
                    />
                    <ReferenceDot
                      x="Month 4"
                      y={11}
                      r={4}
                      fill="#8A99AD"
                      stroke="#05080F"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#8A99AD]">
                  Dry spells hit whenever referrals slow down
                </span>
                <span className="text-[#4295FF] font-medium">
                  Consistent weekly call flow
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Open 3-Column Hairline Contrast Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#1B2738]">
          {COMPARISON_POINTS.map((pt, idx) => (
            <div key={pt.title} className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-[#4295FF] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                  {pt.title}
                </h3>
              </div>
              <p className="font-sans text-sm text-[#8A99AD] leading-relaxed">
                {pt.legacy}
              </p>
              <p className="font-sans text-sm text-[#F5F7FA] leading-relaxed">
                {pt.gravity}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
