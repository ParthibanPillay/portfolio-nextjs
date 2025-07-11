import Image from "next/image"

export default function QuoteText() {
    return (
        <div className="grid py-30 bg-[#1b1818] text-white rounded-3xl p-10 border">
            <div>
                <Image
                    src="/floral_1.png"
                    height={100}
                    width={100}
                    alt="floral logo"
                />
            </div>
            <div className="text-5xl font-bold">
                <p>Artist Redefining</p>
                <p> <span className="font-extralight">Architecture </span>with</p>
                <p>AI-Driven Design</p>
            </div>
        </div>
    );
};