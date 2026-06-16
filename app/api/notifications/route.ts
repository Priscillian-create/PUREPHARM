import { z } from "zod";
import { apiOk, handleApiError } from "@/lib/api";

const notificationSchema = z.object({
  userId: z.string(),
  channel: z.enum(["EMAIL", "SMS", "IN_APP"]),
  title: z.string(),
  message: z.string()
});

export async function POST(request: Request) {
  try {
    const body = notificationSchema.parse(await request.json());
    return apiOk({ delivered: true, ...body }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}
