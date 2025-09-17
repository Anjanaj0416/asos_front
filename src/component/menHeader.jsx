import { useState } from "react";
import { Link } from "react-router-dom";
import NewIn from "../menHeader/newIn";
import Clothing from "../menHeader/clothing";
import Trending from "../menHeader/trending";
import Shoes from "../menHeader/shoes";
import Accessories from "../menHeader/accessories";
import Brands from "../menHeader/brands";
import Activewear from "../menHeader/activewear";
import Tailoring from "../menHeader/tailoring";
import Topman from "../menHeader/topman";
import Sale from "../menHeader/sale";
import Grooming from "../menHeader/grooming";

export default function MenHeader() {

    const [activeDropdown, setActiveDropdown] = useState(null);

    

    const handleMouseEnter = (buttonName) => {
        setActiveDropdown(buttonName);
    };
    const handleMouseLeave = () => {
        setActiveDropdown(null);
    };
    const handleNavigation = () => {
        setActiveDropdown(null); /// Added a new handleNavigation function that sets activeDropdown to null when a link is clicked. Passed the handleNavigation function as onNavigate prop to all dropdown components
    };

    
    return (

        <div className="w-full h-[50px] bg-gray-400 flex ">
            <div className="w-[90%] h-full flex items-center ml-auto ">
                <button
                    className={`w-[5%] h-full flex items-center justify-center text-lg ${
                        activeDropdown === 'newIn' ? 'bg-white' : 'hover:bg-white'
                    }`}
                    onMouseEnter={() => handleMouseEnter('newIn')}
                    onMouseLeave={handleMouseLeave}
                > New in
                </button>
                {activeDropdown === 'newIn' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('newIn')}
                        onMouseLeave={handleMouseLeave}
                        className="flex relative z-50">

                        <NewIn onNavigate={handleNavigation}/> 
                    </div>}  
                <button
                    className={`w-[6%] h-full flex items-center justify-center text-lg ${
                        activeDropdown === 'clothing' ? 'bg-white' : 'hover:bg-white'
                    }`}
                    onMouseEnter={() => handleMouseEnter('clothing')}
                    onMouseLeave={handleMouseLeave}
                > Clothing</button>
                {activeDropdown === 'clothing' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('clothing')}
                        onMouseLeave={handleMouseLeave}
                        className="flex relative z-50">
                        <Clothing onNavigate={handleNavigation} />
                    </div>}


                <button className={`w-[6%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'trending' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('trending')}
                    onMouseLeave={handleMouseLeave}

                > Trending</button>
                {activeDropdown === 'trending' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('trending')}
                        onMouseLeave={handleMouseLeave}

                        className="flex relative z-50">
                        <Trending />
                    </div>}

                <button className={`w-[5%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'shoes' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('shoes')}
                    onMouseLeave={handleMouseLeave}

                > Shoes</button>

                {activeDropdown === 'shoes' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('shoes')}
                        onMouseLeave={handleMouseLeave}


                        className="flex relative z-50">
                        <Shoes />

                    </div>
                }
                <button className={`w-[8%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'accessories' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('accessories')}
                    onMouseLeave={handleMouseLeave}
                > Accessories</button>
                {activeDropdown === 'accessories' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('accessories')}
                        onMouseLeave={handleMouseLeave}

                        className="flex relative z-50">
                        <Accessories />
                    </div>
                }

                <button className={`w-[5%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'brands' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('brands')}
                    onMouseLeave={handleMouseLeave}
                > Brands</button>
                {activeDropdown === 'brands' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('brands')}
                        onMouseLeave={handleMouseLeave}
                        className="flex relative z-50">
                        <Brands />
                    </div>
                }
                <button className={`w-[8%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'activewear' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('activewear')}
                    onMouseLeave={handleMouseLeave}
                > Activewear</button>
                {activeDropdown === 'activewear' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('activewear')}
                        onMouseLeave={handleMouseLeave}
                        className="flex relative z-50">
                        <Activewear />
                    </div>
                }
                <button className={`w-[8%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'grooming' ? 'bg-white' : 'hover:bg-white'
                }`}
                    onMouseEnter={() => handleMouseEnter('grooming')}
                    onMouseLeave={handleMouseLeave}
                    
                > Grooming</button>
                {activeDropdown === 'grooming' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('grooming')}
                        onMouseLeave={handleMouseLeave}
                        
                        className="flex relative z-50">
                            <Grooming />

                    </div>
                }


                <button className={`w-[6%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'tailoring' ? 'bg-white' : 'hover:bg-white'
                }`}
                  onMouseEnter={() => handleMouseEnter('tailoring')}
                  onMouseLeave={handleMouseLeave}
                  > Tailoring</button>
                  {activeDropdown === 'tailoring' &&
                    <div
                      onMouseEnter={() => handleMouseEnter('tailoring')}
                      onMouseLeave={handleMouseLeave}
                      
                      className="flex relative z-50">
                        <Tailoring />
                      
                    </div>
                    }

                <button className={`w-[6%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'topman' ? 'bg-white' : 'hover:bg-white'
                }`}
                onMouseEnter={() => handleMouseEnter('topman')}
                onMouseLeave={handleMouseLeave}
                > Topman</button>
                {activeDropdown === 'topman' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('topman')}
                        onMouseLeave={handleMouseLeave}
                        
                        className="flex relative z-50">
                            <Topman />
                        
                    </div>
                    }

                <button className={`w-[5%] h-full flex items-center justify-center text-lg ${
                    activeDropdown === 'sale' ? 'bg-white' : 'hover:bg-white'
                }`}
                onMouseEnter={()=>handleMouseEnter('sale')}
                onMouseLeave={handleMouseLeave}
                > Sale</button>
                {activeDropdown === 'sale' &&
                    <div
                        onMouseEnter={() => handleMouseEnter('sale')}
                        onMouseLeave={handleMouseLeave}
                        
                        className="flex relative z-50">
                        <Sale />
                    </div>
                }

            </div>

        </div >
    );
}