import { GoArrowUpRight } from "react-icons/go";

export default function ContactButton() {
    return (
        <div className="glass bg-white/[0.04] text-[#F8F9FA] border border-white/10 rounded-3xl flex flex-col justify-between pb-5">
            <div className="flex items-center text-2xl justify-between mx-5 mt-5">
                <div>
                <p>Have some</p>
                <p>Questions ?</p>
                </div>
                <GoArrowUpRight className="h-[8vh] w-[8vh]" />
            </div>
            <h1 className="text-[6vh] font-semibold ml-5">Contact me</h1>
        </div>
    );
};