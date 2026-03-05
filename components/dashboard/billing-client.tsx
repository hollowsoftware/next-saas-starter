"use client";

import { useState } from "react";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface SerializedSubscription {
  status: string | null;
  stripePriceId: string | null;
  stripeCustomerId: string | null;
  currentPeriodEnd: string | null;
}

interface BillingClientProps {
  subscription: SerializedSubscription | null;
  plans: typeof brand.plans;
}

export function BillingClient({ subscription, plans }: BillingClientProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const isActive = subscription?.status === "active";
  const currentPriceId = subscription?.stripePriceId;

  async function handleCheckout(priceId: string) {
    setLoading(priceId);
    const res = await fetch("/api/stripe/create-checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });
    const { url } = await res.json();
    if (url) window.location.href = url;
    setLoading(null);
  }

  async function handlePortal() {
    setLoading("portal");
    const res = await fetch("/api/stripe/create-portal", { method: "POST" });
    const { url } = await res.json();
    if (url) window.location.href = url;
    setLoading(null);
  }

  return (
    <div className="space-y-6">
      {isActive && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Active Subscription</CardTitle>
            {subscription?.currentPeriodEnd && (
              <p className="text-sm text-muted-foreground">
                Renews {subscription.currentPeriodEnd}
              </p>
            )}
          </CardHeader>
          <CardFooter>
            <Button variant="outline" loading={loading === "portal"} onClick={handlePortal}>
              Manage Billing
            </Button>
          </CardFooter>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => {
          const priceId = plan.stripePriceId || null;
          const isCurrent = priceId && priceId === currentPriceId;

          return (
            <Card key={plan.id} className={plan.popular ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{plan.name}</CardTitle>
                  {plan.popular && <Badge>Popular</Badge>}
                  {isCurrent && <Badge variant="secondary">Current</Badge>}
                </div>
                <div className="text-3xl font-bold mt-1">
                  {formatPrice(plan.price)}
                  {plan.price > 0 && (
                    <span className="text-sm font-normal text-muted-foreground">/mo</span>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                {priceId && !isCurrent ? (
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                    loading={loading === priceId}
                    onClick={() => handleCheckout(priceId)}
                  >
                    Upgrade
                  </Button>
                ) : (
                  <Button className="w-full" variant="outline" disabled>
                    {isCurrent ? "Current plan" : "Free"}
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
