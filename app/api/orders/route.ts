import { z } from "zod";
import { apiOk, handleApiError } from "@/lib/api";

const orderSchema = z.object({
  userId: z.string().optional(),
  guestEmail: z.string().email().optional(),
  items: z.array(z.object({ productId: z.string(), quantity: z.number().int().positive() })).min(1),
  deliveryMethod: z.enum(["SAME_DAY", "SCHEDULED", "NATIONWIDE"]),
  paymentMethod: z.enum(["STRIPE", "PAYSTACK", "FLUTTERWAVE", "BANK_TRANSFER", "CASH_ON_DELIVERY"]),
  couponCode: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const body = orderSchema.parse(await request.json());
    return apiOk(
      {
        orderNumber: `PURELA-${Date.now()}`,
        status: "PENDING",
        invoiceUrl: "/api/orders/invoice/demo",
        tracking: ["PENDING", "PROCESSING", "APPROVED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"],
        ...body
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
