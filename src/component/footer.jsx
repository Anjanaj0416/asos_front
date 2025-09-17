import { Button } from "@headlessui/react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <div className="w-full h-[360px]  flex flex-col">
            <div className="w-full h-[70px]  flex items-center justify-center space-x-10 border-t-2 border-slate-300">
                <Link ><img src="https://img.freepik.com/premium-vector/vector-facebook-social-media-icon-illustration_534308-21672.jpg?semt=ais_hybrid&w=740&q=80" className="w-9 h-9 rounded-full border-2 hover:border-blue-600">
                </img>
                </Link>
                <Link ><img src="https://cdn.pixabay.com/photo/2021/06/15/12/14/instagram-6338393_1280.png" className="w-9 h-9 rounded-full border-2 hover:border-blue-600">
                </img>
                </Link>
                <Link ><img src="https://img.utdstc.com/icon/f34/805/f34805cdd3d43b7ab36b39621fc47de11263f0f53c3460f9186ba293f2696cef:200" className="w-9 h-9 rounded-full border-2 hover:border-blue-600">
                </img>
                </Link>

                <span className="text-slate-500 "> | </span>

                <img src="https://seeklogo.com/images/V/Visa-logo-4E32B49D4A-seeklogo.com.png" className="w-8 h-8 "></img>
                <img src="https://www.monotype.com/sites/default/files/styles/width_810/public/2019-10/mt_images-article_mastercardblack_body_1540x1032.webp?itok=LpzNyeA_" className="w-8 h-8 "></img>
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/PayPal_Logo2014.png" className="w-8 h-8 "></img>
                <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" className="w-8 h-8 "></img>
                <img src="https://images.seeklogo.com/logo-png/14/2/visa-electron-new-logo-png_seeklogo-149709.png" className="w-8 h-8 "></img>

            </div>
            <div className="w-full bg-slate-100 h-[300px]">
                <div className="w-[90%] h-full grid grid-cols-4 mx-auto mt-8 ">
                    <div className="w-full h-full flex flex-col space-y-3 ">
                        <h2 className="text-lg text-black font-bold">HELP & INFORMATION</h2>
                        <Link to="/about" className="text-black text-sm mt-2 hover:text-blue-600">Help</Link>
                        <Link to="/contact" className="text-black text-sm mt-2 hover:text-blue-600">Track order</Link>
                        <Link to="/shipping" className="text-black text-sm mt-2 hover:text-blue-600">Delivery & returns</Link>
                        <Link to="/returns" className="text-black text-sm mt-2 hover:text-blue-600">Sitemap</Link>
                    </div>
                    <div className="w-full h-full flex flex-col space-y-3 ">
                        <h2 className="text-lg text-black font-bold">ABOUT ASOS</h2>
                        <Link to="/about" className="text-black text-sm mt-2 hover:text-blue-600">About us</Link>
                        <Link to="/contact" className="text-black text-sm mt-2 hover:text-blue-600">Careers at ASOS</Link>
                        <Link to="/shipping" className="text-black text-sm mt-2 hover:text-blue-600">Corporate responsibility</Link>
                        <Link to="/returns" className="text-black text-sm mt-2 hover:text-blue-600">Investors'site</Link>
                    </div>
                    <div className="w-full h-full flex flex-col space-y-3 ">
                        <h2 className="text-lg text-black font-bold">MORE FROM ASOS</h2>
                        <Link to="/about" className="text-black text-sm mt-2 hover:text-blue-600">Moblie and ASOS apps</Link>
                        <Link to="/contact" className="text-black text-sm mt-2 hover:text-blue-600">Gift vouchers</Link>
                        <Link to="/shipping" className="text-black text-sm mt-2 hover:text-blue-600">Block Friday</Link>
                        <Link to="/returns" className="text-black text-sm mt-2 hover:text-blue-600">ASOS X Thrift+</Link>
                    </div>
                    <div className="w-full h-full flex flex-col space-y-3 ">
                        <h2 className="text-lg text-black font-bold">SHOPPING FROM:</h2>
                        <button className="group flex flex-row space-x-3">
                            <p className="group-hover:text-blue-600">You're in</p>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Flag_of_Sri_Lanka.svg/1200px-Flag_of_Sri_Lanka.svg.png" className="w-6 h-6 rounded-full border-2 group-hover:border-blue-600" ></img>
                            <span className="text-black font-bold group-hover:text-blue-600">|</span>
                            <p className="text-black font-bold group-hover:text-blue-600">CHANGE</p>
                        </button>
                        <div className="">
                            <p>Some of our international sites:</p>
                            <div className="grid grid-cols-7 gap-2 ml-6 mt-4  ">
                                <Link><img src="https://european-union.europa.eu/sites/default/files/styles/oe_theme_small_no_crop/public/2022-02/Flag_of_Spain.png?itok=_Q6YGM8-" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://cdn11.bigcommerce.com/s-w6fxwapwzi/images/stencil/1280x1280/products/2524/5333/2x3-germany-flag-image__20615.1582735698.jpg?c=1" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://upload.wikimedia.org/wikipedia/commons/8/88/Flag_of_Australia_%28converted%29.svg" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Flag_of_the_Netherlands.svg/800px-Flag_of_the_Netherlands.svg.png" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/960px-Flag_of_the_United_States.svg.png" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Flag_of_Denmark.svg/2560px-Flag_of_Denmark.svg.png" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAFVBMVEX///8AkkbOKzcAjz56uI/ehIjNHy1xf0V9AAAA/klEQVR4nO3QSQ0AIAADsHH6l4yKPUhaCc2oWTs9586aOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHixIkTJ06cOHHy4ckD5KrN4eD2boIAAAAASUVORK5CYII=" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                            </div>

                            <div className="grid grid-cols-7 gap-2 ml-6 mt-5  ">
                                <Link><img src="https://cdn.britannica.com/82/682-050-8AA3D6A6/Flag-France.jpg" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                                <Link><img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Flag_of_Sweden.svg/330px-Flag_of_Sweden.svg.png" className="w-6 h-6 rounded-full border-2 hover:border-blue-600"></img></Link>
                            </div>


                        </div>

                    </div>


                </div>

            </div>

        </div>

    )
}