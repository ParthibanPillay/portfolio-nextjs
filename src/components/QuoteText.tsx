import SpinningFloral from "./SpinningFloral";

export default function QuoteText() {
    return (
        <div className="@container relative grid content-between gap-4 py-6 outline outline-1 outline-[#0D99FF] outline-offset-0 glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <SpinningFloral className="ml-7" />
            <div className="text-[clamp(1.5rem,8cqw,3rem)] font-bold mx-7 bento:text-[clamp(1.25rem,min(8cqw,4.2vh),3.125rem)]">
                <p>Artist Redefining</p>
                <p> <span className="font-extralight">Architecture </span>with</p>
                <p>AI-Driven Design</p>
            </div>
        </div>
    );
};