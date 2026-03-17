import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { ContactHero } from "@/components/contact-hero";
import {GoogleFormEmbed} from "@/components/google-form-embed";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <Navbar />
      <ContactHero />

      <GoogleFormEmbed />
      <Footer />
    </main>
  );
}
