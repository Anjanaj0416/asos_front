import { useState } from "react";

export default function SecondHeader() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleMouseEnter = () => {
        setIsDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        setIsDropdownOpen(false);
    };

    return (
        <div className=" bg-black flex flex-col">
            <div className="w-full h-[77px]  flex">
                <div className="w-[85%] h-full  items-center  justify-center grid grid-cols-3 mx-24">
                    <button className=" flex justify-self-start text-white items-center justify-center border border-white py-2 px-2 hover:text-gray-300 hover:border-gray-300">WOMEN</button>
                    <div className="flex h-full flex-col justify-self-center text-center cursor-pointer relative "
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        >
                        <h1 className="text-m font-bold text-white">Extra up to 30% off 1000s of styles</h1>
                        <h1 className="text-m font-bold text-white  ">Already up to 60% off</h1>
                        <h1 className="text-m font-bold text-white ">Use code : Deals</h1>
                        {isDropdownOpen && (
                            <div className="absolute flex  w-[700px] h-[30px] bg-gray-200 items-center justify-center left-1/2 transform -translate-x-1/2 top-full mt-2">
                                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                    <div className="w-4 h-4 bg-gray-200 transform rotate-45"></div>
                                </div>
                                <span className="text-sm  text-black">Ends 8am UTC + 1/ BST,09:00 UTC+2 on 18 August 2025. While stocks last. Selected styles marked down on site. </span>
                            </div>
                        )}
                    </div>
                    <button className=" justify-self-end flex text-white items-center justify-center border border-white py-2 px-2 hover:text-gray-300 hover:border-gray-300">MEN</button>
                </div>
            </div>
            

        </div>


    )
}

///top-full - Positions the top edge at the bottom of the parent (100% from top)
//