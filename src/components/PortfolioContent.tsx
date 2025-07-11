import Image from "next/image";
import InfoContent from "./InfoContent";
import ProfilePic from "./ProfilePic";
import SKillsContent from "./SkillsContent";
import SmallDescription from "./SmallDescription";
import ContactButton from "./ContactButton";
import SocialMediaTabs from "./SocialMediaTabs";
import TechStack from "./TechStack";
import QuoteText from "./QuoteText";

export default function PortfolioContent() {
    return (
        <div className="grid grid-cols-3 ml-10 mr-10 mb-10 gap-3">
            {/* 1st column  */}
            <div className="col-span-2 grid grid-rows-2 gap-3 border border-red-600">
                {/* 2 rows grid */}
                <div className="grid grid-cols-3 gap-3 border border-red-600">
                    <div className="col-span-2">
                        <QuoteText />
                    </div>
                    <div className="">
                        <ProfilePic />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <SmallDescription />
                    <ContactButton />
                </div>
            </div>

            {/* 2nd column  */}
            <div className="grid gap-3">
                <TechStack />
                <SocialMediaTabs />
            </div>
        </div>
    )
}