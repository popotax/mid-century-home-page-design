import { Hero } from "./Hero";
import { Categories } from "./Categories";
import { LampsSection } from "./LampsSection";
import { BestSellers } from "./BestSellers";
import { Philosophy } from "./Philosophy";

function Divider() {
  return (
    <div className="px-6 md:px-12 lg:px-16 py-4">
      <div className="border-t border-[#2c241810]" />
    </div>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Divider />
      <BestSellers />
      <Divider />
      <LampsSection />
      <Divider />
      <Philosophy />
    </>
  );
}
