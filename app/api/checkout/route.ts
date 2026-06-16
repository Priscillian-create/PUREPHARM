import Stripe from "stripe";
import { z } from "zod";
import { apiOk, handleApiError } from "@/lib/api";

const checkoutSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().default("usd"),
  provider: z.enum(["STRIPE", "PAYSTACK", "FLUTTERWAVE", "BANK_TRANSFER", "CASH_ON_DELIVERY"])
});

export async function POST(request: Request) {
  try {
    const body = checkoutSchema.parse(await request.json());
    if (body.provider === "STRIPE" && process.env.STRIPE_SECRET_KEY) {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const intent = await stripe.paymentIntents.create({
        amount: Math.round(body.amount * 100),
        currency: body.currency,
        automatic_payment_methods: { enabled: true }
      });
      return apiOk({ provider: "STRIPE", clientSecret: intent.client_secret });
    }
    return apiOk({ provider: body.provider, status: "INITIALIZED", reference: `PAY-${Date.now()}` });
  } catch (error) {
    return handleApiError(error);
  }
}
