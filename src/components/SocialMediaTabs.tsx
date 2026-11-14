import Link from "next/link";

export default function SocialMediaTabs() {
    return (
        <div className="h-full">
            <div className="h-full flex items-center justify-center text-2xl glass bg-white/[0.04] border border-white/10 font-extralight gap-x-10 text-[#F8F9FA] rounded-3xl">
                <div>
                    <Link href="/projects">Github</Link>
                </div>
                <div>
                    <Link href="/about">LinkedIn</Link>
                </div>
                <div>
                    <Link href="/contact">Twitter</Link>
                </div>
            </div>
        </div>
    )
}