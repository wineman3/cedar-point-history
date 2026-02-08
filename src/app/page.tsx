import { coasters, getOperatingCoasters } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { TimelineChart } from "@/components/stats/timeline-chart";
import { RecordsChart } from "@/components/stats/records-chart";
import { DecadeChart } from "@/components/stats/decade-chart";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const operating = getOperatingCoasters();
  const oldest = [...operating].sort((a, b) => a.yearOpened - b.yearOpened)[0];
  const tallest = [...coasters].sort((a, b) => b.height - a.height)[0];
  const fastest = [...coasters].sort((a, b) => b.speed - a.speed)[0];

  const stats = [
    { label: "Total Coasters", value: coasters.length, color: "text-main" },
    { label: "Currently Operating", value: operating.length, color: "text-emerald-400" },
    {
      label: "Oldest Operating",
      value: oldest?.name ?? "-",
      sub: oldest ? `Since ${oldest.yearOpened}` : undefined,
      color: "text-accent",
    },
    {
      label: "Tallest Ever",
      value: `${tallest?.height} ft`,
      sub: tallest?.name,
      color: "text-blue-400",
    },
    {
      label: "Fastest Ever",
      value: `${fastest?.speed} mph`,
      sub: fastest?.name,
      color: "text-purple-400",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="text-gradient">Cedar Point</span>{" "}
          <span className="text-text">Through the Years</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-text-muted">
          A visual history of every roller coaster at America&apos;s Roller
          Coast — from 1912 to today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <Card key={s.label} className="glow-border-hover transition-shadow">
            <CardContent className="flex flex-col items-center gap-1 p-4 text-center">
              <p className={`text-2xl font-bold sm:text-3xl ${s.color}`}>
                {s.value}
              </p>
              <p className="text-sm font-medium text-text">{s.label}</p>
              {s.sub && (
                <p className="text-xs text-text-muted">{s.sub}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Timeline */}
      <div className="mb-10">
        <TimelineChart coasters={coasters} />
      </div>

      {/* Records */}
      <div className="mb-10">
        <RecordsChart coasters={coasters} />
      </div>

      {/* Decade Breakdown */}
      <div className="mb-10">
        <DecadeChart coasters={coasters} />
      </div>

      {/* All Coasters List */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-xl font-bold text-text">All Coasters</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...coasters]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/coaster/${c.slug}`}
                  className="flex items-center justify-between rounded-[var(--rounded-base)] bg-bg-card-hover/50 px-4 py-3 transition-colors hover:bg-bg-card-hover"
                >
                  <span className="text-sm font-medium text-text">
                    {c.name}
                  </span>
                  <Badge
                    variant={
                      c.status === "operating" ? "success" : "destructive"
                    }
                  >
                    {c.yearOpened}
                  </Badge>
                </Link>
              ))}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
