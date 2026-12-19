import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Features from "@/components/site/Features";
import MenuShowcase from "@/components/site/MenuShowcase";
import Testimonials from "@/components/site/Testimonials";
import Booking from "@/components/site/Booking";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "晨光焙煎所 | 每一杯，都是對晨曦的禮讚" },
      {
        name: "description",
        content:
          "晨光焙煎所是藏在台北巷弄裡的極簡咖啡廳，自家烘焙單一產區莊園豆，提供手沖單品、義式咖啡與手作甜點，並開設手沖體驗課程。",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#FAF8F5] font-body text-[#2C2A29] antialiased">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <MenuShowcase />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}