"use client";

import { useState } from "react";
import Link from "next/link";
import { GoX } from "react-icons/go";
import { HiOutlineMenu } from "react-icons/hi";

const tabs = ["projects", "contact"];

// intro: home only. Starts hidden and is revealed by the master timeline in PortfolioContent (#navbar, #logo, .nav-tab)
export default function Navbar({ intro = false }: { intro?: boolean }) {
    const hidden = intro ? "invisible" : "";
    // mobile only: from md up the tabs are always shown
    const [open, setOpen] = useState(false);
    return (
        <div id="navbar" className={`${hidden} flex size-full flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 md:gap-x-6 md:px-10 bento:py-0 glass font-bold bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl`}>
            <Link href="/">
                <div id="logo" className={`${hidden} text-[clamp(1.25rem,3.2vw,2.25rem)] bento:text-[clamp(1.125rem,min(3.2vw,4.2vh),2.25rem)]`}>
                    PARTHIBAN <span className="font-normal">PILLAY</span>
                </div>
            </Link>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-menu" aria-label="Menu" className="cursor-pointer p-2 md:hidden">
                {open ? <GoX className="size-6" /> : <HiOutlineMenu className="size-6" />}
            </button>
            <div id="nav-menu" className={`${open ? "flex" : "hidden"} w-full flex-col items-center gap-y-4 border-t border-white/10 py-3 animate-in fade-in slide-in-from-top-2 md:flex md:w-auto md:flex-row md:justify-center md:border-0 md:py-0 md:animate-none text-[clamp(1.125rem,3.2vw,2.25rem)] bento:text-[clamp(1.125rem,min(3.2vw,4.2vh),2.25rem)] gap-x-[clamp(1.25rem,3vw,2.5rem)]`}>
                {tabs.map((t) => (
                    <div key={t} className={`nav-tab ${hidden} relative hover:text-[#0D99FF] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100`}>
                        <Link href={`/${t}`} onClick={() => setOpen(false)}>{t}</Link>
                    </div>
                ))}
            </div>
        </div>
    )
};
