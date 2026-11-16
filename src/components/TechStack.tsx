"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SiTailwindcss, SiReact, SiNodedotjs, SiNextdotjs, SiExpress, SiMongodb, SiPandas, SiScikitlearn, SiDocker, SiPython, SiGnubash, SiStreamlit } from "react-icons/si";
import { FaNetworkWired } from "react-icons/fa"; // no Nmap logo in react-icons

const stack = [
    { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    { name: "React", Icon: SiReact, color: "#61DAFB" },
    { name: "NodeJS", Icon: SiNodedotjs, color: "#5FA04E" },
    { name: "NextJS", Icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "Express", Icon: SiExpress, color: "#9CA3AF" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "Python", Icon: SiPython, color: "#FFD43B" },
    { name: "Pandas", Icon: SiPandas, color: "#E70488" },
    { name: "scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "Bash", Icon: SiGnubash, color: "#4EAA25" },
    { name: "Nmap", Icon: FaNetworkWired, color: "#4682B4" },
    { name: "Streamlit", Icon: SiStreamlit, color: "#FF4B4B" },
];
const half = Math.ceil(stack.length / 2);
const columns = [stack.slice(0, half), stack.slice(half)]; // 2 columns, 3 visible rows each

export default function TechStack() {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // each column is its list twice; sliding by half loops seamlessly
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
            const tweens = gsap.utils.toArray<HTMLElement>(".track").map((el, i) =>
                gsap.fromTo(el, { yPercent: i ? -50 : 0 }, { yPercent: i ? 0 : -50, duration: 6 * columns[i].length, ease: "none", repeat: -1, force3D: true }));
            const slow = (t: number) => tweens.forEach((tw) => gsap.to(tw, { timeScale: t, duration: 0.5, overwrite: true }));
            const el = root.current!;
            const over = () => slow(0.2), out = () => slow(1);
            el.addEventListener("pointerenter", over);
            el.addEventListener("pointerleave", out);
            return () => { el.removeEventListener("pointerenter", over); el.removeEventListener("pointerleave", out); };
        });
    }, { scope: root });

    return (
        <div ref={root} className="text-[#F8F9FA] p-5 glass bg-white/[0.04] border border-white/10 rounded-3xl flex flex-col overflow-hidden">
            <p className="ml-3 text-3xl">Tech Stack</p>
            <div className="mt-4 flex-1 min-h-0 grid grid-cols-2 gap-3">
                {columns.map((col, c) => (
                    <div key={c} className="relative overflow-hidden [mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)]">
                        {/* track holds the list twice; each item is 1/3 of the column */}
                        <div className="track flex flex-col" style={{ height: `${(col.length * 2 * 100) / 3}%` }}>
                            {[...col, ...col].map(({ name, Icon, color }, i) => (
                                <div key={i} className="flex-1 p-1.5">
                                    <div className="group glass relative flex size-full flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.12] text-sm font-medium">
                                        {/* hover: gradient in the tool's brand colour */}
                                        <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                            style={{ background: `linear-gradient(135deg, ${color}99, ${color}1a)` }} />
                                        <Icon className="relative size-8" style={{ color }} />
                                        <span className="relative">{name}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
