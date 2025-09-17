import { Link } from "react-router-dom";

export default function Tailoring() {
    return (
        <div className="w-[1270px] h-[450px] bg-white flex items-center justify-center absolute top-[25px] left-[-830px]">
            <div className="w-[95%] h-[90%] flex flex-row  bg-green-200 ">
                <div className="w-[25%] h-full bg-white ">

                    <div className="w-full  flex h-[10%] ">
                        <h1 className="text-lg font-bold pl-6">SHOP BY JEWELLERY</h1>
                    </div>
                    <div className=" w-full h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-sm group-hover:text-blue-600">view all</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-sm group-hover:text-blue-600">New In</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-sm group-hover:text-blue-600">Smart Shirts</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-sm group-hover:text-blue-600">Blarers & Suit Jackets</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-sm group-hover:text-blue-600">Suit Trousers</p>
                                </div>
                            </div>
                        </Link>


                    </div>


                </div>


                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-6">SHOP BY STYLE</p>
                    </div>
                    <div className="w-full flex flex-col  h-[90%] bg-white">
                        <div className="w-full flex flex-row  gap-4 h-[50%] ">
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Three Piece Suits</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Slim fit Suits</span>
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
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Double Breasted Suits</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Skinny fit Suits</span>
                                    </div>
                                </div>
                            </Link>

                        </div>



                    </div>

                </div>

                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-6">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col  h-[90%] bg-white">
                        <div className="w-full flex flex-row gap-4 h-[50%] ">
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">View All</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Tuxedo & Black Tie</span>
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
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Workwear</span>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/summeressentials" >
                                <div className="flex flex-col group w-full h-full ">
                                    <div className="h-[70%] w-full items-center justify-center flex">
                                        <img className="w-28 h-28 rounded-full ml-3 border-2 border-solid border-gray-300 py-1 px-1 group-hover:border-blue-600" src="https://cdn.pixabay.com/photo/2017/12/22/14/42/girl-3033718_960_720.jpg" />
                                    </div>
                                    <div className="flex items-center justify-center  h-[30%] w-full">
                                        <span className="text-black text-sm ml-2  group-hover:text-blue-600">Summer Wedding </span>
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
                                <h1 className=" text-lg font-bold text-black mb-9 ">DISCOVER OUR SUITS</h1>

                            </div>
                        </div>
                    </Link>

                </div>
            </div>

        </div>
    )
}