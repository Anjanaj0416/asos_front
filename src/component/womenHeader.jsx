import { useState } from "react";

import WNewIn from "../womenHeader/wNewIn";
import WDresses from "../womenHeader/WDresses";
import WClothing from "../womenHeader/WClothing";
import WFace from "../womenHeader/WFace";
import WTrending from "../womenHeader/WTrending";
import WShoes from "../womenHeader/Wshoes";
import WAccessories from "../womenHeader/WAccessories";
import WWedding from "../womenHeader/WWedding";
import WBrands from "../womenHeader/WBrands";
import WActivewear from "../womenHeader/WActivewear";
import WTopshop from "../womenHeader/WTopshop";
import WSale from "../womenHeader/WSale";

export default function WomenHeader() {

    const [activeDropdown, setActiveDropdown] = useState(null);

    const handleMouseEnter = (buttonName) => {
        setActiveDropdown(buttonName);
    };
    const handleMouseLeave = () => {
        setActiveDropdown(null);
    };
    return (
        <div className="w-full h-[50px] bg-gray-400 flex ">
            <div className="w-[90%] h-full flex items-center ml-auto ">
                <button className={`w-[5%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'newIn' ? 'bg-white' : 'hover:bg-white'}`}
                    onMouseEnter={() => handleMouseEnter('newIn')}
                    onMouseLeave={handleMouseLeave}
                > New in</button>
                {activeDropdown === 'newIn' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('newIn')}
                        onMouseLeave={handleMouseLeave}

                    >
                        <WNewIn />
                    </div>}
                <button className={`w-[6%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'dresses' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('dresses')}
                    onMouseLeave={handleMouseLeave}
                > Dresses</button>
                {activeDropdown === 'dresses' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('dresses')}
                        onMouseLeave={handleMouseLeave}

                    >
                        <WDresses />
                    </div>}
                <button className={`w-[6%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'clothing' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('clothing')}
                    onMouseLeave={handleMouseLeave}
                    > Clothing</button>
                {activeDropdown === 'clothing' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('clothing')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WClothing />
                    </div>}
                <button className={`w-[9%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'faceBody' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('faceBody')}
                    onMouseLeave={handleMouseLeave}
                    > Face + Body</button>
                {activeDropdown === 'faceBody' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('faceBody')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WFace />
                    </div>}

                <button className={`w-[6%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'trending' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('trending')}
                    onMouseLeave={handleMouseLeave}
                    > Trending</button>
                {activeDropdown === 'trending' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('trending')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WTrending />
                    </div>}
                <button className={`w-[5%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'shoes' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('shoes')}
                    onMouseLeave={handleMouseLeave}
                    > Shoes</button>
                {activeDropdown === 'shoes' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('shoes')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WShoes />
                    </div>}
                <button className={`w-[8%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'accessories' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('accessories')}
                    onMouseLeave={handleMouseLeave}
                    > Accessories</button>
                {activeDropdown === 'accessories' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('accessories')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WAccessories />
                    </div>}
                <button className={`w-[6%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'wedding' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('wedding')}
                    onMouseLeave={handleMouseLeave}
                    > Wedding</button>
                {activeDropdown === 'wedding' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('wedding')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WWedding />
                    </div>}
                <button className={`w-[5%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'brands' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('brands')}
                    onMouseLeave={handleMouseLeave}
                    > Brands</button>
                {activeDropdown === 'brands' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('brands')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WBrands />
                    </div>}
                <button className={`w-[8%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'activewear' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('activewear')}
                    onMouseLeave={handleMouseLeave}
                    > Activewear</button>
                {activeDropdown === 'activewear' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('activewear')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WActivewear />
                    </div>}
                <button className={`w-[6%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'topshop' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('topshop')}
                    onMouseLeave={handleMouseLeave}
                    > Topshop</button>
                {activeDropdown === 'topshop' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('topshop')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WTopshop />
                    </div>}
                <button className={`w-[5%] h-full flex items-center justify-center hover:bg-white text-lg ${activeDropdown === 'sale' ? 'bg-white' : 'hover:bg-white'} `}
                    onMouseEnter={() => handleMouseEnter('sale')}
                    onMouseLeave={handleMouseLeave}
                    > Sale</button>
                {activeDropdown === 'sale' &&
                    <div className="flex relative z-50"
                        onMouseEnter={() => handleMouseEnter('sale')}
                        onMouseLeave={handleMouseLeave}
                        
                    >
                        <WSale />
                    </div>}

            </div>

        </div >
    );
}