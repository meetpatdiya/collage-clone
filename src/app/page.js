import Navbar from "@/Components/Navbar";
import Testimoni from "@/Components/Testimoni";
import Footer from "@/Components/Footer"
import HeroSection from "@/Components/HeroSection";
import AboutUs from "@/Components/AboutUs";
import Programs from "@/Components/Programs"
import Cta from "@/Components/Cta"
export default function Home() {
  return (
   <>
    <Navbar/>
    <HeroSection/>
    <Cta/>
    <Programs/>
    <Testimoni/>
    <AboutUs/>
    <Footer/> 
   </>
  );
}
