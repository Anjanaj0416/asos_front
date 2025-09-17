import { Link } from "react-router-dom";

export default function WSale() {
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-1080px] ">
            <div className="w-full h-[90%] flex flex-row bg-green-600">
                <div className="w-[50%] h-full  bg-white">
                    <div className="w-full  flex h-[10%] bg-white  ">
                        <h1 className="text-lg font-bold pl-9">SHOP BY PRODUCT</h1>
                    </div>
                    <div className="w-full h-[90%] flex  flex-row">
                        <div className="w-[50%] h-full flex  flex-col gap-2  bg-white ">
                            <Link to="/accessories" className="text-red-500 text-lg    pl-6 hover:text-blue-600">SALE New lines added</Link>
                            <Link to="/accessories" className="text-red-500 text-lg    pl-6 hover:text-blue-600">SALE Sellinng fast </Link>
                            <Link to="/viewAll" className="text-red-500 text-lg   pl-6 hover:text-blue-600">SALE Last chance to buy</Link>
                            <Link to="/clothing" className="text-black text-lg font-bold  pl-6 hover:text-blue-600">SALE View all</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">SALE T-shirt & Vests</Link>
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">SALE Shoes & Trainers</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">SALE shirts</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">SALE shorts</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Swimwear</Link>
                            <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Trousers & Chinos</Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Suits & Tailoring</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">SALE Coats Dresses</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Coats & Jackets</Link>
                        </div>
                        <div className="w-[50%] h-full flex  flex-col gap-2  bg-white ">
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">SALE Activewear </Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Bags</Link>
                            <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Hoodiesn & Sweatshirts </Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Jacketrs & Coats</Link>
                            <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">SALE Jeans </Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Jewellery & Watches</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">SALE Jumpers & Cardigans</Link>
                            <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Loungewear </Link>
                            <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Polo shirts </Link>
                            <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">SALE Sunglasses</Link>
                            <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">SALE Underwear & Socks</Link>
                            <Link to="/shoes" className="text-black text-lg font-bold  pl-6 hover:text-blue-600">A -Z of brands</Link>


                        </div>

                    </div>



                </div>

                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-6">SHOP BY PRICE</p>
                    </div>
                    <div className="w-full flex flex-col   h-[400px] bg-white">
                        <div className="w-full flex flex-row gap-8  h-[50%] ">
                            <Link to="/summeressentials">
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12 group-hover:text-blue-600">Sale under $10</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials"  >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12 group-hover:text-blue-600">Sale under $20</span>
                                    </div>
                                </div>
                            </Link>

                        </div>
                        <div className="w-full flex flex-row gap-4   h-[50%] ">
                            <Link to="/summeressentials"  >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[60%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center   h-[40%] w-full">
                                        <span className="text-black text-sm ml-2 mb-12  group-hover:text-blue-600">Sale under $30</span>
                                    </div>
                                </div>
                            </Link>


                        </div>



                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  border-black">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <p className="text-lg font-bold pl-7">SHOP BY SIZE</p>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">

                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 6</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 8</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 10</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%] ">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 12</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center border-b-2 ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 14</span>
                                </div>
                            </div>
                        </Link>
                        <Link to="/summeressentials" >
                            <div className="flex flex-row group w-full h-[60px]">
                                <div className="h-full w-[30%]">
                                    <img className="w-16 h-16 rounded-full ml-5 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                </div>
                                <div className="flex items-center  ml-3 h-full w-[60%]">
                                    <span className="text-black text-lg ml-2  group-hover:text-blue-600">Size 16+</span>
                                </div>
                            </div>
                        </Link>



                    </div>

                </div>

            </div>

        </div>)
}