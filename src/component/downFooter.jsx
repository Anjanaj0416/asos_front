import { Link } from "react-router-dom";

export default function DownFooter() {
    return (
        <div className="w-full h-[40px] bg-white flex border-t-2 ">
            <div className="flex items-center justify-between w-[90%] mx-auto">
                <div>
                    <span className="text-xs ">© 2025 ASOS</span>
                </div>
                <div className="flex items-center space-x-4">
                    <Link className="text-xs hover:text-blue-600">Policy & Cookies</Link>
                    <span className="text-xs">|</span>
                    <Link className="text-xs hover:text-blue-600">Ts&Cs</Link>
                    <span className="text-xs">|</span>
                    <Link className="text-xs hover:text-blue-600 ">Accessibility</Link>
                </div>
                

            </div>
        </div>
    )}     