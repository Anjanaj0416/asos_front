import { TbDiscount, TbHanger } from "react-icons/tb";
import SecondHeader from "../component/secondHeader";
import { PiArrowCircleDownRight } from "react-icons/pi";
import { CgArrowLeftO } from "react-icons/cg";
import { IoShirtOutline } from "react-icons/io5";

export default function WebAppPage() {
    return (
        <>

            <SecondHeader />
            <div className="w-full h-full flex bg-white flex-col ">
                <div className="w-full h-auto  flex flex-col">
                    <div className="w-full h-[400px] bg-gray-300 flex  justify-end ">
                        <div className="w-[500px] h-[300px] bg-gray-300 mr-[200px] mt-[50px] flex flex-col  ">
                            <div className="w-full h-[130px] flex flex-col gap-3">
                                <span className="text-5xl font-bold">Get more with the </span>
                                <span className="text-5xl font-bold ">ASOS app</span>
                            </div>
                            <div className="w-full h-[170px] flex flex-row">
                                <img className="w-[50%] h-full items-center justify-center" src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"></img>
                                <div className="w-[50%] h-full flex flex-col gap-3">
                                    <img className="w-full h-full items-center justify-center px-5 py-5" src="https://www.vhv.rs/dpng/d/123-1234510_available-app-store-icon-png-app-store-and.png"></img>


                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[70px] ">
                        <img className="w-full h-full" src="https://media.istockphoto.com/id/1478215800/vector/brush-drawn-alphabet-letters-seamless-pattern.jpg?s=612x612&w=0&k=20&c=G8lDDB-3x6ly2jXReSXi7wfD0JsK7lx98E1SaMobw-w="></img>
                    </div>
                    <div className="w-full h-[50px] ">
                    </div>
                    <div className="w-full h-[200px] bg-green-400 items-center justify-center flex flex-col ">
                        < TbDiscount size={70} />
                        <span className="text-2xl font-medium">Discount & Offers</span>
                        <span className="text-sm">Sweet deals exclusive for app users - how can you say no!</span>
                    </div>

                </div>
                <div className="w-full h-[500px]  ">
                    <div className="w-full h-[150px] flex items-center justify-center"><span className="text-4xl font-bold bg-black text-white px-4 py-1">Even more perks...</span>
                    </div>
                    <div className="w-[80%] mx-auto h-[250px] flex items-center justify-center ">
                        <div className="grid grid-cols-4 gap-4">
                            <div className="w-auto h-auto flex flex-col gap-2">
                                <div className="flex items-center justify-center">
                                    <PiArrowCircleDownRight size={50} />
                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold">Back In Stock</span>
                                    <span className="text-2xl font-bold">Notifications</span>

                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-sm">Don't miss out when your saved </span>
                                    <span className="text-sm">items are back!</span>

                                </div>
                            </div>
                            <div className="w-auto h-auto flex flex-col gap-2">
                                <div className="flex items-center justify-center">
                                    <TbHanger size={50} />
                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold">Yours</span>
                                    <span className="text-2xl font-bold">Edit</span>

                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-sm">Selections based on you & your </span>
                                    <span className="text-sm">style!</span>

                                </div>
                            </div>
                            <div className="w-auto h-auto flex flex-col gap-2">
                                <div className="flex items-center justify-center">
                                    <IoShirtOutline size={50} />
                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold">Style</span>
                                    <span className="text-2xl font-bold">Match</span>

                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-sm">Outfit inspo from your pics &</span>
                                    <span className="text-sm">screenshots.</span>
                                </div>
                            </div>
                            <div className="w-auto h-auto flex flex-col gap-2">
                                <div className="flex items-center justify-center">
                                    <CgArrowLeftO size={50} />
                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-2xl font-bold">Order & Returns</span>
                                    <span className="text-2xl font-bold">Notifications</span>

                                </div>
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-sm">Stay in the know of your order</span>
                                    <span className="text-sm">status.</span>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="w-full h-[100px] ">

                    </div>

                </div>
            </div>
        </>

    )
}