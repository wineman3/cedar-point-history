import { notFound } from "next/navigation";
import Link from "next/link";
import { coasters, getCoasterBySlug } from "@/lib/data";
import { CoasterCard } from "@/components/stats/coaster-card";
import { Button } from "@/components/ui/button";

interface CoasterPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return coasters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CoasterPageProps) {
  const { slug } = await params;
  const coaster = getCoasterBySlug(slug);
  if (!coaster) return { title: "Not Found" };
  return {
    title: `${coaster.name} — Cedar Point Through the Years`,
    description: coaster.description,
  };
}

export default async function CoasterPage({ params }: CoasterPageProps) {
  const { slug } = await params;
  const coaster = getCoasterBySlug(slug);

  if (!coaster) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm">
            &larr; Back to Timeline
          </Button>
        </Link>
      </div>
      <CoasterCard coaster={coaster} />
    </main>
  );
}
