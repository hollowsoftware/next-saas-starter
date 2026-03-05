import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { brand } from "@/config/brand";
import { BillingClient } from "@/components/dashboard/billing-client";

export const metadata: Metadata = { title: "Billing" };

export default async function BillingPage() {
  const session = await auth();
  const sub = await prisma.subscription.findUnique({
    where: { userId: session!.user.id },
  });

  const subscription = sub
    ? {
        status: sub.status,
        stripePriceId: sub.stripePriceId,
        stripeCustomerId: sub.stripeCustomerId,
        currentPeriodEnd: sub.currentPeriodEnd?.toLocaleDateString() ?? null,
      }
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Billing</h1>
        <p className="text-muted-foreground">Manage your subscription and payment details.</p>
      </div>
      <BillingClient subscription={subscription} plans={brand.plans} />
    </div>
  );
}
