import { features } from "@/lib/content";
import { Container, Card, SectionHeading } from "./ui";

const icons: Record<string, React.ReactNode> = {
  spark: (
    <path d="M12 2l1.6 5.6L19 9.2l-5.4 1.6L12 16.4l-1.6-5.6L5 9.2l5.4-1.6L12 2z" />
  ),
  shield: (
    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
  ),
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  chart: <path d="M4 20V10m5 10V4m5 16v-7m5 16V8" />,
  device: <path d="M4 6h16v10H4zM9 19h6" />,
  doc: <path d="M6 3h8l4 4v14H6V3zm8 0v4h4" />,
};

export default function Features() {
  return (
    <section id="features" className="border-y border-border bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          body={features.body}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((feature) => (
            <Card key={feature.title}>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10">
                <svg
                  className="h-5 w-5 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {icons[feature.icon] ?? icons.spark}
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.text}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
