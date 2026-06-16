import { Section } from "@/components/ui";
import { healthcareTips } from "@/lib/data";

export const metadata = {
  title: "Healthcare Content"
};

export default function HealthcarePage() {
  return (
    <main>
      <Section eyebrow="Learn" title="Health Blog, Medication Guides, Tips, and FAQ">
        <div className="grid gap-5 md:grid-cols-3">
          {healthcareTips.concat(["Ask a pharmacist before combining medicines.", "Set refill reminders before supplies run out.", "Use blood pressure and glucose monitors consistently."]).map((tip, index) => (
            <article key={tip} className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
              <p className="text-sm font-bold text-purela-orange">Guide {index + 1}</p>
              <h2 className="mt-2 text-lg font-bold">Medication Safety</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{tip}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
