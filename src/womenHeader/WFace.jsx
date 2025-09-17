import { Link } from "react-router-dom";

export default function WFace() {
    return (
        <div className="w-[1270px] h-[560px] bg-white flex items-center justify-center absolute top-[25px] left-[-400px] ">
            <div className="w-full h-[90%] flex flex-row ">
                <div className="w-[25%] h-full bg-white">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-7">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">

                        <Link to="/clothing" className="text-red-600 text-m pl-6 font-bold hover:text-blue-600">Up to 50% off face + body brands</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 font-bold hover:text-blue-600">Selling Fast</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Body care</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 font-bold hover:text-blue-600">Gifts</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Makeup</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Makeup</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Skin Care</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">Suncare & tannoing</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Tools & accessories</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Minis</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Wellness</Link>

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4 ">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-7">SHOP BY BRAND</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6  hover:text-blue-600">Caudalie</Link>
                        <Link to="/clothing" className="text-black text-lg pl-6  hover:text-blue-600">Cetaphil</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">Cetaphill</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">Hanz de Fuko</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Malin + Goetz</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Murdock London</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Olaplex</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Revolution Skincare</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">The Inkey List</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">The Ordinary</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Uppercut Deluxe</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Wahl</Link>
                        <Link to="/beauty" className="text-black font-bold text-lg pl-6 hover:text-blue-600">A - Z of brands</Link>

                    </div>

                </div>



                <div className="w-[25%] h-full bg-white flex flex-row">
                    <div className="h-full w-full border-l-4 flex flex-col">
                        <div className="w-full  flex h-[40px] bg-white  ">
                            <h1 className="text-lg font-bold pl-9">SHOP BY BODY FIT</h1>
                        </div>
                        <div className="w-full h-[140px] bg-white flex  mt-2 flex-row  ">
                            <div className="w-[50%] h-full  ">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Korean skincare</span>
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
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Latest Drops</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        </div>

                        <div className="w-full h-[140px] bg-white flex  flex-row  ">
                            <div className="w-[50%] h-full  ">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Holiday essentials</span>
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
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Trending now</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        </div>

                    </div>
                </div>

                <div className="w-[25%] h-full bg-white border-l-4 ">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-5">DISCOVER</h1>
                    </div>

                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://st3.depositphotos.com/5124971/17716/i/450/depositphotos_177163496-stock-photo-set-cosmetics-makeup-brushes-black.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex  items-end justify-center w-full h-full  ">
                                <span className=" text-xl font-bold text-white mb-8">DISCOVER FACE + BODY</span>
                                

                            </div>
                        </div>
                    </Link>

                </div>
            </div>

        </div>
    )
}