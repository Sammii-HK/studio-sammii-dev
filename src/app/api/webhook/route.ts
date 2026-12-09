import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

// Created on first use so a build without Stripe keys (for example a preview) still succeeds.
const getStripe = () => new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { name, projectDescription } = session.metadata ?? {};
    const email = session.customer_email;
    const amount = (session.amount_total ?? 0) / 100;

    // Push notification
    await fetch("https://api.pushover.net/1/messages.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: process.env.PUSHOVER_API_TOKEN,
        user: process.env.PUSHOVER_USER_KEY,
        title: `💸 Deposit received: £${amount}`,
        message: `From: ${name} (${email})\n\n${projectDescription ?? "No description"}`,
        priority: 1,
      }),
    });
  }

  return NextResponse.json({ received: true });
}
