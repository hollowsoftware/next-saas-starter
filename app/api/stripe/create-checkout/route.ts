import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe, getOrCreateCustomer } from "@/lib/stripe";
import { absoluteUrl } from "@/lib/utils";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { priceId } = await req.json();
  if (!priceId) {
    return NextResponse.json({ error: "Price ID required" }, { status: 400 });
  }

  const customerId = await getOrCreateCustomer(session.user.id, session.user.email!);

  const checkout = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: absoluteUrl("/dashboard/billing?success=1"),
    cancel_url: absoluteUrl("/dashboard/billing?canceled=1"),
    metadata: { userId: session.user.id },
  });

  return NextResponse.json({ url: checkout.url });
}
