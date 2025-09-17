import { Link } from "react-router-dom";

export default function WAccessories() {
    return (
        <div className="w-[1270px] h-[540px] bg-white flex items-center justify-center absolute top-[25px] left-[-670px] ">
            <div className="w-full h-[90%] flex flex-row bg-green-600">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-7">SHOP BY PRODUCTS</h1>
                    </div>
                    <div className="w-full  flex  flex-col gap-2  bg-white ">
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">View All</Link>
                        <Link to="/clothing" className="text-black text-lg   pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Shoes</Link>
                        <Link to="/accessories" className="text-black text-lg    pl-6 hover:text-blue-600">New In: Today</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">New In : Selling Fast</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Dresses</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Tops</Link>
                        <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Beits</Link>
                        <Link to="/viewAll" className="text-black text-lg   pl-6 hover:text-blue-600">Caps</Link>
                        <Link to="/clothing" className="text-black text-lg  pl-6  hover:text-blue-600">Gloves</Link>
                        <Link to="/shoes" className="text-black text-lg   pl-6 hover:text-blue-600">Lingerie & Nightwear</Link>
                        <Link to="/accessories" className="text-black text-lg   pl-6 hover:text-blue-600">Snacks & Tights</Link>


                    </div>

                </div>
                <div className="w-[25%] h-full border-l-4 bg-white">
                    <div className="w-full  flex h-[50px]  ">
                        <h1 className="text-lg font-bold pl-5">SHOP BY BAGS</h1>
                    </div>
                    <div className=" w-full  h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">view all</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">Cross Body Bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Tote Bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Travel Bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Shoulder Bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  ml-5   items-center">
                                    <p className="text-m group-hover:text-blue-600">Clutches</p>
                                </div>
                            </div>
                        </Link>

                    </div>

                </div>
                <div className="w-[25%] h-full border-l-4 bg-white">
                    <div className="w-full  flex h-[50px]  ">
                        <h1 className="text-lg font-bold pl-5">SHOP BY JEWELLERY</h1>
                    </div>
                    <div className=" w-full  h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">View all</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">Earrings</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Necklaces</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Rings</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Bracelets</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  ml-5   items-center">
                                    <p className="text-m group-hover:text-blue-600">Plated & Sterling Jewellery</p>
                                </div>
                            </div>
                        </Link>

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-4 ">
                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://previews.123rf.com/images/feedough/feedough1209/feedough120900241/15154782-young-male-model-wearing-a-casual-jeans-shirt-posing-in-the-studio.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                                <h1 className=" text-xl font-bold text-black mb-9 ">SUMMER ACCESSORIES</h1>

                            </div>
                        </div>
                    </Link>

                </div>


            </div>

        </div>)
}