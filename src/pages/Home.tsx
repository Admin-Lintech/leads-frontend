import Header from "../components/layout/header/Header";
import Footer from "../components/layout/footer/Footer";
import Banner from "@/components/home/Banner";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import Works from "@/components/home/Works";
import Freelancer from "@/components/home/Freelancer";
import WhoWeAre from "@/components/home/WhoWeAre";
import MainCall from "@/components/home/MainCall";
import CallToAction from "@/components/home/CallToAction";
import FAQ from "@/components/home/FAQ";

export default function Home() {
  return (
    <div>
      <Header />
      <Banner />
      <Services />
      <About />
      <Works />
      <Freelancer />
      <WhoWeAre />
      <MainCall />
      <CallToAction />
      <FAQ />
      <Footer />
    </div>
  );
}
