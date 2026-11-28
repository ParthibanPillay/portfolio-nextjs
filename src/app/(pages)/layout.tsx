import Navbar from "@/components/Navbar";

export default function PagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-640 flex-col gap-4 p-4">
      {/* same height as the home grid's navbar row, so it doesn't jump between pages */}
      <div className="bento:h-[calc((min(100dvh,75rem)-11rem)/10)]"><Navbar /></div>
      <main className="flex flex-1 flex-col items-center justify-center">{children}</main>
    </div>
  );
}
