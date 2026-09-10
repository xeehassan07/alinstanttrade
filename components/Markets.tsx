import { markets } from "@/lib/content";
import { Container, Card, SectionHeading } from "./ui";
import Sparkline from "./illustrations/Sparkline";

/** Decorative price trends shown as sparklines on each market card. */
const trends: number[][] = [
  [10, 12, 11, 14, 13, 16, 18, 17, 20, 22, 24],
  [12, 11, 13, 12, 15, 14, 16, 18, 17, 19, 21],
  [8, 9, 11, 10, 12, 14, 13, 15, 14, 17, 18],
  [14, 13, 12, 13, 11, 12, 10, 11, 13, 12, 14],
  [9, 10, 12, 11, 13, 12, 14, 16, 15, 17, 19],
];

export default function Markets() {
  return (
    <section id="markets" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={markets.eyebrow}
          title={markets.title}
          body={markets.body}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {markets.items.map((item, i) => (
            <Card key={item.name}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-xl text-accent"
                    aria-hidden
                  >
                    {item.symbol}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.name}
                  </h3>
                </div>
                <Sparkline values={trends[i % trends.length]} />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </Card>
          ))}

          {/* Filler card to keep the 5-item grid balanced */}
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-border p-6">
            <p className="text-center text-sm text-muted">
              100+ markets across five asset classes, all in one account.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
