import { Link } from "react-router-dom";

export default function WActivewear() {
    return (
        <div className="w-[1270px] h-[500px] bg-white flex items-center justify-center absolute top-[25px] left-[-930px] ">
            <div className="w-full h-[90%] flex flex-row bg-white">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-6">SHOP BY PRODUCT</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-3  bg-white ">
                        
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Trainers</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Tops</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Leggings</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Sports bras</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Jackets</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Hoodies & Sweatshirts</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shorts</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Accessories</Link>
                        
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white flex flex-row">
                    <div className="h-full w-full border-l-4 flex flex-col">
                        <div className="w-full  flex h-[40px] bg-white  ">
                            <h1 className="text-lg font-bold pl-9">SHOP BY SHADE</h1>
                        </div>
                        <div className="w-full h-[160px] bg-white flex  mt-2 flex-row  ">
                            <div className="w-[50%] h-full">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Running</span>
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
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Gym & Training</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        </div>

                        <div className="w-full h-[160px] bg-white flex  flex-row  ">
                            <div className="w-[50%] h-full  ">
                                <Link to="/summeressentials" >
                                    <div className="flex flex-col group w-full h-full ">
                                        <div className="h-[70%] w-full items-center justify-center flex">
                                            <img className="w-24 h-24 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                        </div>
                                        <div className="flex items-center justify-center  h-[30%] w-full">
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Outdoors</span>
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
                                            <span className="text-black text-m ml-2  group-hover:text-blue-600">Yaga & Pilates</span>
                                        </div>
                                    </div>
                                </Link>

                            </div>

                        </div>

                    </div>
                    
                </div>
                <div className="w-[25%] h-full bg-white border-l-2  ">
                    <div className="w-full flex h-[40px] bg-white ">
                        <p className="text-lg font-bold pl-5">SHOP BY EDIT</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2 h-[415px]  ">
                        <div className="flex flex-row  w-full h-[205px] pl-3 px-2">
                            <Link to="/summeressentials"   >
                                <div className="flex relative group w-full h-full ">
                                    <div className="w-full h-full ">
                                        <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://t4.ftcdn.net/jpg/01/17/80/71/360_F_117807181_pWV03FZfwsiHMUB2uJ6BeReNvqLQoCnT.jpg" />
                                    </div>
                                    <div className="absolute inset-0  flex items-end justify-end mb-5 ">
                                        <p className="text-black text-xl ml-2 font-bold mr-10">MARATHON MOMENT</p>
                                        
                                    </div>
                                </div>

                            </Link>

                        </div>
                        <div className="flex flex-row bg-white w-full h-[205px] pl-3 px-2">
                            <Link to="/summeressentials"   >
                                <div className="flex relative group w-full h-full ">
                                    <div className="w-full h-full ">
                                        <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://t4.ftcdn.net/jpg/01/17/80/71/360_F_117807181_pWV03FZfwsiHMUB2uJ6BeReNvqLQoCnT.jpg" />
                                    </div>
                                    <div className="absolute inset-0 flex items-end justify-center mb-8">
                                        <p className="text-black text-xl ml-2 font-bold">MATCH DAY 'FITS</p>
                                    </div>
                                </div>

                            </Link>

                        </div>

                    </div>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2 ">
                    <div className="w-full flex h-[40px] ">
                        <p className="text-lg font-bold pl-6">SHOP BY BRAND</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2 h-[415px]  ">
                        <div className="flex flex-row bg-white w-full h-[205px] pl-3 ">
                            <Link to="/summeressentials"   >
                                <div className="flex relative group w-full h-full ">
                                    <div className="w-full h-full ">
                                        <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://www.stonedsanta.in/wp-content/uploads/2019/07/Inferno-Customized-Shoes.jpg" />
                                    </div>
                                    <div className="absolute inset-0 flex items-end justify-center mb-8">
                                        <p className="text-white text-xl ml-2 font-bold">4505</p>
                                    </div>
                                </div>

                            </Link>

                        </div>
                        <div className="flex flex-row bg-white w-full h-[205px] pl-3 ">
                            <Link to="/summeressentials"   >
                                <div className="flex relative group w-full h-full ">
                                    <div className="w-full h-full ">
                                        <img className="w-full h-full py-1 px-1 border-2 border-solid border-gray-300 group-hover:border-blue-600" src="https://www.stonedsanta.in/wp-content/uploads/2019/07/Inferno-Customized-Shoes.jpg" />
                                    </div>
                                    <div className="absolute inset-0 flex items-end justify-center mb-8">
                                        <p className="text-white text-xl ml-2 font-bold">TALA</p>
                                    </div>
                                </div>

                            </Link>

                        </div>

                    </div>
                </div>

                

            </div>

        </div>)
}