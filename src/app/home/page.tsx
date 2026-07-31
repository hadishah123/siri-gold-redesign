import Container from "@/components/layout/Container";
import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";

import HeroCarousel from "@/features/home/HeroCarousel";
import LiveTicker from "@/features/home/LiveTicker";
import GoldRateCard from "@/features/home/GoldRateCard";
import Categories from "@/features/home/Categories";
import TrendingProducts from "@/features/home/TrendingProducts";
import OffersSection from "@/features/home/OfferSection";
import NewArrivals from "@/features/home/NewArrivals";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F7F5F2]">
      <Header />

      <Container className="space-y-10 py-6 pb-28 lg:pb-10">
        <HeroCarousel />

        <LiveTicker />

        <GoldRateCard />

        <Categories />

        <TrendingProducts />

        <OffersSection />

        <NewArrivals />
      </Container>

      <BottomNavigation />
    </main>
  );
}