"use client";

import { Coaster } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

interface TimelineChartProps {
  coasters: Coaster[];
}

export function TimelineChart({ coasters }: TimelineChartProps) {
  const currentYear = new Date().getFullYear();
  const minYear = 1910;
  const maxYear = currentYear + 2;
  const totalSpan = maxYear - minYear;

  const sorted = [...coasters].sort((a, b) => a.yearOpened - b.yearOpened);

  // Generate decade tick marks
  const decades: number[] = [];
  for (let y = Math.ceil(minYear / 10) * 10; y <= maxYear; y += 10) {
    decades.push(y);
  }

  // Fewer labels on mobile to prevent overlap
  const mobileDecades = decades.filter((y) => y % 20 === 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Coaster Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Decade axis - mobile: full width, desktop: offset for side labels */}
        <div className="relative mb-1 h-6 sm:ml-[170px]">
          {/* Mobile decade labels (every 20 years) */}
          {mobileDecades.map((year) => (
            <span
              key={`m-${year}`}
              className="absolute text-[10px] text-text-muted -translate-x-1/2 sm:hidden"
              style={{ left: `${((year - minYear) / totalSpan) * 100}%` }}
            >
              {year}
            </span>
          ))}
          {/* Desktop decade labels (every 10 years) */}
          {decades.map((year) => (
            <span
              key={year}
              className="absolute hidden text-[10px] text-text-muted -translate-x-1/2 sm:inline"
              style={{ left: `${((year - minYear) / totalSpan) * 100}%` }}
            >
              {year}
            </span>
          ))}
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-0 sm:gap-1">
          {sorted.map((c) => {
            const startPct = ((c.yearOpened - minYear) / totalSpan) * 100;
            const endYear = c.yearClosed ?? currentYear;
            const widthPct = ((endYear - c.yearOpened) / totalSpan) * 100;
            const isOperating = c.status === "operating";

            return (
              <Link
                key={c.slug}
                href={`/coaster/${c.slug}`}
                className="group rounded px-1 py-1 transition-colors hover:bg-bg-card-hover/50 sm:flex sm:items-center sm:gap-2 sm:px-0 sm:py-0.5"
              >
                {/* Mobile: name + year range on one line above bar */}
                <div className="flex items-baseline justify-between sm:hidden">
                  <span className="truncate text-[11px] font-medium text-text-muted transition-colors group-hover:text-text">
                    {c.name}
                  </span>
                  <span className="ml-2 shrink-0 text-[10px] text-text-muted">
                    {c.yearOpened}&#8202;-&#8202;{c.yearClosed ?? "now"}
                  </span>
                </div>
                {/* Desktop: side label */}
                <span className="hidden w-[162px] shrink-0 truncate text-right text-xs font-medium text-text-muted transition-colors group-hover:text-text sm:inline">
                  {c.name}
                </span>
                {/* Timeline bar */}
                <div className="relative mt-0.5 h-4 flex-1 sm:mt-0">
                  {/* Decade grid lines */}
                  {decades.map((year) => (
                    <div
                      key={year}
                      className="absolute top-0 h-full w-px bg-border/40"
                      style={{ left: `${((year - minYear) / totalSpan) * 100}%` }}
                    />
                  ))}
                  {/* Lifespan bar */}
                  <div
                    className={`absolute top-0.5 h-3 rounded-full transition-all ${
                      isOperating
                        ? "bg-blue-500 group-hover:bg-blue-400"
                        : "bg-gray-600 group-hover:bg-gray-500"
                    }`}
                    style={{
                      left: `${startPct}%`,
                      width: `${Math.max(widthPct, 0.5)}%`,
                    }}
                    title={`${c.yearOpened} - ${c.yearClosed ?? "Present"}`}
                  />
                </div>
                {/* Desktop: year range */}
                <span className="hidden w-[80px] shrink-0 text-[11px] text-text-muted sm:block">
                  {c.yearOpened}&#8202;-&#8202;{c.yearClosed ?? "now"}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center gap-6 text-xs text-text-muted">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            <span>Operating</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gray-600" />
            <span>Defunct</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
