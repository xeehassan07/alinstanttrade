import { whatIs } from "@/lib/content";
import { Container, Card, Eyebrow } from "./ui";

export default function WhatIs() {
  return (
    <section id="what-is" className="py-20 sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>{whatIs.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {whatIs.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {whatIs.body}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {whatIs.points.map((point) => (
              <Card key={point.title}>
                <h3 className="text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {point.text}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
