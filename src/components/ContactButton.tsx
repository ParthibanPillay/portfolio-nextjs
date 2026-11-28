import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";

export default function ContactButton() {
    return (
        <Link href="/contact" className="@container glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl flex flex-col justify-between gap-4 pb-5">
            <div className="flex items-center text-2xl justify-between mx-5 mt-5">
                <div>
                <p>Have some</p>
                <p>Questions ?</p>
                </div>
                <GoArrowUpRight className="size-[clamp(2.5rem,min(18cqw,8vh),6rem)] shrink-0" />
            </div>
            <h1 className="text-[clamp(1.75rem,min(12cqw,6vh),4.5rem)] font-semibold mx-5">Contact me</h1>
        </Link>
    );
};