import { Link } from "react-router-dom";

export default function Brands() {
    return (
        <div className="w-[1270px] h-[550px] bg-white flex items-center justify-center absolute top-[25px] left-[-530px] ">
            <div className="w-[95%] h-[90%] flex flex-row  bg-green-600 ">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-5">TOP BRANDS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg  font-bold  pl-6 hover:text-blue-600">A - Z of brands</Link>
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">adidas</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Calvin Klein</Link>
                        <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Carhartt WIP</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Jack & Jones</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">New Balance</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">New Era</Link>
                        <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">On running</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Polo Ralph Lauren</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">The North Face</Link>


                    </div>

                </div>


                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <p className="text-lg font-bold pl-7">ASOS BRANDS</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">View all</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">ASOS DESIGN</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">4505</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%] ">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Topman</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">COLLUSION</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Reclaimed Vintage</span>
                                </div>
                            </div>
                        </Link>



                    </div>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <p className="text-lg font-bold pl-7">DISCOVER BRANDS</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">New In</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Premium Brands</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Outdoor</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%] ">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Streetwear</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Trainers</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Emerging Brands</span>
                                </div>
                            </div>
                        </Link>



                    </div>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full flex h-[50px] bg-white ">
                        <p className="text-lg font-bold pl-5">FEATURED</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2 h-[445px]  ">
                        <div className="flex flex-row  w-full h-[220px] pl-3 ">
                            <Link to="/summeressentials"   >
                            <div className="flex relative group w-full h-full ">
                            <div className="w-full h-full ">
                                <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://t4.ftcdn.net/jpg/01/17/80/71/360_F_117807181_pWV03FZfwsiHMUB2uJ6BeReNvqLQoCnT.jpg" />
                            </div>
                            <div className="absolute inset-0 flex items-end justify-center mb-8">
                                <p className="text-black text-xl ml-2 font-bold">PREMIUM BRANDS</p>
                            </div>
                            </div>
                                
                            </Link>

                        </div>
                        <div className="flex flex-row bg-white w-full h-[220px] pl-3 ">
                            <Link to="/summeressentials"   >
                            <div className="flex relative group w-full h-full ">
                            <div className="w-full h-full ">
                                <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://t4.ftcdn.net/jpg/01/17/80/71/360_F_117807181_pWV03FZfwsiHMUB2uJ6BeReNvqLQoCnT.jpg" />
                            </div>
                            <div className="absolute inset-0 flex items-end justify-center mb-8">
                                <p className="text-black text-xl ml-2 font-bold">PLUS SIZE BRANDS</p>
                            </div>
                            </div>
                                
                            </Link>

                        </div>

                    </div>

                </div>





            </div>
        </div>
    );
}   