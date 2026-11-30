import gsap from "gsap";

// card glow follows the cursor: sets --mx/--my on each card's first child. Returns a cleanup.
export function cursorGlow(cards: HTMLElement[]) {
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
}
