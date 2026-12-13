// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import HeroSection from "./components/HeroSection";
// import CategoryStrip from "./components/CategoryStrip";
import FeaturedDeals from "./components/FeaturedDeals";
import MenuSection from "./components/MenuSection";
import HowItWorks from "./components/HowItWorks";
import TestimonialsSection from "./components/TestimonialsSection";
import AppBannerAndFooter from "./components/AppBannerAndFooter";
// import OrderSuccessModal from "./components/OrderSuccessModal";
// import CartDrawer from "./components/CartDrawer";

export default function App() {
  // const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900">
      {/* <Navbar onOpenCart={() => setIsCartOpen(true)} /> */}
      <main>
        {/* <HeroSection />
        <CategoryStrip /> */}
        <MenuSection />
        <FeaturedDeals />
        <HowItWorks />
        <TestimonialsSection />
      </main>
      <AppBannerAndFooter />
      {/* <OrderSuccessModal/> */}
      {/* <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} /> */}
    </div>
  );
}
