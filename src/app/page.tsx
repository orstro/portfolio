import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Work from "@/components/Work";
import Music from "@/components/Music";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import PageLoader from "@/components/PageLoader";

export default function Home() {
  return (
    <PageLoader>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Work />
        <Music />
        <Contact />
        <Footer />
        <ScrollToTop />
      </main>
    </PageLoader>
  );
}
