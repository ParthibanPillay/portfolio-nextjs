"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image"

export default function QuoteText() {
    const floral = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
            // slow, eased rotation driven by pointer x
            const spin = gsap.quickTo(floral.current, "rotation", { duration: 2, ease: "power3.out" });
            const move = (e: PointerEvent) => spin((e.clientX / window.innerWidth) * 360);
            window.addEventListener("pointermove", move);
            return () => window.removeEventListener("pointermove", move);
        });
    });

    return (
        <div className="relative grid content-between py-6 outline outline-1 outline-[#0D99FF] outline-offset-0 glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <div ref={floral} className="ml-7 w-fit">
                <Image
                    src="/floral_1.png"
                    height={150}
                    width={150}
                    alt="floral logo"
                />
            </div>
            <div className="text-[4.2vh] font-bold ml-7">
                <p>Artist Redefining</p>
                <p> <span className="font-extralight">Architecture </span>with</p>
                <p>AI-Driven Design</p>
            </div>
        <span className="absolute -bottom-3 right-6 rounded bg-[#0D99FF] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">Parthiban</span>
        </div>
    );
};