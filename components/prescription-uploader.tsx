"use client";

import { CheckCircle2, Loader2, UploadCloud } from "lucide-react";
import { useState } from "react";

type UploadFile = {
  name: string;
  type: string;
  size: number;
  dataUrl: string;
};

function readFile(file: File): Promise<UploadFile> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, type: file.type, size: file.size, dataUrl: String(reader.result) });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function PrescriptionUploader() {
  const [files, setFiles] = useState<File[]>([]);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submitPrescription() {
    if (files.length === 0) {
      setStatus("error");
      setMessage("Please choose at least one prescription image or PDF.");
      return;
    }

    const tooLarge = files.find((file) => file.size > 2 * 1024 * 1024);
    if (tooLarge) {
      setStatus("error");
      setMessage(`${tooLarge.name} is too large. Please upload files under 2MB each.`);
      return;
    }

    setStatus("saving");
    setMessage("");

    try {
      const encodedFiles = await Promise.all(files.map(readFile));
      const response = await fetch("/api/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ files: encodedFiles, note })
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error(payload.error ?? "Upload failed");
      setFiles([]);
      setNote("");
      setStatus("success");
      setMessage(`Prescription submitted successfully. Reference: ${payload.data.id}`);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not upload prescription.");
    }
  }

  return (
    <div className="rounded-md bg-white p-6 shadow-soft dark:bg-white/5">
      <div className="grid min-h-64 place-items-center rounded-md border-2 border-dashed border-purela-green/35 bg-purela-mint/50 p-6 text-center dark:bg-white/5">
        <div>
          <UploadCloud className="mx-auto text-purela-orange" size={42} />
          <h2 className="mt-4 text-xl font-bold">Upload prescription</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Supports multiple JPG, PNG, and PDF files up to 2MB each.</p>
          <input
            className="mt-5 w-full rounded-md border border-black/10 bg-white p-3 text-sm dark:border-white/10 dark:bg-[#07110d]"
            type="file"
            multiple
            accept="image/*,application/pdf"
            onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
          />
        </div>
      </div>
      {files.length > 0 ? (
        <div className="mt-4 rounded-md bg-purela-cloud p-3 text-sm dark:bg-white/10">
          <p className="font-bold">{files.length} file(s) selected</p>
          <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
            {files.map((file) => (
              <li key={`${file.name}-${file.size}`}>{file.name}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <label className="mt-5 block text-sm font-semibold">
        Notes for pharmacist
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="mt-2 min-h-32 w-full rounded-md border border-black/10 p-3 outline-none focus:border-purela-green dark:border-white/10 dark:bg-[#07110d]"
          placeholder="Medication names, dosage questions, allergies, delivery preference"
        />
      </label>
      <button
        type="button"
        onClick={submitPrescription}
        disabled={status === "saving"}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-purela-orange px-5 font-bold text-white disabled:opacity-70"
      >
        {status === "saving" ? <Loader2 className="animate-spin" size={18} /> : null}
        {status === "saving" ? "Submitting..." : "Submit for Review"}
      </button>
      {message ? (
        <div className={`mt-4 flex items-start gap-2 rounded-md p-3 text-sm ${status === "success" ? "bg-purela-mint text-purela-ink" : "bg-red-50 text-red-700"}`}>
          {status === "success" ? <CheckCircle2 size={18} className="mt-0.5 text-purela-green" /> : null}
          <p>{message}</p>
        </div>
      ) : null}
    </div>
  );
}
