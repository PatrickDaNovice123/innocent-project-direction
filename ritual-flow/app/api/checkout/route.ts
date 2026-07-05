import { NextResponse } from "next/server";
import { products } from "@/content/data";
import { getStripe } from "@/lib/stripe/checkout";

const membershipPriceEnv: Record<string, string> = {
  ritual: "STRIPE_PRICE_MEMBERSHIP_RITUAL",
  sommelier: "STRIPE_PRICE_MEMBERSHIP_SOMMELIER",
};

export async function POST(request: Request) {
  const formData = await request.formData();
  const productSlug = formData.get("product")?.toString();
  const tier = formData.get("tier")?.toString();
  const stripe = getStripe();

  if (!stripe) {
    return NextResponse.json({ message: "Stripe is not configured. Add STRIPE_SECRET_KEY and price IDs to enable checkout." }, { status: 503 });
  }

  const priceEnv = productSlug
    ? products.find((product) => product.slug === productSlug)?.stripePriceEnv
    : tier
      ? membershipPriceEnv[tier]
      : undefined;

  const price = priceEnv ? process.env[priceEnv] : undefined;
  if (!price) {
    return NextResponse.json({ message: "No Stripe price is configured for this checkout item." }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  const session = await stripe.checkout.sessions.create({
    mode: tier && tier !== "free" ? "subscription" : "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: `${origin}/membership?checkout=success`,
    cancel_url: `${origin}/membership?checkout=cancelled`,
  });

  if (!session.url) {
    return NextResponse.json({ message: "Stripe did not return a checkout URL." }, { status: 500 });
  }

  return NextResponse.redirect(session.url, { status: 303 });
}
