import { GoArrowUpRight } from "react-icons/go";

export default function ContactButton() {
    return (
        <div className="bg-[#FE866B] rounded-3xl gap-5">
            <div className="flex items-center text-2xl gap-80 ml-5 mt-7">
                <div>
                <p>Have some</p>
                <p>Questions ?</p>
                </div>
                <GoArrowUpRight className="h-[90px] w-[90px]" />
            </div>
            <h1 className="text-6xl font-semibold mt-[280px] ml-5">Contact me</h1>
        </div>
    );
};