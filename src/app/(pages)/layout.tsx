import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import Navbar from "@/components/Navbar";

export default function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-640 flex-col gap-4 p-4">
      {/* same height as the home grid's navbar row, so it doesn't jump between pages */}
      <div className="bento:h-[calc((min(100dvh,75rem)-11rem)/10)]"><Navbar /></div>
      {/* on mobile this sits centered, directly below the content */}
      <Link href="/" className="max-md:order-last max-md:self-center max-md:px-6 max-md:py-4 max-md:text-xl glass flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 font-semibold text-[#F8F9FA] transition-colors duration-300 hover:border-[#0D99FF] hover:text-[#0D99FF]">
        <GoArrowLeft aria-hidden className="size-[1.5em]" />
        Back to home
      </Link>
      <main className="flex flex-1 flex-col items-center justify-center max-md:flex-none">{children}</main>
    </div>
  );
}
