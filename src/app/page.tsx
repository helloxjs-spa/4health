import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

// Placeholder until Phase 3 (pages and validated content).
export default function HomePage() {
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-bold text-gold sm:text-5xl">O futuro da saúde se constrói em conjunto.</h1>
      <p className="mt-6 max-w-2xl text-lg text-mist">{site.tagline}</p>
    </Container>
  );
}
