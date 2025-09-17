export default function ThirdHeader() {
    return (
        <div className="flex w-full h-[390px] flex-col bg-black ">
            <div className="w-full h-[250px] flex flex-col justify-self-center items-center mt-5">
                <h1 className="text-3xl font-bold text-white ">End of summer Sale: up to 60% off</h1>
                <h1 className="text-5xl font-bold text-white mt-3">Up to 30% extra off</h1>
                <h1 className="text-5xl font-bold text-white ">1000s of styles</h1>
                <h1 className="text-3xl font-bold text-white underline mt-3">Use code : DEALS</h1>



            </div>
            <div className="w-[85%]  h-[50px] grid grid-cols-6 mx-24 gap-4  ">
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white  cursor-pointer"> view all Sale</button>
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white  cursor-pointer">Shoes + seakers</button>
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white cursor-pointer ">Tees</button>
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white  cursor-pointer">Shorts</button>
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white  cursor-pointer">Swim</button>
                <button className=" text-xl font-bold flex items-center justify-center text-black bg-white  cursor-pointer">Selling fast</button>
            </div>
            <div className="w-[85%] h-[50px] mx-24 items-center justify-center flex">
                <p className="text-white ">Valid on selected Sale items only. While stocks last. See website banner for full Ts&Cs.</p>
            </div>

        </div>
    )
}