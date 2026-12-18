import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Videos } from "@/components/Videos";
import {
  Faq,
  Footer,
  Gallery,
  Occasions,
  Process,
  Services,
  WhyUs,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Occasions />
        <Videos />
        <WhyUs />
        <Gallery />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
