import { Link } from "react-router-dom";
import SecondHeader from "../component/secondHeader";

export default function InterHome() {
  return (
    <>

      <div>
        <SecondHeader />
      </div>
      <div className="w-full h-[600px] bg-gradient-to-br from-blue-400 to-blue-100 flex flex-col">
        <div className="w-full h-[500px] flex items-center justify-center">
          <span className="text-[200px] font-bold text-white ">This is asos</span>
        </div>
        <div className="w-full h-[100px] flex items-center justify-center gap-12">
          <button className="px-8 py-2 bg-white text-black text-lg hover:bg-black hover:text-white">SHOP WOMENS</button>
          <button className="px-8 py-2 bg-white text-black text-lg ml-4 hover:bg-black hover:text-white">SHOP MENS</button>

        </div>
      </div>
      <div className="w-full h-[40px] bg-white ">

      </div>
      <div className="w-full h-[250px] bg-white ">
        <div className="w-full h-full grid grid-cols-4 gap-5">
          <Link to="" className="w-auto h-auto bg-yellow-300">
            <div className="w-full h-full flex flex-col items-center justify-center ">
              <span className="text-3xl font-medium text-black">New here?</span>
              <span className="text-3xl font-medium text-black">Get your first-timer</span>
              <span className="text-3xl font-medium text-black">discount</span>

            </div>
          </Link>
          <Link to="/appDownload" className="w-auto h-auto bg-blue-300">
            <div className="w-full h-full flex flex-col items-center justify-center ">
              <span className="text-3xl font-medium text-black">Download our app</span>
              <span className="text-3xl font-medium text-black">for exclusive</span>
              <span className="text-3xl font-medium text-black">discount and the</span>
              <span className="text-3xl font-medium text-black">latest drops.</span>

            </div>
          </Link>
          <Link to="" className="w-auto h-auto bg-pink-300">
            <div className="w-full h-full flex flex-col items-center justify-center ">
              <span className="text-3xl font-medium text-black">Worldwide delivery</span>
            </div>
          </Link>
          <Link to="" className="w-auto h-auto bg-green-300">
            <div className="w-full h-full flex flex-col items-center justify-center ">
              <span className="text-3xl font-medium text-black">Easy returns</span>
            </div>
          </Link>
        </div>
      </div>
      <div className="w-full h-[170px] bg-white flex items-center justify-center">
        <span className="text-6xl font-bold text-gray-600">The  biggest labels</span>

      </div>
      <div className="w-full h-[500px] bg-white ">
        <div className="w-full h-full grid grid-cols-4 gap-5">
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://media.voguebusiness.com/photos/63daa21650fb254a8de71041/2:3/w_2560%2Cc_limit/adidas-launch-voguebus-photographer-month-22-story.jpg"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://canarywharf.com/wp-content/uploads/2020/04/canary-wharf-shops-services-mango-ss20-1-710x690-1.jpg"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden ">
            <img className="w-full h-full" src="https://content.asos-media.com/-/media/homepages/ww/2019/02/18/asos-design-mob-hero-neon-ww2.jpg"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://content.asos-media.com/-/media/homepages/ww/2025/august/15-eu-topshop/video-hero-stills/topshop-app.jpg"></img>
          </Link>
        </div>
      </div>
      <div className="w-full h-[300px] bg-white flex items-center justify-center ">
        <button className="px-10 py-2 bg-white text-black hover:bg-black hover:text-white text-lg border-2 border-black">
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className=" font-bold">SHOP WOMEN'S </span>
            <span className=" font-bold">BRANDS</span>

          </div>

        </button>

      </div>
      <div className="w-full h-[500px] bg-white ">
        <div className="w-full h-full grid grid-cols-4 gap-5">
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://gtluk.acc37.myauroraassets.com/t/3069857465/_images/media/promos/300924-new-in-men-adidas.jpg?cb=2025-05-07_12%3A27%3A48"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://dz3aw12iizk17.cloudfront.net/cache/catalog/New_Balance/new_balance_327_trainers_light_arctic_grey_grey_1-870x1110.jpg"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden ">
            <img className="w-full h-full" src="https://i.ytimg.com/vi/rEOrQMu07Pw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBtivUvm58PZQxCqEEuIXDMLEjqeg"></img>
          </Link>
          <Link to="/viewAll" className="w-auto h-auto overflow-hidden">
            <img className="w-full h-full" src="https://content.asos-media.com/-/media/homepages/ww/2025/august/15-eu-topshop/video-hero-stills/topman-app.jpg"></img>
          </Link>
        </div>
      </div>

      <div className="w-full h-[300px] bg-white flex items-center justify-center ">
        <button className="px-10 py-2 bg-white text-black hover:bg-black hover:text-white text-lg border-2 border-black">
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className=" font-bold">SHOP MEN'S </span>
            <span className=" font-bold">BRANDS</span>

          </div>

        </button>

      </div>



    </>
  )
}