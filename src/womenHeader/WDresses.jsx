import { Link } from "react-router-dom";

export default function WDresses() {
    return (
        <div className="w-[1270px] h-[530px]  flex items-center justify-center absolute top-[25px] bg-white left-[-200px] ">
            <div className="w-full h-[90%] flex flex-row bg-green-600">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-6">SHOP BY TYPE</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg   font-bold  pl-6 hover:text-blue-600">Selling fast</Link>
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Evening dresses</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Day dresses</Link>
                        <Link to="/clothing" className="text-black text-lg font-bold pl-6  hover:text-blue-600">Mini Dresses</Link>
                        <Link to="/shoes" className="text-black text-lg font-bold  pl-6 hover:text-blue-600">Midi Dresses</Link>
                        <Link to="/accessories" className="text-black text-lg  font-bold pl-6 hover:text-blue-600">Mixi Dresses</Link>
                        


                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4  ">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">TRENDING NOW</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px] ">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex  items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Holiday dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2   ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Sequin dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Floral dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Linen dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full  w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">formal dresses</span>
                                </div>
                            </div>
                        </Link>
                        



                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4   ">
                    <div className="w-full  flex  bg-white  h-[50px]">
                        <h1 className="text-lg font-bold pl-9">SHOP BY COLOUR</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">White dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Black dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Green dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Red dresses</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Yellow dresses</span>
                                </div>
                            </div>
                        </Link>
                        


                    </div>
                </div>
                <div className="w-[25%] h-full bg-white border-l-4 ">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">NEW EDITS</h1>
                    </div>

                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://img.freepik.com/free-photo/medium-shot-woman-sitting-chair_23-2149392849.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex  items-end justify-center w-full h-full  ">
                                <span className=" text-xl font-bold text-white mb-8">ARRANGE</span>
                                

                            </div>
                        </div>
                    </Link>

                </div>

            </div>

        </div>)
}