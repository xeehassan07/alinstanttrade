import { reviews } from "@/lib/content";
import { Container, Card, SectionHeading } from "./ui";

export default function Reviews() {
  return (
    <section id="reviews" className="border-y border-border bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={reviews.eyebrow} title={reviews.title} />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {reviews.items.map((review) => (
            <Card key={review.name} className="flex flex-col">
              <div className="flex text-amber-400" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.35 4.16a1 1 0 00.95.69h4.38c.97 0 1.37 1.24.59 1.81l-3.54 2.57a1 1 0 00-.36 1.12l1.35 4.16c.3.92-.75 1.69-1.54 1.12l-3.54-2.57a1 1 0 00-1.18 0l-3.54 2.57c-.79.57-1.84-.2-1.54-1.12l1.35-4.16a1 1 0 00-.36-1.12L2.78 9.59c-.78-.57-.38-1.81.59-1.81h4.38a1 1 0 00.95-.69l1.35-4.16z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                “{review.quote}”
              </blockquote>
              <footer className="mt-4 text-sm font-medium text-foreground">
                {review.name}
              </footer>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
