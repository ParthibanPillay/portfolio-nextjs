import Navbar from "@/components/Navbar";
import PortfolioContent from "@/components/PortfolioContent";

export default function Home() {
  return (
    <div className="mx-auto grid max-w-640 grid-cols-12 gap-4 p-4 bento:h-dvh bento:max-h-300 bento:grid-rows-10 bento:overflow-hidden">
      <div className="col-span-full"><Navbar intro /></div>
      <PortfolioContent />
    </div>
  );
}
