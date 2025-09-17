import { Link } from "react-router-dom";

export default function Trending() {
    return (
        <div className="w-[1270px] h-[450px] bg-white flex items-center justify-center absolute top-[25px] left-[-280px]">
            <div className="w-[95%] h-[90%] flex flex-row   ">
                <div className="w-[25%] h-full  bg-white">
                    <div className="w-full  flex h-[15%] ">
                        <h1 className="text-lg font-bold ">TOP-SEARCHED FAVES</h1>
                    </div>
                    <div className=" w-full h-[90%] flex flex-col gap-2 bg-white">
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Gorpcore</p>
                                </div>
                            </div>
                        </Link>

                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Terrace casuals</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Tailoring</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Best of brands</p>
                                </div>
                            </div>
                        </Link>
                        <Link to="/all">
                            <div className="w-full h-[60px] group flex flex-row">
                                <div className="w-[30%] h-full flex items-center justify-center">
                                    <img className="w-16 h-16 rounded-full py-1 px-1 border-solid border-2 group-hover:border-blue-600" src="https://pvh-brands.imgix.net/catalog/product/media/0403224-IG0IG023911A4-MO-TP-F1.jpg?w=&h=&crop=top&fit=crop&auto=compress&auto=format"></img>
                                </div>
                                <div className="w-[60%] h-full flex  border-b-2   items-center">
                                    <p className="text-m group-hover:text-blue-600">Denim</p>
                                </div>
                            </div>
                        </Link>
                        
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  ">
                    <Link to="/all">
                    <div className="w-full h-full relative group px-3">
                        <div className="w-full h-full flex items-center justify-center ">
                            <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600"  src="https://cdn.pixabay.com/photo/2024/11/08/05/28/man-9182458_640.jpg">
                        </img>
                        </div>
                        <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                            <h1 className=" text-2xl font-bold text-white mb-9 "> NEW SEASON</h1>

                        </div>
                    </div>
                    </Link>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2  ">
                    <Link to="/all">
                    <div className="w-full px-3 h-full relative group ">
                        <div className="w-full h-full flex items-center justify-center ">
                            <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600"  src="https://huntertalent.com.au/wp-content/uploads/2024/04/male-fashion-model-698x1024.jpg">
                        </img>
                        </div>
                        <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                            <h1 className=" text-2xl font-bold text-white mb-9 ">SUMMER STYLING</h1>

                        </div>
                    </div>
                    </Link>
                    

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 ">
                    <Link to="/all">
                    <div className="w-full px-3 h-full relative group ">
                        <div className="w-full h-full flex items-center justify-center ">
                            <img className="w-full h-full py-1 px-1 border-solid border-2 group-hover:border-blue-600"  src="https://previews.123rf.com/images/feedough/feedough1209/feedough120900241/15154782-young-male-model-wearing-a-casual-jeans-shirt-posing-in-the-studio.jpg">
                        </img>
                        </div>
                        <div className=" absolute inset-0 flex items-end justify-center w-full h-full  ">
                            <h1 className=" text-2xl font-bold text-white mb-9 ">UTILITY EDIT</h1>

                        </div>
                    </div>
                    </Link>

                </div>

            </div>

        </div>
    );
}