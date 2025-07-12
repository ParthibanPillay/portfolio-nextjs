import Image from "next/image"

export default function QuoteText() {
    return (
        <div className="grid py-30 bg-[#1b1818] text-white rounded-3xl">
            <div className="ml-7">
                <Image
                    src="/floral_1.png"
                    height={150}
                    width={150}
                    alt="floral logo"
                />
            </div>
            <div className="text-5xl font-bold ml-7">
                <p>Artist Redefining</p>
                <p> <span className="font-extralight">Architecture </span>with</p>
                <p>AI-Driven Design</p>
            </div>
        </div>
    );
};