import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { SocialProof } from '@/components/sections/SocialProof';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Testimonials } from '@/components/sections/Testimonials';
import { PromoOffer } from '@/components/sections/PromoOffer';
import { FAQ } from '@/components/sections/FAQ';
import { ContactForm } from '@/components/sections/ContactForm';
import { Footer } from '@/components/layout/Footer';
import { FloatingWA } from '@/components/layout/FloatingWA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full overflow-hidden">
        <Hero />
        <SocialProof />
        <Services />
        <BeforeAfter />
        <WhyUs />
        <Testimonials />
        <PromoOffer />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
