import HeroSection from "./components/HeroSection";
import CitiesSection from "./components/CitiesSection";
import WhyChooseSection from "./components/WhyChooseUs";
import SearchProperty from "./components/SearchProperty";
import FeaturedProperties from "./components/FeaturedProperties";
import FacilitiesSection from "./components/FacilitiesSection";
import PropertiesSection from "./components/PropertiesSection";
import StatsCounterSection from "./components/StatsCounterSection";
import Testimonials from "./components/Testimonials";
import LatestNews from "./components/LatestNews";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
     
      <HeroSection />
      <CitiesSection />
      <WhyChooseSection />
      <SearchProperty/>
      <FeaturedProperties />
      <FacilitiesSection/>
      <PropertiesSection/>
      <StatsCounterSection/>
      <Testimonials/>
      <LatestNews/>

    </main>
  );
}