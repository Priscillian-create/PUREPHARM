import { z } from "zod";
import { apiOk, handleApiError } from "@/lib/api";

const otpSchema = z.object({
  phone: z.string().min(8)
});

export async function POST(request: Request) {
  try {
    const body = otpSchema.parse(await request.json());
    return apiOk({ phone: body.phone, otpSent: true, expiresInSeconds: 300 });
  } catch (error) {
    return handleApiError(error);
  }
}
