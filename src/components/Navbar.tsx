import Link from "next/link";

const tabs = ["projects", "about", "contact"];

// animated by the master timeline in PortfolioContent (#navbar, #logo, .nav-tab)
export default function Navbar() {
    return (
        <div id="navbar" className="invisible flex size-full items-center justify-between px-10 glass font-bold bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <div id="logo" className="invisible text-4xl">
                PARTHIBAN PILLAY
            </div>
            <div className="flex items-center justify-center text-4xl gap-x-10">
                {tabs.map((t) => (
                    <div key={t} className="nav-tab invisible relative hover:text-[#0D99FF] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100">
                        {t === "projects" ? <a href="#projects">{t}</a> : <Link href={`/${t}`}>{t}</Link>}
                    </div>
                ))}
            </div>
        </div>
    )
};
