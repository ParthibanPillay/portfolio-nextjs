import IconButtons from "./IconButtons";
import { RainbowButton } from "./ui/rainbow-button";

export default function TechStack() {
    return (
        <div className="text-white p-5 bg-[#1b1818] rounded-3xl h-[790px]">
            <p className="ml-3 text-3xl">Tech Stack</p>
            <div>
                <RainbowButton variant="outline">Tailwind CSS</RainbowButton>
                <RainbowButton variant="outline">React</RainbowButton>
                <RainbowButton variant="outline">NodeJS</RainbowButton>
                <RainbowButton variant="outline">NextJS</RainbowButton>
                <RainbowButton variant="outline">Express</RainbowButton>
                <RainbowButton variant="outline">MongoDB</RainbowButton>
            </div>
        </div>
    )
}