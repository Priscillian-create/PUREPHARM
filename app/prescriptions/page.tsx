import { FileCheck2, FileImage, FileText, MessageSquareText } from "lucide-react";
import { PrescriptionUploader } from "@/components/prescription-uploader";
import { Section } from "@/components/ui";

export const metadata = {
  title: "Prescription Upload"
};

export default function PrescriptionsPage() {
  const workflow = [
    ["Upload received", FileImage, "Files are encrypted and attached to your profile."],
    ["Pharmacist review queue", FileCheck2, "A licensed pharmacist approves, rejects, or requests clarification."],
    ["Clarification messages", MessageSquareText, "You can receive secure in-app updates."],
    ["Order approval", FileText, "Approved prescriptions unlock checkout for Rx medicines."]
  ] as const;

  return (
    <main className="bg-purela-cloud/60 pb-12 dark:bg-[#07110d]">
      <Section eyebrow="Secure uploads" title="Upload Prescription Images or PDFs">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <PrescriptionUploader />
          <aside className="space-y-4">
            {workflow.map(([title, Icon, text]) => (
              <div key={title} className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
                <Icon className="text-purela-green" size={24} />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </aside>
        </div>
      </Section>
    </main>
  );
}
