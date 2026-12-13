"use client";

import { useState } from "react";
import type { RevenuePoint } from "@/data/dashboard";
import { useLocale } from "@/components/providers/LocaleProvider";

interface RevenueChartProps {
  data: RevenuePoint[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  const { isEn, pick } = useLocale();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);
  const peakIdx = data.reduce(
    (best, item, idx, arr) => (item.revenue > arr[best].revenue ? idx : best),
    0,
  );

  const activePoint =
    hoveredIdx !== null ? data[hoveredIdx] : data[peakIdx];

  return (
    <div className="flex flex-col gap-6">
      {/* Dynamic summary strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-onyx-border/80 bg-onyx-bg/70 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-onyx-icon shadow-[0_0_10px_var(--onyx-icon)]" />
          <span className="text-xs sm:text-sm font-medium text-onyx-muted">
            {hoveredIdx !== null
              ? pick("الفترة المحددة:", "Selected period:")
              : pick("أعلى أداء:", "Peak performance:")}{" "}
            <strong className="text-onyx-text">
              {isEn ? activePoint.labelEn : activePoint.label}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm tabular-nums">
          <span className="font-bold text-onyx-icon">
            ${activePoint.revenue.toLocaleString("en-US")}
          </span>
          <span className="text-onyx-muted">
            {activePoint.bookings} {pick("حجز", "bookings")}
          </span>
        </div>
      </div>

      {/* Bars container */}
      <div className="relative pt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between"
        >
          {[0, 1, 2, 3].map((line) => (
            <div
              key={line}
              className="w-full border-t border-dashed border-onyx-border/60"
            />
          ))}
        </div>

        <div
          className="relative grid items-end gap-2 sm:gap-3 h-56 sm:h-64"
          style={{
            gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
          }}
        >
          {data.map((point, idx) => {
            const pct = Math.max(
              10,
              Math.round((point.revenue / maxRevenue) * 100),
            );
            const isActive =
              hoveredIdx === idx || (hoveredIdx === null && idx === peakIdx);

            return (
              <div
                key={point.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                tabIndex={0}
                className="group relative flex flex-col items-center justify-end h-full outline-none cursor-pointer"
              >
                <div
                  className={`mb-2 px-2 py-1 rounded-lg border text-[11px] font-bold tabular-nums whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "opacity-100 translate-y-0 border-onyx-icon/40 bg-onyx-elevated text-onyx-icon shadow-md"
                      : "opacity-0 translate-y-1 border-transparent pointer-events-none"
                  }`}
                >
                  ${point.revenue.toLocaleString("en-US")}
                </div>

                <div className="w-full max-w-[44px] flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-xl transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-onyx-icon/60 via-onyx-icon to-cyan-300 shadow-[0_0_24px_-4px_var(--onyx-glow)]"
                        : "bg-onyx-elevated border border-onyx-border/80 group-hover:bg-onyx-icon/40"
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>

                <span
                  className={`mt-3 text-[10px] sm:text-xs font-medium truncate max-w-full transition-colors ${
                    isActive
                      ? "text-onyx-text font-semibold"
                      : "text-onyx-muted"
                  }`}
                >
                  {isEn ? point.labelEn : point.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
