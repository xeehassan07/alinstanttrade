import { stats } from "@/lib/content";
import { Container } from "./ui";

export default function TrustBar() {
  return (
    <section aria-label="Platform statistics" className="border-y border-border bg-white">
      <Container className="grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-mono text-3xl font-bold text-foreground sm:text-4xl">
              {stat.value}
            </div>
            <div className="mt-1 text-sm text-muted">{stat.label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}
