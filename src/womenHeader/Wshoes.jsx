import { Link } from "react-router-dom";

export default function WShoes() {
    return (
        <div className="w-[1270px] h-[530px] bg-white flex items-center justify-center absolute top-[25px] left-[-560px] ">
            <div className="w-[95%] h-[90%] flex flex-row bg-white">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[50px] bg-white  ">
                        <h1 className="text-lg font-bold pl-7">NEW PRODUCTS</h1>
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
                <div className="w-[25%] h-full border-l-4 bg-white">
                    <div className="w-full  flex h-[50px]  ">
                        <h1 className="text-lg font-bold pl-5">TOP-SEARCHED FAVES</h1>
                    </div>
                    <div className=" w-full  h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">Sunshine ready</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2 ml-5  items-center">
                                    <p className="text-m group-hover:text-blue-600">Buttermilk yellow</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Chocolate</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Korean skincare</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  border-b-2  ml-5 items-center">
                                    <p className="text-m group-hover:text-blue-600">Floral</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[25%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[65%] h-full flex  ml-5   items-center">
                                    <p className="text-m group-hover:text-blue-600">Polka dot</p>
                                </div>
                            </div>
                        </Link>

                    </div>

                </div>

                <div className="w-[25%] h-full border-l-4  bg-white">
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
                <div className="w-[25%] h-full bg-white border-l-4 ">
                    <Link to="/all">
                        <div className="w-full px-3 h-[400px] relative group ">
                            <div className="w-full h-full flex items-center justify-center ">
                                <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://previews.123rf.com/images/feedough/feedough1209/feedough120900241/15154782-young-male-model-wearing-a-casual-jeans-shirt-posing-in-the-studio.jpg">
                                </img>
                            </div>
                            <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                                <h1 className=" text-2xl font-bold text-white mb-9 ">GOLDEN HOUR</h1>

                            </div>
                        </div>
                    </Link>

                </div>


            </div>

        </div>)
}