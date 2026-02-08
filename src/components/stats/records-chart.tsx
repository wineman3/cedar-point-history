"use client";

import { Coaster } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface RecordsChartProps {
  coasters: Coaster[];
}

export function RecordsChart({ coasters }: RecordsChartProps) {
  const tallest = [...coasters]
    .sort((a, b) => b.height - a.height)
    .slice(0, 5)
    .map((c) => ({ name: c.name, value: c.height }));

  const fastest = [...coasters]
    .sort((a, b) => b.speed - a.speed)
    .slice(0, 5)
    .map((c) => ({ name: c.name, value: c.speed }));

  const longest = [...coasters]
    .sort((a, b) => b.length - a.length)
    .slice(0, 5)
    .map((c) => ({ name: c.name, value: c.length }));

  const charts = [
    { title: "Tallest (ft)", data: tallest, color: "#d4271b" },
    { title: "Fastest (mph)", data: fastest, color: "#3b82f6" },
    { title: "Longest (ft)", data: longest, color: "#f59e0b" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {charts.map((chart) => (
        <Card key={chart.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{chart.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={chart.data}
                layout="vertical"
                margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
              >
                <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tick={{ fill: "#e2e8f0", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #1e293b",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                  itemStyle={{ color: "#e2e8f0" }}
                />
                <Bar dataKey="value" fill={chart.color} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
