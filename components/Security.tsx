import { security } from "@/lib/content";
import { Container, Card, SectionHeading } from "./ui";

export default function Security() {
  return (
    <section id="security" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={security.eyebrow}
          title={security.title}
          body={security.body}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {security.items.map((item) => (
            <Card key={item.title}>
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10">
                  <svg
                    className="h-5 w-5 text-accent"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.6 4.4a4.5 4.5 0 016.9 3.9c.7.1 1.4.3 2 .6l.7.3A4.5 4.5 0 0121 13.4c0 .5-.2.9-.5 1.3a4.5 4.5 0 01-1.5 6.2 4.5 4.5 0 01-6.2-1.5L12 18.2l-.8 1.2a4.5 4.5 0 01-6.2 1.5A4.5 4.5 0 013.5 14.7c-.3-.4-.5-.8-.5-1.3a4.5 4.5 0 012.5-4.1l.7-.3c.6-.3 1.3-.5 2-.6a4.5 4.5 0 01.4-3.9zM12 6a3 3 0 00-3 3v1.1A4.5 4.5 0 0112 11.5c.9 0 1.7-.2 2.4-.6A3 3 0 0012 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
