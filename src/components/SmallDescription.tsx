import Image from "next/image"

export default function SmallDescription() {
    return (
        <div className="@container glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <div className="grid my-4 mx-5 gap-[min(1rem,1.5vh)]">
                <Image
                    src="/star_logo.png"
                    alt="star logo"
                    height={100}
                    width={100}
                    className="size-[clamp(2.5rem,8vh,6.25rem)]"
                />
                <h1 
                className="text-base font-extralight bento:text-[clamp(0.8125rem,min(5cqw,2.1vh),1.5rem)]"
                >I{"'"}m a passionate and curious developer with a strong interest in building practical and creative solutions through code. I enjoy exploring new technologies, learning continuously, and working on projects that solve real-world problems.</h1>
            </div>
        </div>
    );
};