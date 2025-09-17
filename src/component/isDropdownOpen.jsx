import { AiOutlineQuestionCircle } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";
import { LiaCommentDotsSolid } from "react-icons/lia";
import { PiDeviceTabletSpeakerBold } from "react-icons/pi";
import { VscAccount } from "react-icons/vsc";
import { Link } from "react-router-dom";

export default function IsDropdownOpen() {
    return (
        <div className="absolute top-[55px] right-32 w-[300px] h-[300px] bg-white ">
            <div className="w-full h-[15%] bg-white border-b-2 border-black flex relative" >
                <div className=" h-full flex items-center gap-4  left-2 absolute">
                    <Link to="/signin" className="text-black text-lg ml-2 underline">sign In</Link>
                    <span className="text-black text-lg ml-1 ">|</span>
                    <Link to="/login" className="text-black text-lg ml-2 underline">login</Link>  
                </div>
                <div className="w-full h-full flex items-center justify-end absolute right-2 ">
                    <IoMdClose size ={26} onClick={() => setIsDropdownOpen(false)}/>
                </div>

            </div>
            <div className="w-full h-[85%] flex flex-col mt-4 ml-3 gap-3">
                <div className="flex items-center flex-row gap-3">
                    <VscAccount className="text-2xl text-black" />
                    <Link to="/women" className="text-black text-lg ml-2 ">My Account </Link>
                </div>
                <div className="flex items-center flex-row gap-3">
                    <PiDeviceTabletSpeakerBold className="text-2xl text-black" />
                    <Link to="/men" className="text-black text-lg ml-2 ">My Orders </Link>
                </div>
                <div className="flex items-center flex-row gap-3">
                    <AiOutlineQuestionCircle className="text-2xl text-black" />
                    <Link to="/kids" className="text-black text-lg ml-2 ">Returns Information</Link>
                </div>
                <div className="flex items-center flex-row gap-3">
                    <LiaCommentDotsSolid className="text-2xl text-black" />
                    <Link to="/beauty" className="text-black text-lg ml-2 ">Contact Preference</Link>
                </div>
            </div>
            
        </div>
    );
}