import HeroSection from "./components/HeroSection";
import CitiesSection from "./components/CitiesSection";
import WhyChooseSection from "./components/WhyChooseUs";
import SearchProperty from "./components/SearchProperty";
import FeaturedProperties from "./components/FeaturedProperties";
import FacilitiesSection from "./components/FacilitiesSection";
import PropertiesSection from "./components/PropertiesSection";
import StatsCounterSection from "./components/StatsCounterSection";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar/>
      <HeroSection />
      <CitiesSection />
      <WhyChooseSection />
      <SearchProperty/>
      <FeaturedProperties />
      <FacilitiesSection/>
      <PropertiesSection/>
      <StatsCounterSection/>

    </main>
  );
}