import Link from "next/link";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Pricing } from "@/components/marketing/pricing";

export default function HomePage() {
  return (
    <main>
      <section className="py-28 text-center px-4">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          {brand.tagline}
        </h1>
        <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
          {brand.description}
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/register">Get Started Free</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#pricing">View Pricing</Link>
          </Button>
        </div>
      </section>

      <section id="pricing" className="py-24 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Simple, transparent pricing
          </h2>
          <Pricing />
        </div>
      </section>
    </main>
  );
}
