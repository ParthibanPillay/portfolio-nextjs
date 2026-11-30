"use client";

import { useActionState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { GoArrowUpRight } from "react-icons/go";
import { sendMessage } from "@/app/(pages)/contact/actions";
import { cursorGlow } from "@/lib/cursorGlow";
import SocialMediaTabs from "./SocialMediaTabs";
import SpinningFloral from "./SpinningFloral";

gsap.registerPlugin(SplitText);

const card = "glass h-full rounded-3xl border border-white/10 bg-white/[0.04] text-[#F8F9FA]";
const label = "flex flex-col gap-1.5 text-sm font-medium transition-colors focus-within:text-[#0D99FF]";
const input = "w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-base font-normal text-[#F8F9FA] outline-none transition duration-300 placeholder:text-white/30 hover:border-white/25 focus:border-[#0D99FF] focus:shadow-[0_0_28px_rgb(13_153_255/0.25)]";

export default function ContactForm() {
    const [state, action, pending] = useActionState(sendMessage, { status: "", values: { name: "", email: "", message: "" } });
    // React resets the form after an action, so the submitted values come back as defaults
    const { name, email, message } = state.values;
    const root = useRef<HTMLElement>(null);

    // entrance + cursor glow
    useGSAP(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");

        gsap.matchMedia().add({
            reduce: "(prefers-reduced-motion: reduce)",
            ok: "(prefers-reduced-motion: no-preference)",
        }, ({ conditions }) => {
            if (conditions!.reduce) {
                gsap.set(cards, { autoAlpha: 1 });
                return;
            }
            const { chars } = SplitText.create("[data-title]", { type: "words,chars" });
            gsap.timeline()
                .fromTo(cards, { y: 60, scale: 0.95, autoAlpha: 0 },
                    { y: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: "power3.out", stagger: 0.12 })
                .from("[data-bloom]", { scale: 0, rotation: -360, duration: 1, ease: "back.out(1.7)" }, 0.2)
                .from(chars, { y: -40, autoAlpha: 0, duration: 0.4, ease: "power3.out", stagger: 0.03 }, 0.3)
                // clearProps so the inline opacity doesn't override the button's disabled style
                .from("[data-field]", { y: 24, autoAlpha: 0, duration: 0.5, ease: "power3.out", stagger: 0.08, clearProps: "all" }, 0.35);

            return cursorGlow(cards);
        });
    }, { scope: root });

    // feedback after each submit: arrow takes off on success, form shakes on error
    useGSAP(() => {
        if (!state.status || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        gsap.fromTo("[data-status]", { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 });
        if (state.ok) {
            gsap.timeline()
                .to("[data-arrow]", { x: 28, y: -28, autoAlpha: 0, duration: 0.35, ease: "power2.in" })
                .fromTo("[data-arrow]", { x: -28, y: 28 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" });
            gsap.fromTo("[data-bloom]", { rotation: 0 }, { rotation: 720, duration: 1.4, ease: "power3.out" });
        } else {
            // shake the wrapper: the .glass element has a CSS transform transition that would fight GSAP
            gsap.fromTo("[data-shake]", { x: -10 }, { x: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        }
    }, { scope: root, dependencies: [state] });

    return (
        <section ref={root} className="grid w-full max-w-6xl gap-4 lg:grid-cols-12">
            {/* the intro column is hidden on mobile, so keep a heading for screen readers */}
            <h1 className="sr-only md:hidden">Contact me</h1>
            <div className="hidden flex-col gap-4 md:flex lg:col-span-5">
                <div data-card className="invisible flex-1">
                    <div className={`${card} @container flex flex-col justify-between gap-8 py-8 outline-1 outline-offset-0 outline-[#0D99FF]`}>
                        <div data-bloom className="ml-7 w-fit"><SpinningFloral /></div>
                        <div className="mx-7">
                            <p className="text-2xl font-extralight">Have some questions?</p>
                            <h1 data-title className="text-[clamp(2.5rem,13cqw,4.5rem)] font-bold leading-tight tracking-tight">Contact me</h1>
                        </div>
                    </div>
                </div>
                <div data-card className="invisible h-20"><SocialMediaTabs /></div>
            </div>

            <div data-shake className="lg:col-span-7">
                <div data-card className="invisible h-full">
                    <form action={action} className={`${card} flex flex-col justify-center gap-4 p-6 sm:p-8`}>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label data-field className={label}>
                                Name
                                <input className={input} name="name" autoComplete="name" placeholder="Your name" required maxLength={100} defaultValue={name} />
                            </label>
                            <label data-field className={label}>
                                Email
                                <input className={input} name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} defaultValue={email} />
                            </label>
                        </div>
                        <label data-field className={label}>
                            Message
                            <textarea className={`${input} resize-none`} name="message" rows={6} placeholder="What's on your mind?" required maxLength={5000} defaultValue={message} />
                        </label>
                        <div data-field>
                            <button disabled={pending} className="group flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#0D99FF] px-5 py-3 text-2xl font-semibold transition-shadow duration-300 hover:shadow-[0_0_28px_rgb(13_153_255/0.5)] disabled:cursor-wait disabled:opacity-50">
                                {pending ? "Sending…" : "Send message"}
                                <span data-arrow>
                                    <GoArrowUpRight className="size-8 transition-transform duration-300 group-hover:rotate-45" />
                                </span>
                            </button>
                        </div>
                        <p data-status aria-live="polite" className={`min-h-6 text-sm ${state.ok ? "text-[#0D99FF]" : "text-white/70"}`}>{state.status}</p>
                    </form>
                </div>
            </div>
        </section>
    );
}
