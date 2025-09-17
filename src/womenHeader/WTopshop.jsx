import { Link } from "react-router-dom";

export default function WTopshop() {
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-1010px] ">
            <div className="w-full h-[90%] flex flex-row bg-white">

                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-6">SHOP BY PRODUCT</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-3  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Dresses</Link>
                        <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">Tops</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Jeans</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Swimwear</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Skirts</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shorts</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Trousers</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shoes</Link>
                        <Link to="/accessories" className="text-black text-lg  pl-6 hover:text-blue-600">Accessories</Link>
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4  ">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">ASOS BRANDS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px] ">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex  items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Denim</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2   ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Wedding Guest</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Last of Summer</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-5 h-full w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Essentials</span>
                                </div>
                            </div>
                        </Link>
                        
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[20%]">
                                    <img className="w-16 h-16 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-5 h-full  w-[70%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Transitional Layering</span>
                                </div>
                            </div>
                        </Link>




                    </div>
                    

                </div>
                <div className="w-[25%] h-full bg-white border-l-4 ">
                    

                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://img.freepik.com/free-photo/medium-shot-woman-sitting-chair_23-2149392849.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex  items-end justify-center w-full h-full  ">
                                <span className=" text-xl font-bold text-white mb-8">DISCOVER TOPSHOP</span>


                            </div>
                        </div>
                    </Link>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4 ">
                   

                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://img.freepik.com/free-photo/medium-shot-woman-sitting-chair_23-2149392849.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex  items-end justify-center w-full h-full  ">
                                <span className=" text-xl font-bold text-white mb-8">BESTSEELLERS</span>


                            </div>
                        </div>
                    </Link>

                </div>


            </div>

        </div>)
}