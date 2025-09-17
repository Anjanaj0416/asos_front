import { Link } from "react-router-dom";

export default function NewIn({ onNavigate }) {

    const handleLinkClick = () => {
        // Call the parent function to close the dropdown
        if (onNavigate) {
            onNavigate();
        }
    };
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-120px] ">
            <div className="w-[95%] h-[90%] flex flex-row  bg-green-600 ">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">NEW PRODUCTS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600" onClick={handleLinkClick} >View All</Link>
                        <Link to="/viewall/newIn/clothing" className="text-black text-lg   pl-6 hover:text-blue-600" onClick={handleLinkClick} >Clothing</Link>
                        <Link to="/viewall/newIn/shoes" className="text-black text-lg   pl-6 hover:text-blue-600" onClick={handleLinkClick} >Shoes</Link>
                        <Link to="/viewall/newIn/today" className="text-black text-lg  font-bold  pl-6 hover:text-blue-600">New In: Today</Link>
                        <Link to="/viewAll" className="text-black text-lg mfont-bold  pl-6 hover:text-blue-600">New In : Selling Fast</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">T-shirts & Vests</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600" >Jeans & Trousers</Link>
                        <Link to="/viewall/newIn/accessories" className="text-black text-lg   pl-6 hover:text-blue-600" onClick={handleLinkClick}>Accessoies</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Underwear</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Jumpers</Link>

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">SUMMER</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">Summer Essentials</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">Linen</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">Summertime Prep</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">Light Jackets</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center  ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">Denim</span>
                                    </div>
                                </div>
                            </Link>
                            
                        

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black ">
                    <div className="w-full  flex  bg-white  h-[50px]">
                        <h1 className="text-lg font-bold pl-9">BRAND DROPS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">ASOS DESIGN</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">adidas</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">British Brands</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-black ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">New Balance</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center border-b-2 border-gray-800 ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">New Look</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-row group w-full h-[60px]">
                                    <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center  ml-3 h-full w-[60%]">
                                        <span className="text-black text-lg ml-2  group-hover:text-blue-600">The North Face</span>
                                    </div>
                                </div>
                            </Link>
                            
                        

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black ">
                    <div className="w-full  flex  bg-white  h-[50px]">
                        <h1 className="text-lg font-bold pl-9">NEW EDITS</h1>
                        
                        </div>

                </div>

            </div>

        </div>
    )
}