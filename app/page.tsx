import Hero from '@/components/Hero';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground">
      <Hero />
      <Footer />
    </main>
  );
}
