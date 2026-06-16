import { apiOk } from "@/lib/api";

export async function POST(request: Request) {
  const payload = await request.text();
  return apiOk({ received: true, bytes: payload.length, provider: "flutterwave" });
}
