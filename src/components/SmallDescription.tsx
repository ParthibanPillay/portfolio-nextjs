import Image from "next/image"

export default function SmallDescription() {
    return (
        <div className="glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl">
            <div className="grid mt-4 mx-5 gap-4">
                <Image
                    src="/star_logo.png"
                    alt="star logo"
                    height={100}
                    width={100}
                    className="h-[8vh] w-auto"
                />
                <h1 
                className="text-[2.1vh] font-extalight"
                >I{"'"}m a passionate and curious developer with a strong interest in building practical and creative solutions through code. I enjoy exploring new technologies, learning continuously, and working on projects that solve real-world problems.</h1>
            </div>
        </div>
    );
};