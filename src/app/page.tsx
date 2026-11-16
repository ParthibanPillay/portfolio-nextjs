import Navbar from "@/components/Navbar";
import PortfolioContent from "@/components/PortfolioContent";
import ProjectsContent from "@/components/ProjectsContent";

export default function Home() {
  return (
    <>
      <div className="mx-auto grid h-dvh max-h-300 overflow-hidden grid-cols-12 grid-rows-10 gap-4 p-4 max-lg:h-auto max-lg:max-h-none max-lg:grid-rows-none max-lg:py-6">
        <div className="col-span-full row-span-1"><Navbar /></div>
        <PortfolioContent />
      </div>
      <ProjectsContent />
    </>
  );
}
