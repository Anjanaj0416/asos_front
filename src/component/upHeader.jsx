import { Link } from "react-router-dom";

export default function UpHeader() {
    return (
        <div className="w-full h-[30px] bg-white  ">
            <div className=" h-full flex flex-row items-center justify-end mr-24">
                <button className=" border-r-2 border-l-2  px-3 text-slate-500 hover:text-blue-600" >
                    <Link to="/about">Help & FAQs
                    </Link>
                </button>
                <button className=" border-r-2 px-3 text-slate-500">
                    <img 
                    className="w-6 h-6 rounded-full border-2  hover:border-blue-600  " 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Flag_of_Sri_Lanka.svg/1200px-Flag_of_Sri_Lanka.svg.png">
                    </img>

                </button>

            </div>


        </div>
    )
}