import { useState } from "react";
import MenHeader from "../component/menHeader";
import SecondHeader from "../component/secondHeader";
import ThirdHeader from "../component/thirdHeader";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "../component/footer";
import { Link } from "react-router-dom";

export default function Men() {

  const [currentSlide, setCurrentSlide] = useState(0);
  const products = [
    {
      id: 1,
      name: "5 DESIGN slim suit trousers in navy",
      price: "$90.00",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 2,
      name: "Jack & Jones loose fit linen mix trouser in black",
      price: "$48.00",
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 3,
      name: "ASOS DESIGN retro metal sunglasses with smoke lens in gunmetal and matte black",
      price: "$24.00",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 4,
      name: "adidas Originals Samba OG trainers in metallic silver",
      price: "$151.00",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 5,
      name: "Abercrombie & Fitch essential front pocket hoodie in green",
      price: "$119.00",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 6,
      name: "crombie & Fitch double zip front pocket hoodie in cream",
      price: "$89.00",
      image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 7,
      name: "adidas Originals Firebird track top in black",
      price: "$103.00",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 8,
      name: "JJ Rebel Ryan straight jeans in mid blue wash",
      price: "$35.00",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 9,
      name: "adidas Originals Tokyo trainers in white and black",
      price: "$135.00",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 10,
      name: "adidas Originals trainers in blue",
      price: "$79.00",
      image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 11,
      name: "adidas Running Runfalcon 5 trainers in dark grey",
      price: "$65.00",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=400&fit=crop&crop=center"
    },
    {
      id: 12,
      name: "Salomon XT-6 unisex trainers in ghost gray",
      price: "$275.00",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=400&fit=crop&crop=center"
    }
  ];

  const itemsPerSlide = 4; //means we show 4 products per slide
  const totalSlides = Math.ceil(products.length / itemsPerSlide); //calculates how many slides we need

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };
  const getCurrentProducts = () => {/// function calculates which products to show for the current slide
    const startIndex = currentSlide * itemsPerSlide; ///calculates where to start (slide 0 = products 0-3, slide 1 = products 4-7)
    return products.slice(startIndex, startIndex + itemsPerSlide); //gets exactly 4 products for the current slide
  };

  const goToSlide = (slideIndex) => {
    setCurrentSlide(slideIndex);
  };



  return (
    <>

      <div >
        <MenHeader />
      </div>
      <div>
        <SecondHeader />
      </div>
      <div>
        <ThirdHeader />
      </div>
      <div className="w-full flex flex-col h-full bg-white">
        <button /*className="w-full h-[600px] bg-gradient-to-b from-[#f0ede8]  to-[#d8c7b3] mt-[40px]"*/ className="w-full h-[760px]  flex ">
          <div className="grid grid-cols-3">
            <img src="https://i.pinimg.com/736x/95/46/0b/95460b0594eab843e497f2af2e11fab2.jpg" />
            <img src="https://i.pinimg.com/736x/95/46/0b/95460b0594eab843e497f2af2e11fab2.jpg" />
            <img src="https://i.pinimg.com/736x/95/46/0b/95460b0594eab843e497f2af2e11fab2.jpg" />
          </div>
          <div className="w-full h-full flex items-center justify-center absolute ">
            <span className="text-5xl ml-96 mt-12">Tailoring</span>
          </div>
        </button>
        <div className="w-full h-[130px] flex items-center justify-center ">
          <h1 className="text-4xl font-bold">New in</h1>
        </div>
        <div className="grid grid-cols-6 gap-2 w-full h-[300px] ">
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://cdn.media.amplience.net/i/harryrosen/HR_SS24_ARTICLE_1x2BlockTall-2953x3691%20copy%202-1_MILANFW_UNBUTTONDB?maxW=1280&locale=en-CA,*&maxW=3840&fmt=auto" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4">The latest drops</span>
            </div>

          </butoon>
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://dynamic-cdn.zenegal.store/fit-in/300x450/products/66417/mens-textured-zipper-polo-t-shirt-17526603027775.jpg" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4 ">Denim</span>
            </div>

          </butoon>
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://cdn.media.amplience.net/i/harryrosen/HR_SS24_ARTICLE_1x2BlockTall-2953x3691%20copy%202-1_MILANFW_UNBUTTONDB?maxW=1280&locale=en-CA,*&maxW=3840&fmt=auto" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4 ">Relaxed 'fits</span>
            </div>

          </butoon>
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://dynamic-cdn.zenegal.store/fit-in/300x450/products/66417/mens-textured-zipper-polo-t-shirt-17526603027775.jpg" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4  ">TOPMAN</span>
            </div>

          </butoon>
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://cdn.media.amplience.net/i/harryrosen/HR_SS24_ARTICLE_1x2BlockTall-2953x3691%20copy%202-1_MILANFW_UNBUTTONDB?maxW=1280&locale=en-CA,*&maxW=3840&fmt=auto" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4  ">Trending bags</span>
            </div>

          </butoon>
          <butoon className="w-full h-full relative flex cursor-pointer">
            <div className="w-full h-full flex ">
              <img className="w-full h-full " src="https://dynamic-cdn.zenegal.store/fit-in/300x450/products/66417/mens-textured-zipper-polo-t-shirt-17526603027775.jpg" />
            </div>
            <div className="absolute flex items-end justify-center h-full w-full ">
              <span className="text-xl font-bold text-white mb-4 ">Just-landed sneakers</span>
            </div>

          </butoon>


        </div>
        <div className="w-full h-[130px] flex items-center justify-center ">
          <h1 className="text-4xl font-bold text-black">New in: selling fast</h1>
        </div>
        <div className="w-full  h-auto  flex flex-row items-center justify-center">
          <div className="space-x-4 mt-2 ">
            <button className="  text-2xl font-bold items-center inset-0 flex justify-start " onClick={prevSlide}>
              <ChevronLeft size={40} className=" text-black " />
            </button>
          </div>
          <div className="relative w-[95%] mx-auto h-full  ">
            <div className="grid grid-cols-4 ">
              {getCurrentProducts().map((product) => (
                <div 
                key={product.id} 
                className="group cursor-pointer w-full h-full ">
                  <div className="  overflow-hidden ">
                    <img src={product.image} alt={product.name} className="w-full group-hover:scale-105 transition-transform duration-300 "></img>
                    {/*<div className="w-full h-full absolute top-0 left-0 bg-black opacity-0 group-hover:opacity-50"></div> option = 2 , absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300*/}
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-lg ">{product.name}</h2>
                    <p className="text-gray-600">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-x-4 mt-2 ">
            <button className="  text-2xl font-bold items-center inset-0 flex justify-end" onClick={nextSlide}>
              <ChevronRight className="w-12 h-12 text-black" />
            </button>
          </div>
        </div>
        <div className="w-full h-[50px] flex items-center justify-center">
          <div className="flex space-x-3">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={` rounded-full transition-all  ${currentSlide === index ? 'bg-black w-3 h-3 ' : 'bg-gray-300 hover:bg-gray-600 w-2 h-2'}`}
              />
            ))}
          </div>
        </div>
        <div className="w-full h-[50px] flex items-center justify-center ">
          <button className="px-7 py-2 bg-black text-white"> SHOP NOW
          </button>

        </div>
        <div className="w-full h-[350px] mt-9">
          <div className="w-[90%] h-full grid grid-cols-6 items-center gap-9 mx-auto bg-while">
            <Link ><img src="https://download.logo.wine/logo/Mango_(retailer)/Mango_(retailer)-Logo.wine.png" className="overflow-hidden h-auto w-auto"></img>
            </Link>
            <Link><img src="https://1000logos.net/wp-content/uploads/2016/10/Abercrombie-Fitch-Emblem.png" className="overflow-hidden h-auto w-auto"></img>
            </Link>
            <Link><img src="https://cdn.sanity.io/images/rs91tm40/production/92ca6d590a41e4e7f8ccd54b005ddc0610d20e12-1472x490.png?w=1920&q=75&fit=clip&auto=format" className="overflow-hidden h-auto w-auto"></img>
            </Link>
            <Link><img src="https://images.seeklogo.com/logo-png/44/1/elf-cosmetics-logo-png_seeklogo-447294.png" className="overflow-hidden h-auto w-auto"></img>
            </Link>
            <Link><img src="https://images.seeklogo.com/logo-png/9/2/new-balance-logo-png_seeklogo-98723.png" className="overflow-hidden h-auto w-auto"></img>
            </Link>
            <Link><img src="https://www.travelcountry.com/images_vendor/logo-on-running.png" className="overflow-hidden h-auto w-auto"></img>
            </Link>
          </div>
        </div>
        <div>
          <Footer />
        </div>
      </div >



    </>
  );
}
/// duration-300 time to do that function /// transition-transform means zoom in and zoom out