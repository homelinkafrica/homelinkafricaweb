import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-28 md:py-40">
      <Container>
        <h1 className="text-[2.5rem] font-semibold tracking-[-0.045em]">This page doesn&apos;t exist</h1>
        <p className="mt-5 max-w-lg text-lg text-muted">
          The link may be old or mistyped. Start from the home page or see all our products.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Go to the home page</Button>
          <Button href="/products" variant="secondary">
            See all products
          </Button>
        </div>
      </Container>
    </section>
  );
}
