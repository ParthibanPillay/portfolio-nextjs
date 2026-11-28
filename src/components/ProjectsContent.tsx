"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GoArrowUpRight } from "react-icons/go";

// image: drop a screenshot in public/projects/ and set e.g. "/projects/ttype.png"; website: live URL
const projects: { name: string; blurb: string; tags: string[]; href: string; image?: string; website?: string }[] = [
    {
        name: "smart-contract-analyzer",
        image: "/projects/smart-contract-analyzer.svg",
        blurb: "Static analyzer for Solidity smart contracts. Parses the AST and runs detectors for vulnerabilities like reentrancy, from a Streamlit UI or the CLI.",
        tags: ["Python", "Streamlit", "Solidity"],
        href: "https://github.com/ParthibanPillay/smart-contract-analyzer",
    },
    {
        name: "ttype",
        image: "/projects/ttype.svg",
        blurb: "A Monkeytype-style typing test for the terminal. Local only, no accounts and no server, with timed and word-count modes.",
        tags: ["Rust", "TUI", "CLI"],
        href: "https://github.com/ParthibanPillay/ttype",
        website: "https://parthibanpillay.github.io/ttype/",
    },
    {
        name: "GenAI",
        image: "/projects/GenAI.svg",
        blurb: "A Next.js app that puts several generative AI APIs (OpenAI, Claude, Gemini) behind one account system with Stripe billing.",
        tags: ["Next.js", "TypeScript", "Prisma"],
        href: "https://github.com/ParthibanPillay/GenAI",
    },
    {
        name: "collabify-slack",
        image: "/projects/collabify-slack.svg",
        blurb: "A Slack-style workspace chat on a Convex backend: authenticated channels, rich-text messages, emoji and LiveKit calls.",
        tags: ["Next.js", "TypeScript", "Convex"],
        href: "https://github.com/ParthibanPillay/collabify-slack",
        website: "https://collabify-sepia.vercel.app/",
    },
];

const SPIN = 1.2; // seconds the floral spins before the cards glide in

export default function ProjectsContent() {
    const root = useRef<HTMLElement>(null);

    useGSAP(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-pcard]");
        const floral = "[data-floral]";

        gsap.matchMedia().add({
            reduce: "(prefers-reduced-motion: reduce)",
            ok: "(prefers-reduced-motion: no-preference)",
        }, ({ conditions }) => {
            if (conditions!.reduce) {
                gsap.set(cards, { autoAlpha: 1 });
                return;
            }
            // plays on every visit to the page
            const tl = gsap.timeline()
                // pop in and spin in one tween (ease-out makes the pop fast), then shrink away with a last half turn
                .fromTo(floral, { scale: 0, rotation: 0, autoAlpha: 0 }, { scale: 1.2, rotation: 720, autoAlpha: 1, duration: SPIN, ease: "power2.out" })
                .addLabel("out", SPIN)
                .to(floral, { scale: 0, rotation: 900, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "out");
            // loading bar under the floral: fills linearly over SPIN seconds, then fades out
            tl.fromTo("[data-cava]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0)
                .fromTo("[data-fill]", { scaleX: 0 }, { scaleX: 1, duration: SPIN, ease: "none" }, 0)
                .to("[data-cava]", { autoAlpha: 0, y: 10, duration: 0.3 }, "out");

            // cards glide up into place one after another as the floral fades out
            tl.fromTo(cards, { y: 70, scale: 0.94, autoAlpha: 0 },
                { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: "expo.out", stagger: 0.1 }, "out");
        });
    }, { scope: root });

    return (
        <section ref={root} className="w-full max-w-7xl text-[#F8F9FA]">
            <h1 className="sr-only">Projects</h1>
            <div aria-hidden className="pointer-events-none fixed inset-0 grid place-items-center">
                <div data-floral className="invisible size-55 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: "url(/floral_1.png)" }} />
                <div data-cava className="invisible absolute top-[calc(50%+180px)] h-1 w-56 overflow-hidden rounded-full bg-white/15">
                    <div data-fill className="h-full origin-left rounded-full bg-[#0D99FF]" />
                </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2 bento:gap-[clamp(1rem,2.5vh,1.5rem)]">
                {projects.map((p) => (
                    <div key={p.name} data-pcard className="invisible">
                        <div className="glass flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6 bento:gap-[clamp(1rem,2.5vh,1.5rem)] bento:p-[clamp(1rem,2.5vh,1.75rem)]">
                            <div className="relative aspect-video shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:w-2/5">
                                {p.image ? (
                                    <Image src={p.image} alt={`${p.name} preview`} fill className="object-cover" />
                                ) : (
                                    <span className="absolute inset-0 grid place-items-center font-mono text-sm text-white/40">{p.name}</span>
                                )}
                            </div>
                            <div className="flex min-w-0 flex-col gap-3 bento:gap-[clamp(0.5rem,1.4vh,0.875rem)]">
                                <h2 className="text-2xl font-bold tracking-tight wrap-break-word bento:text-[clamp(1.125rem,2.8vh,1.75rem)]">{p.name}</h2>
                                <p className="font-extralight text-white/70 bento:text-[clamp(0.8125rem,1.8vh,1rem)] bento:leading-normal">{p.blurb}</p>
                                <ul className="flex flex-wrap gap-2">
                                    {p.tags.map((t) => (
                                        <li key={t} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm bento:py-0.5 bento:text-[clamp(0.75rem,1.6vh,0.875rem)]">{t}</li>
                                    ))}
                                </ul>
                                <div className="flex gap-5 text-[#0D99FF] bento:text-[clamp(0.8125rem,1.8vh,1rem)]">
                                    {p.website && <a href={p.website} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:underline">Website <GoArrowUpRight /></a>}
                                    <a href={p.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:underline">Source <GoArrowUpRight /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
