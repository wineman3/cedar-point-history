import { Coaster } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CoasterCardProps {
  coaster: Coaster;
}

const statRows: { label: string; getValue: (c: Coaster) => string }[] = [
  { label: "Type", getValue: (c) => c.type },
  { label: "Height", getValue: (c) => `${c.height} ft` },
  { label: "Speed", getValue: (c) => `${c.speed} mph` },
  { label: "Length", getValue: (c) => `${c.length.toLocaleString()} ft` },
  { label: "Inversions", getValue: (c) => String(c.inversions) },
  { label: "Manufacturer", getValue: (c) => c.manufacturer },
  {
    label: "Years Active",
    getValue: (c) =>
      c.yearClosed
        ? `${c.yearOpened} - ${c.yearClosed}`
        : `${c.yearOpened} - Present`,
  },
];

export function CoasterCard({ coaster }: CoasterCardProps) {
  return (
    <Card className="glow-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">{coaster.name}</CardTitle>
          <Badge
            variant={coaster.status === "operating" ? "success" : "destructive"}
          >
            {coaster.status === "operating" ? "Operating" : "Defunct"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <p className="text-text-muted leading-relaxed">{coaster.description}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {statRows.map(({ label, getValue }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-[var(--rounded-base)] bg-bg-card-hover/50 px-4 py-3"
            >
              <span className="text-sm text-text-muted">{label}</span>
              <span className="text-sm font-bold text-text">
                {getValue(coaster)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
