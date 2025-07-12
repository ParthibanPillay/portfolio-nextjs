import Image from "next/image"

export default function SmallDescription() {
    return (
        <div className="bg-[#1b1818] text-white rounded-3xl">
            <div className="grid mt-5 ml-5 gap-30">
                <Image
                    src="/star_logo.png"
                    alt="star logo"
                    height={100}
                    width={100}
                    className="mt-7"
                />
                <h1 
                className="text-2xl font-extalight"
                >I{"'"}m a passionate and curious developer with a strong interest in building practical and creative solutions through code. I enjoy exploring new technologies, learning continuously, and working on projects that solve real-world problems.</h1>
            </div>
        </div>
    );
};