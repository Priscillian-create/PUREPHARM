import { CheckCircle2, MessageSquare, RefreshCw, XCircle } from "lucide-react";
import { StatCard } from "@/components/ui";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Pharmacist Dashboard"
};

export const dynamic = "force-dynamic";

export default async function PharmacistDashboardPage() {
  let pending = 0;
  let approved = 0;
  let messages = 0;
  let queue: Array<{ id: string; note: string | null; status: string; user?: { name: string | null; email: string | null } | null }> = [];

  try {
    [pending, approved, messages, queue] = await Promise.race([
      Promise.all([
        prisma.prescription.count({ where: { status: "PENDING" } }),
        prisma.prescription.count({ where: { status: "APPROVED" } }),
        prisma.chatMessage.count(),
        prisma.prescription.findMany({
          include: { user: true },
          orderBy: { createdAt: "desc" },
          take: 10
        })
      ]),
      new Promise<[number, number, number, typeof queue]>((resolve) => setTimeout(() => resolve([0, 0, 0, []]), 8000))
    ]);
  } catch {
    pending = 0;
    approved = 0;
    messages = 0;
    queue = [];
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Pharmacist Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Review Queue" value={String(pending)} hint="Pending prescriptions" />
        <StatCard label="Approved" value={String(approved)} hint="Approved prescriptions" />
        <StatCard label="Messages" value={String(messages)} hint="Live chat records" />
      </div>
      <section className="mt-8 rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
        <h2 className="text-xl font-bold">Prescription Review Queue</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-3">RX ID</th>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item) => (
                <tr key={item.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="py-4 font-bold">{item.id}</td>
                  <td>{item.user?.name ?? item.user?.email ?? "Guest"}</td>
                  <td>{item.note ?? "Prescription upload"}</td>
                  <td>{item.status}</td>
                  <td>
                    <div className="flex gap-2">
                      <button aria-label="Approve prescription" className="rounded-md bg-purela-green p-2 text-white"><CheckCircle2 size={17} /></button>
                      <button aria-label="Reject prescription" className="rounded-md bg-red-600 p-2 text-white"><XCircle size={17} /></button>
                      <button aria-label="Request clarification" className="rounded-md bg-purela-orange p-2 text-white"><MessageSquare size={17} /></button>
                      <button aria-label="Recommend alternative" className="rounded-md bg-purela-ink p-2 text-white"><RefreshCw size={17} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {queue.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    No prescriptions are waiting for review.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
