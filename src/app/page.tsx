import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Clients from "@/components/Clients";
import Footer from "@/components/Footer";
import VideoBackground from "@/components/VideoBackground";

export default function Home() {
  return (
    <>
      <VideoBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Services />
          <Clients />
        </main>
        <Footer />
      </div>
    </>
  );
}
