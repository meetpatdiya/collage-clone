import Navbar from "@/Components/Navbar";
import Testimoni from "@/Components/Testimoni";
import Footer from "@/Components/Footer"
import HeroSection from "@/Components/HeroSection";
import AboutUs from "@/Components/AboutUs";
import Programs from "@/Components/Programs"
import Cta from "@/Components/Cta"
import Faculty from "@/Components/Faculty";
export default function Home() {
  return (
   <>
    <Navbar/>
    <HeroSection/>
    <Cta/>
    <Programs/>
    <Faculty/>
    <Testimoni/>
    <AboutUs/>
    <Footer/> 
   </>
  );
}
