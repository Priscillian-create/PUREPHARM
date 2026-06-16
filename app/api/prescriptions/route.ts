import { z } from "zod";
import { apiOk, handleApiError } from "@/lib/api";
import { prisma } from "@/lib/prisma";

const prescriptionSchema = z.object({
  files: z.array(z.object({
    name: z.string().min(1),
    type: z.string().min(1),
    size: z.number().max(2 * 1024 * 1024),
    dataUrl: z.string().startsWith("data:")
  })).min(1),
  note: z.string().max(1000).optional(),
  userId: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const body = prescriptionSchema.parse(await request.json());
    const prescription = await prisma.prescription.create({
      data: {
        files: body.files,
        note: body.note,
        userId: body.userId,
        status: "PENDING"
      }
    });
    return apiOk(
      {
        id: prescription.id,
        status: prescription.status,
        files: body.files.map((file) => ({ name: file.name, type: file.type, size: file.size })),
        note: body.note,
        workflow: ["PENDING", "APPROVED", "REJECTED", "CLARIFICATION_REQUIRED"]
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
