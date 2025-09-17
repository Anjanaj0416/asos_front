import { Link } from "react-router-dom";

export default function Shoes() {
    return (
        <div className="w-[1270px] h-[530px] flex bg-white absolute items-center justify-center top-[25px] left-[-350px]">
            <div className="w-full h-[90%] flex flex-row ">
                <div className="w-[25%] h-full bg-white">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-9">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6 font-bold hover:text-blue-600">Top Rated Shoes</Link>
                        <Link to="/clothing" className="text-black text-lg pl-6 font-bold hover:text-blue-600">Selling Fast</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Trainers</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Sandals</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Boots</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Sliders & Flip flops</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Loafers</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">Running Trainers </Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Slippers</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Socks</Link>
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div>
                        <div className="w-full flex h-[50px]  ">
                            <p className="text-lg font-bold pl-9">SHOP BY BRAND</p>
                        </div>
                        <div className="w-full flex flex-col gap-2 h-[90%]">
                            <Link to="/all">
                                <div className="flex  flex-row h-[60px] w-full group">
                                    <div className="flex h-full w-[30%] items-center justify-center">
                                        <img className=" w-16 h-16 py-1 px-1 border-solid border-2 rounded-full group-hover:border-blue-600 " src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg">
                                        </img>
                                    </div>
                                    <div className="flex h-full w-[60%] items-center border-b-2 ">
                                        <p className="text-m group-hover:text-blue-600">
                                            ASOS DESIGN
                                        </p>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/all">
                                <div className="flex  flex-row h-[60px] w-full group">
                                    <div className="flex h-full w-[30%] items-center justify-center">
                                        <img className=" w-16 h-16 py-1 px-1 border-solid border-2 rounded-full group-hover:border-blue-600 " src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg">
                                        </img>
                                    </div>
                                    <div className="flex h-full w-[60%] items-center border-b-2 ">
                                        <p className="text-m group-hover:text-blue-600">
                                            On
                                        </p>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/all">
                                <div className="flex  flex-row h-[60px] w-full group">
                                    <div className="flex h-full w-[30%] items-center justify-center">
                                        <img className=" w-16 h-16 py-1 px-1 border-solid border-2 rounded-full group-hover:border-blue-600 " src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg">
                                        </img>
                                    </div>
                                    <div className="flex h-full w-[60%] items-center border-b-2 ">
                                        <p className="text-m group-hover:text-blue-600">
                                            adidas
                                        </p>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/all">
                                <div className="flex  flex-row h-[60px] w-full group">
                                    <div className="flex h-full w-[30%] items-center justify-center">
                                        <img className=" w-16 h-16 py-1 px-1 border-solid border-2 rounded-full group-hover:border-blue-600 " src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg">
                                        </img>
                                    </div>
                                    <div className="flex h-full w-[60%] items-center border-b-2 ">
                                        <p className="text-m group-hover:text-blue-600">
                                            Asics
                                        </p>
                                    </div>
                                </div>
                            </Link>
                            <Link to="/all">
                                <div className="flex  flex-row h-[60px] w-full group">
                                    <div className="flex h-full w-[30%] items-center justify-center">
                                        <img className=" w-16 h-16 py-1 px-1 border-solid border-2 rounded-full group-hover:border-blue-600 " src="https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?cs=srgb&dl=pexels-pixabay-267301.jpg&fm=jpg">
                                        </img>
                                    </div>
                                    <div className="flex h-full w-[60%] items-center border-b-2 ">
                                        <p className="text-m group-hover:text-blue-600">
                                            Dr Martens
                                        </p>
                                    </div>
                                </div>
                            </Link>


                        </div>
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-9">SHOP BY TRAINER STYLE</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6  hover:text-blue-600">adidas OriginalsCampus</Link>
                        <Link to="/clothing" className="text-black text-lg pl-6  hover:text-blue-600">adidas Originals Gazelle</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">New Balance 530</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">New Balance 530</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">New Balance 530</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">ON Cloudnova</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">ON Cloudmonster</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Reebok Club Classic</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Vans Old Skool</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">adidas Originals Stan Smith </Link>
                        
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black flex ">
                    <div className="w-full flex flex-col h-full items-center justify-center   gap-3">
                        <Link to = "/all" className="w-full h-36 relative flex group">
                        <div className="w-full flex px-2 h-full    ">
                            <img className="h-full w-full py-1 px-1 border-solid border-2 group-hover:border-blue-600 " src="https://media.istockphoto.com/id/1345226228/photo/male-legs-in-jeans-and-white-sneakers-on-background-of-concrete-stairs.jpg?s=612x612&w=0&k=20&c=djLir9WGhLE-2sxLV2kQl8J_6KctvIxs00x4BBz4Po4="></img>

                        </div>
                        <div className=" absolute inset-0 flex w-full h-full items-center">
                            <p className="text-black text-lg pl-6 font-bold">BLACK TRANINERS </p>

                        </div>
                        </Link>
                        <Link to = "/all" className="w-full h-36 relative flex group">
                        <div className="w-full flex px-2 h-full    ">
                            <img className="h-full w-full py-1 px-1 border-solid border-2 group-hover:border-blue-600 " src="https://media.istockphoto.com/id/1345226228/photo/male-legs-in-jeans-and-white-sneakers-on-background-of-concrete-stairs.jpg?s=612x612&w=0&k=20&c=djLir9WGhLE-2sxLV2kQl8J_6KctvIxs00x4BBz4Po4="></img>

                        </div>
                        <div className=" absolute inset-0 flex w-full h-full items-center">
                            <p className="text-black text-lg pl-6 font-bold">CHELSEA BOOTS </p>

                        </div>
                        </Link>
                        <Link to = "/all" className="w-full h-36 relative flex group">
                        <div className="w-full flex px-2 h-full    ">
                            <img className="h-full w-full py-1 px-1 border-solid border-2 group-hover:border-blue-600 " src="https://media.istockphoto.com/id/1345226228/photo/male-legs-in-jeans-and-white-sneakers-on-background-of-concrete-stairs.jpg?s=612x612&w=0&k=20&c=djLir9WGhLE-2sxLV2kQl8J_6KctvIxs00x4BBz4Po4="></img>

                        </div>
                        <div className=" absolute inset-0 flex w-full h-full items-center">
                            <p className="text-black text-lg pl-6 font-bold">RETRO TRAINERS </p>

                        </div>
                        </Link>
                        
                        

                    </div>

                </div>
            </div>

        </div>
    )
}