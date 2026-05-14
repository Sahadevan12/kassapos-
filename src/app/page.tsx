import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Industries from "@/components/Industries";
import Features from "@/components/Features";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Industries />
      <Features />
      <WhyChooseUs />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
