"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export function Pricing() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleUpgrade(priceId: string) {
    if (!session) {
      router.push("/register");
      return;
    }
    setLoading(priceId);
    try {
      const res = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto px-4">
      {brand.plans.map((plan) => (
        <Card key={plan.id} className={plan.popular ? "border-primary shadow-lg" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between mb-1">
              <CardTitle className="text-lg">{plan.name}</CardTitle>
              {plan.popular && <Badge>Popular</Badge>}
            </div>
            <CardDescription>{plan.description}</CardDescription>
            <div className="pt-2">
              <span className="text-4xl font-bold">{formatPrice(plan.price)}</span>
              {plan.price > 0 && (
                <span className="text-muted-foreground text-sm">/mo</span>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            {plan.stripePriceId ? (
              <Button
                className="w-full"
                variant={plan.popular ? "default" : "outline"}
                loading={loading === plan.stripePriceId}
                onClick={() => handleUpgrade(plan.stripePriceId as string)}
              >
                Upgrade to {plan.name}
              </Button>
            ) : (
              <Button asChild className="w-full" variant="outline">
                <a href={session ? "/dashboard/billing" : "/register"}>
                  Get started free
                </a>
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
