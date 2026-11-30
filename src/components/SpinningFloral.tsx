"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";

export default function SpinningFloral({ className = "" }: { className?: string }) {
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
        <div ref={floral} className={`w-fit ${className}`}>
            <Image
                src="/floral_1.png"
                height={150}
                width={150}
                alt="floral logo"
                className="size-[clamp(4rem,15vh,9.375rem)]"
            />
        </div>
    );
}
