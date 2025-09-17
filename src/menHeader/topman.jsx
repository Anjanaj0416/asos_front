import { Link } from "react-router-dom";

export default function Topman() {
    return (
        <div className="w-[1270px] h-[500px] bg-white flex items-center justify-center absolute top-[25px] left-[-910px] ">
            <div className="w-[95%] h-[90%] flex bg-black">
                <div className="w-[25%] h-full bg-white">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-6">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/clothing" className="text-black text-lg pl-6  hover:text-blue-600">New in</Link>
                        <Link to="/all" className="text-black text-lg pl-6  hover:text-blue-600">View all</Link>
                        
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">SUITS & TAILORING</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">T-Shirts & Vests</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Shirts</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Shorts</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Trousers & Chinos</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Jeans</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Jackets & Coats</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">Jumpers & Cardigans</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">Hoodies & Sweatshirts</Link>
                    </div>
                </div>

                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-6">SHOP BY EDIT</p>
                    </div>
                    <div className="w-full flex flex-col  h-[90%] bg-white">
                        <div className="w-full flex flex-row gap-4  h-[50%] ">
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12 group-hover:text-blue-600">Last of Summer</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12 group-hover:text-blue-600">Transitional Layering</span>
                                    </div>
                                </div>
                            </Link>

                        </div>
                        <div className="w-full flex flex-row gap-4 h-[50%] ">
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center   h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12  group-hover:text-blue-600">Essentials</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12 group-hover:text-blue-600">Occasionwear</span>
                                    </div>
                                </div>
                            </Link>

                        </div>



                    </div>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2 ">
                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://previews.123rf.com/images/feedough/feedough1209/feedough120900241/15154782-young-male-model-wearing-a-casual-jeans-shirt-posing-in-the-studio.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                                <h1 className=" text-lg font-bold text-white mb-9 ">DISCOVER TOPMAN</h1>

                            </div>
                        </div>
                    </Link>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2 ">
                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://previews.123rf.com/images/feedough/feedough1209/feedough120900241/15154782-young-male-model-wearing-a-casual-jeans-shirt-posing-in-the-studio.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                                <h1 className=" text-lg font-bold text-white mb-9 ">BESTSELLERS</h1>

                            </div>
                        </div>
                    </Link>

                </div>




            </div>

        </div>
    )
}