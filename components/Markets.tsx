import { markets } from "@/lib/content";
import { Container, SectionHeading } from "./ui";
import TradingViewQuote from "./TradingViewQuote";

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
          {markets.items.map((item) => (
            <div
              key={item.symbol}
              className="rounded-2xl border border-border bg-surface p-2 shadow-sm"
            >
              <TradingViewQuote symbol={item.symbol} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
