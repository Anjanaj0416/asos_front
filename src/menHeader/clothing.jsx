import { Link } from "react-router-dom";

export default function Clothing() {
    const handleLinkClick = () => {
        // Call the parent function to close the dropdown
        if (onNavigate) {
            onNavigate();
        }
    };
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-200px] ">
            <div className="w-[95%] h-[90%] flex flex-row  bg-green-600 ">
                <div className="w-[50%] h-full  bg-white">
                    <div className="w-full  flex h-[10%] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">NEW PRODUCTS</h1>
                    </div>
                    <div className="w-full h-[90%] flex  flex-row">
                        <div className="w-[50%] h-full flex  flex-col gap-2  bg-white ">
                            <Link to="/accessories" className="text-black text-lg  font-bold  pl-6 hover:text-blue-600">Top Rated Clothing</Link>
                            <Link to="/viewAll/newIn/clothing" className="text-black text-lg   pl-6 hover:text-blue-600" onClick={handleLinkClick} >New In</Link>
                            <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">T-shirts & Vests</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shirts</Link>
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Co-ords</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Shorts</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Swimwear</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Suits & Tailoring </Link>
                            <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Activewear</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Cargo Trousers</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Hoodies & Coats</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Jackets & Coats</Link>
                        </div>
                        <div className="w-[50%] h-full flex  flex-col gap-2  bg-white ">
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Jeans</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Joggers</Link>
                            <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">Jumpers & Cardigans</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Last chance to buy</Link>
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Loungewear</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Multipacks</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Polo Shirts</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Premium </Link>
                            <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Socks</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Tracksuits</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Trousers & Chinos</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Underwear</Link>


                        </div>

                    </div>



                </div>
                <div className="w-[50%] h-full bg-white flex flex-row">
                    <div className="h-full w-[50%] border-l-2  border-black ">
                        <div className="w-full  flex h-[40px] bg-white  ">
                            <h1 className="text-lg font-bold pl-9">SHOP BY BODY FIT</h1>
                        </div>
                        <div className="w-full h-[150px] bg-white flex  flex-row  ">
                            <div className="w-[50%] h-full  ">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-lg ml-2  group-hover:text-blue-600">Plus Size</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>
                            <div className="w-[50%] h-full ">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-lg ml-2  group-hover:text-blue-600">Tall</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        </div>


                    </div>
                    <div className="h-full w-[50%] border-l-2  border-black ">
                        <div className="w-full  flex h-[50px] bg-white  ">
                            <h1 className="text-lg font-bold pl-9">SHOP BY EDIT</h1>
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


                </div>


            </div>

        </div>
    )
}