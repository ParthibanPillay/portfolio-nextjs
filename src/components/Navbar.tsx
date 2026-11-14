"use client"

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Link from "next/link";

gsap.registerPlugin(SplitText);

export default function Navbar() {

    useGSAP(() => {
        // Ensure the #logo element exists before running SplitText
        const logoElement = document.querySelector("#logo");
        if (!logoElement) {
            console.error("Logo element not found!");
            return;
        }

        // Create SplitText instance
        let split = SplitText.create("#logo", { type: "words,chars" });
        console.log("SplitText result:", split, "Chars:", split.chars);

        // Check if split.chars exists and has elements
        if (split.chars && split.chars.length > 0) {
            gsap.from(split.chars, {
                duration: 0.4,
                delay: 1.8, // after the photo
                y: 100,
                autoAlpha: 0,
                stagger: 0.05,
            });
        } else {
            console.error("No characters found in SplitText:", split);
        }

        // Animate .nav-tab elements (lines)
        const navTabs = document.querySelectorAll("#nav-tab");
        if (navTabs.length === 0) {
            console.error("Nav-tab elements not found!");
            return;
        }

        gsap.from(navTabs, {
            duration: 0.5,
            delay: 1.8,
            y: 100,
            autoAlpha: 0,
            stagger: 0.1, // Slightly longer stagger for sequential effect
        });
    }, []); // Empty dependency array to run once on mount

    return (
        <div className="flex size-full items-center justify-between px-10 glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <div id="logo" className="text-4xl font-light">
                PARTHIBAN <span className="text-4xl font-bold">PILLAY</span>
            </div>
            <div className="flex items-center justify-center text-4xl font-extralight gap-x-10">
                <div id="nav-tab" className="hover:text-[#0D99FF] transition-colors duration-300">
                    <Link href="/projects">projects</Link>
                </div>
                <div id="nav-tab" className="hover:text-[#0D99FF] transition-colors duration-300">
                    <Link href="/about">about</Link>
                </div>
                <div id="nav-tab" className="hover:text-[#0D99FF] transition-colors duration-300">
                    <Link href="/contact">contact</Link>
                </div>
            </div>
        </div>
    )
};