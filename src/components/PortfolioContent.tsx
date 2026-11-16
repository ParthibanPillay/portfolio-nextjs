"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import ProfilePic from "./ProfilePic";
import SmallDescription from "./SmallDescription";
import ContactButton from "./ContactButton";
import SocialMediaTabs from "./SocialMediaTabs";
import TechStack from "./TechStack";
import QuoteText from "./QuoteText";

gsap.registerPlugin(SplitText);

// module state survives client-side navigation but resets on a full reload, so the intro only plays on load.
// Set on completion (not start) so React strict mode's mount/unmount/mount in dev still plays it.
let introPlayed = false;

export default function PortfolioContent() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const pic = root.current!.querySelector<HTMLElement>(".pfp")!;
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        // navbar lives outside this component's scope
        const logo = document.querySelector<HTMLElement>("#logo")!;
        const tabs = gsap.utils.toArray<HTMLElement>(".nav-tab", document);
        const nav = document.querySelector<HTMLElement>("#navbar")!;

        gsap.matchMedia().add({
            reduce: "(prefers-reduced-motion: reduce)",
            ok: "(prefers-reduced-motion: no-preference)",
        }, ({ conditions }) => {
            if (conditions!.reduce || introPlayed) {
                gsap.set([pic, nav, logo, ...cards, ...tabs], { autoAlpha: 1 });
                if (conditions!.reduce) return;
            } else {
                const r = pic.getBoundingClientRect();
                const dx = window.innerWidth / 2 - (r.left + r.width / 2);
                const dy = window.innerHeight / 2 - (r.top + r.height / 2);
                const chars = SplitText.create(logo, { type: "words,chars" }).chars;

                gsap.set(pic, { position: "relative", zIndex: 50 });
                gsap.set([logo, ...tabs], { autoAlpha: 1 });
                gsap.timeline({ onComplete: () => { introPlayed = true; } })
                    // pop up in the center, then slide into its slot
                    .fromTo(pic, { x: dx, y: dy, scale: 0.4, autoAlpha: 0 },
                        { scale: 1.6, autoAlpha: 1, duration: 0.8, ease: "back.out(1.7)" })
                    .addLabel("slide", "+=0.4")
                    .to(pic, { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, "slide")
                    .from(cards, { y: 60, scale: 0.95, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 }, "slide+=0.6")
                    .fromTo(nav, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, "slide+=0.6")
                    .from(chars, { y: -100, autoAlpha: 0, duration: 0.4, stagger: 0.05 }, "slide+=0.6")
                    .from(tabs, { y: -100, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, "slide+=0.6");
            }

            // card glow follows the cursor
            const off = cards.map((card) => {
                const el = card.firstElementChild as HTMLElement;
                const mx = gsap.quickTo(el, "--mx", { duration: 0.3, unit: "px" });
                const my = gsap.quickTo(el, "--my", { duration: 0.3, unit: "px" });
                const move = (e: PointerEvent) => {
                    const b = el.getBoundingClientRect();
                    mx(e.clientX - b.left);
                    my(e.clientY - b.top);
                };
                el.addEventListener("pointermove", move);
                return () => el.removeEventListener("pointermove", move);
            });
            return () => off.forEach((f) => f());
        });
    }, { scope: root });

    return (
        <div ref={root} className="col-span-full row-span-9 grid grid-cols-subgrid grid-rows-subgrid gap-4 *:min-h-0 *:*:h-full! max-lg:grid-rows-none max-lg:*:row-span-1 max-lg:*:row-auto">
            <div data-card className="col-span-5 row-span-5 max-lg:col-span-8 max-lg:min-h-80 max-md:col-span-full"><QuoteText /></div>
            <div className="col-span-3 row-span-5 max-lg:col-span-4 max-lg:min-h-80 max-md:col-span-full"><ProfilePic /></div>
            <div data-card className="col-span-4 col-start-9 row-span-8 row-start-1 max-lg:col-span-full max-lg:col-start-auto max-lg:min-h-120"><TechStack /></div>
            <div data-card className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-80 max-md:col-span-full"><SmallDescription /></div>
            <div data-card className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-80 max-md:col-span-full"><ContactButton /></div>
            <div data-card className="col-span-4 col-start-9 row-start-9 *:py-0! max-lg:col-span-full max-lg:col-start-auto max-lg:min-h-20"><SocialMediaTabs /></div>
        </div>
    )
}
