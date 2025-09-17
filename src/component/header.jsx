import { Link, useLocation } from "react-router-dom";
import { FiSearch } from "react-icons/fi";


import { IoMdHeartEmpty } from "react-icons/io";
import { BsBag } from "react-icons/bs";
import { useEffect, useRef, useState } from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";
import { LiaCommentDotsSolid } from "react-icons/lia";
import { PiDeviceTabletSpeakerBold } from "react-icons/pi";
import { VscAccount } from "react-icons/vsc";


export default function Header() {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   
    const location = useLocation();


    /*useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);*/

    const handleMouseEnter = () => {
        setIsDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        setIsDropdownOpen(false);
    };
    /*const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };*/
    const isActiveLink = (path) => {
        return location.pathname === path;
    };

    return (
        <div className="w-full h-[55px] bg-gray-700 ">
            <div className="w-[90%] h-full mx-auto flex  items-center ">
                <div className="w-[7%] h-full flex items-center justify-center ">
                    <Link to="/" className=" text-white text-2xl  ">asos</Link>
                </div>
                <div className= {`w-[9%] h-full flex items-center justify-center border-l-2 border-r-2 border-white hover:bg-gray-400 ${isActiveLink('/women') ? 'bg-gray-400' : ''} `}>
                    <Link to="/women" className=" text-white text-2xl  ">women</Link>
                </div>
                <div className={`w-[9%] h-full flex items-center justify-center border-l-2 border-r-2 border-white hover:bg-gray-400 ${isActiveLink('/men') ? 'bg-gray-400' : ''} `}>
                    <Link to="/men" className=" text-white text-2xl  ">men</Link>
                </div>
                
                <div className="w-[60%] h-full flex items-center justify-center ">
                    <div className="w-[90%] h-[70%]  items-center justify-center flex relative">
                        <input type="search" placeholder="Search for items and brands" className="w-full h-full rounded-full pl-4" />
                        <FiSearch type="submit" className="text-2xl text-black absolute right-4" />
                    </div>
                </div>
                <div className="w-[9%] h-full flex items-center justify-between relative">
                    <div
                        /*onClick={toggleDropdown}*/
                        onMouseEnter={handleMouseEnter}
                         >
                        <VscAccount className="text-2xl text-white cursor-pointer" />

                        {isDropdownOpen && (
                            <div className="absolute top-[55px] right-4 w-[300px] h-[300px] bg-white z-50 "
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div className="w-full h-[15%] bg-white border-b-2 border-black flex relative" >
                                    <div className=" h-full flex items-center gap-4  left-2 absolute ">
                                        <Link to="/signin" className="text-black text-lg ml-2 underline ">sign In</Link>
                                        <span className="text-black text-lg ml-1 ">|</span>
                                        <Link to="/login" className="text-black text-lg ml-2 underline">login</Link>
                                    </div>
                                    <div className="w-full h-full flex items-center justify-end absolute right-2 ">
                                        <IoMdClose size={26} onClick={() => setIsDropdownOpen(false)} />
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

                            </div>)}
                    </div>
                    <IoMdHeartEmpty className="text-2xl text-white " />
                    <BsBag className="text-2xl text-white " />
                </div>

            </div>
        </div>
    );
}