import { Container, Eyebrow, Heading, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[60vh] flex-col justify-center py-24">
        <Eyebrow>404</Eyebrow>
        <Heading level={1} className="mt-6 max-w-2xl text-4xl md:text-5xl">
          That page is not here.
        </Heading>
        <p className="mt-6 max-w-xl text-lg text-muted">
          The link may be outdated, or the page may have moved during our site
          rebuild.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact-us/" variant="outline">
            Get in touch
          </Button>
        </div>
      </div>
    </Container>
  );
}
