"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ProfilePic from "./ProfilePic";
import SmallDescription from "./SmallDescription";
import ContactButton from "./ContactButton";
import SocialMediaTabs from "./SocialMediaTabs";
import TechStack from "./TechStack";
import QuoteText from "./QuoteText";

export default function PortfolioContent() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const pic = root.current!.querySelector<HTMLElement>(".pfp")!;
        const r = pic.getBoundingClientRect();
        const dx = window.innerWidth / 2 - (r.left + r.width / 2);
        const dy = window.innerHeight / 2 - (r.top + r.height / 2);

        gsap.set(pic, { position: "relative", zIndex: 50 });
        gsap.timeline()
            // pop up in the center, then slide into its slot
            .fromTo(pic, { x: dx, y: dy, scale: 0.4, autoAlpha: 0 },
                { scale: 1.6, autoAlpha: 1, duration: 0.8, ease: "back.out(1.7)" })
            .to(pic, { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, "+=0.4")
            .from(".rounded-3xl:not(.pfp)", {
                y: 60,
                scale: 0.95,
                autoAlpha: 0,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.12,
            }, "-=0.5");
    }, { scope: root });

    return (
        <div ref={root} className="col-span-full row-span-9 grid grid-cols-subgrid grid-rows-subgrid gap-4 *:min-h-0 *:*:h-full! max-lg:grid-rows-none max-lg:*:row-span-1 max-lg:*:row-auto">
            <div className="col-span-5 row-span-5 max-lg:col-span-8 max-lg:min-h-80 max-md:col-span-full"><QuoteText /></div>
            <div className="col-span-3 row-span-5 max-lg:col-span-4 max-lg:min-h-80 max-md:col-span-full"><ProfilePic /></div>
            <div className="col-span-4 col-start-9 row-span-8 row-start-1 max-lg:col-span-full max-lg:col-start-auto max-lg:min-h-120"><TechStack /></div>
            <div className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-80 max-md:col-span-full"><SmallDescription /></div>
            <div className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-80 max-md:col-span-full"><ContactButton /></div>
            <div className="col-span-4 col-start-9 row-start-9 *:py-0! max-lg:col-span-full max-lg:col-start-auto max-lg:min-h-20"><SocialMediaTabs /></div>
        </div>
    )
}
