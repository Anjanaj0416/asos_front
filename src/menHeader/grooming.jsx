import { Link } from "react-router-dom";

export default function Grooming(){
    return(
        <div className="w-[1270px] h-[550px] flex bg-white absolute items-center justify-center top-[25px] left-[-740px]">
            <div className="w-[95%] h-[90%] flex flex-row ">
                <div className="w-[25%] h-full bg-white">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-7">SHOP BY PRODUCT</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6 font-bold hover:text-blue-600">Top Rated Face + Body</Link>
                        <Link to="/clothing" className="text-red-600 text-m pl-6 font-bold hover:text-blue-600">Up to 50% off face + body brands</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">View all</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">New in</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Body care</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Hair care</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Makeup</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Saving & Grooming</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">Skin Care</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">Suncare & tannoing</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Tools & accessories</Link>
                        
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black">
                    <div className="w-full flex h-[10%] ">
                        <p className="text-lg font-bold pl-7">SHOP BY BRAND</p>
                    </div>
                    <div className="w-full flex flex-col gap-2 h-[90%]">
                        <Link to="/all" className="text-black text-lg pl-6  hover:text-blue-600">Barber Pro</Link>
                        <Link to="/clothing" className="text-black text-m pl-6  hover:text-blue-600">Bulldog</Link>
                        <Link to="/shoes" className="text-black text-lg pl-6 hover:text-blue-600">Cetaphill</Link>
                        <Link to="/accessories" className="text-black text-lg pl-6 hover:text-blue-600">Hanz de Fuko</Link>
                        <Link to="/newIn" className="text-black text-lg pl-6 hover:text-blue-600">Malin + Goetz</Link>
                        <Link to="/sale" className="text-black text-lg pl-6 hover:text-blue-600">Murdock London</Link>
                        <Link to="/trending" className="text-black text-lg pl-6 hover:text-blue-600">Olaplex</Link>
                        <Link to="/men" className="text-black text-lg pl-6 hover:text-blue-600">Revolution Skincare</Link>
                        <Link to="/women" className="text-black text-lg pl-6 hover:text-blue-600">The Inkey List</Link>
                        <Link to="/kids" className="text-black text-lg pl-6 hover:text-blue-600">The Ordinary</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Uppercut Deluxe</Link>
                        <Link to="/beauty" className="text-black text-lg pl-6 hover:text-blue-600">Wahl</Link>
                        <Link to="/beauty" className="text-black font-bold text-lg pl-6 hover:text-blue-600">A - Z of brands</Link>
                        
                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black flex ">
                    <div className="w-full flex flex-col h-full items-start justify-start  gap-3">
                        <Link to = "/all" className="w-full h-36 relative flex group">
                        <div className="w-full flex px-2 h-full    ">
                            <img className="h-full w-full py-1 px-1 border-solid border-2 group-hover:border-blue-600 " src="https://media.istockphoto.com/id/1345226228/photo/male-legs-in-jeans-and-white-sneakers-on-background-of-concrete-stairs.jpg?s=612x612&w=0&k=20&c=djLir9WGhLE-2sxLV2kQl8J_6KctvIxs00x4BBz4Po4="></img>

                        </div>
                        <div className=" absolute inset-0 flex w-full h-full items-center">
                            <p className="text-black text-lg pl-6 font-bold">BLACK TRANINERS </p>

                        </div>
                        </Link>
                        
                        

                    </div>

                </div>
                <div className="w-[25%] h-full bg-white border-l-2 border-black flex ">
                    <div className="w-full flex flex-col h-full items-start justify-start   gap-3">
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
                        
                        
                        

                    </div>

                </div>
                

            </div>

        </div>
    )
}