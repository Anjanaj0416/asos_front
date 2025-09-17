import { Link } from "react-router-dom";

export default function WNewIn() {
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-120px] ">
            <div className="w-full h-[90%] flex flex-row bg-green-600">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">NEW PRODUCTS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">View All</Link>
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">Clothing</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shoes</Link>
                        <Link to="/accessories" className="text-black text-lg  font-bold  pl-6 hover:text-blue-600">New In: Today</Link>
                        <Link to="/viewAll" className="text-black text-lg font-bold  pl-6 hover:text-blue-600">New In : Selling Fast</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Dresses</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Tops</Link>
                        <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Jeans & Trousers</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Face + Body</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Accessories</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Lingerie & Nightwear</Link>


                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">SUMMER</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px] ">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex  items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Summer Essentials</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Sundresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Summertime Prep</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Denim</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full border-b-2 border-black w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Soft pastels</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Light Jackets</span>
                                </div>
                            </div>
                        </Link>



                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black ">
                    <div className="w-full  flex  bg-white  h-[50px]">
                        <h1 className="text-lg font-bold pl-9">YOUR MOST HYPED</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">View All</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Tops</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-black ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Knits & Sweats</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 border-gray-800 ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Jeans & Trousers</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2 font-bold group-hover:text-blue-600">Collections</span>
                                </div>
                            </div>
                        </Link>



                    </div>
                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">NEW EDITS</h1>
                    </div>

                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://images.pexels.com/photos/17758677/pexels-photo-17758677.jpeg?cs=srgb&dl=pexels-hardeep-17758677.jpg&fm=jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex flex-col items-end justify-center w-full h-full  ">
                                <span className=" text-lg font-bold text-white mr-7">Modest</span>
                                <span className=" text-lg font-bold text-white  mr-7">fashion</span>

                            </div>
                        </div>
                    </Link>

                </div>

            </div>

        </div>)
}