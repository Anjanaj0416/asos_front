import { Link } from "react-router-dom";

export default function Accessories() {
    return (
        <div className="w-[1270px] h-[550px] bg-white flex items-center justify-center absolute top-[25px] left-[-460px] ">
            <div className="w-[95%] h-[90%] flex bg-black">
                <div className="w-[25%] h-full bg-white">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-9">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6  hover:text-blue-600">View all</Link>
                        <Link to="/clothing" className="text-black text-lg pl-6  hover:text-blue-600">New in</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">Sunglasses</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">Selling Fast</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Watches</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Belts</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Gifts</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Ties</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Socks</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">Beanies </Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Caps & Hats</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Gloves</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Scarves</Link>

                    </div>


                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black">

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
                                    <p className="text-m group-hover:text-blue-600">view all</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Necklaces</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Rings</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Bracelets</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Earrings</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Stainless Steel</p>
                                </div>
                            </div>
                        </Link>

                    </div>



                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black">

                    <div className="w-full  flex h-[10%] ">
                        <h1 className="text-lg font-bold pl-6">SHOP BY BAGS</h1>
                    </div>
                    <div className=" w-full h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">view all</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Wallets</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Backpacks</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Duffle bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Bum bags</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Shopper bags</p>
                                </div>
                            </div>
                        </Link>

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
                                <h1 className=" text-lg font-bold text-black mb-9 ">SUMMER ACCESSORIES</h1>

                            </div>
                        </div>
                    </Link>

                </div>

            </div>
        </div>
    )
}