import { comparison } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

function Check() {
  return (
    <svg className="h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="h-4 w-4 shrink-0 text-slate-300" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Cell({ value, good }: { value: string; good: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2 px-3 py-3 text-sm">
      {good ? <Check /> : <Cross />}
      <span className={good ? "font-medium text-foreground" : "text-muted"}>
        {value}
      </span>
    </div>
  );
}

export default function Comparison() {
  return (
    <section id="why" className="border-y border-border bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={comparison.eyebrow}
          title={comparison.title}
          body={comparison.body}
        />

        <div className="mt-14 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="px-5 py-4 text-left text-sm font-medium text-muted">
                  Feature
                </th>
                {comparison.columns.map((col, i) => (
                  <th
                    key={col}
                    className={`px-3 py-4 text-sm font-semibold ${
                      i === 0 ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row, rowIdx) => (
                <tr key={row.label} className={rowIdx % 2 === 0 ? "bg-slate-50/50" : ""}>
                  <th className="px-5 py-3 text-left text-sm font-medium text-foreground">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i}>
                      <Cell value={value} good={row.good[i]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
