import { ChevronLeft, ChevronRight } from "lucide-react";
import SecondHeader from "../component/secondHeader";
import ThirdHeader from "../component/thirdHeader";
import WomenHeader from "../component/womenHeader";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../component/footer";

export default function Women() {
    const navigate = useNavigate();

    const [currentSlide, setCurrentSlide] = useState(0);

    const products = [
        {
            id: 1,
            name: "ASOS DESIGN high waisted wide leg trousers in black",
            price: "$65.00",
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center"
        },

        {
            id: 3,
            name: "Ray-Ban aviator sunglasses in gold with brown lens",
            price: "$165.00",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 4,
            name: "Nike Air Force 1 '07 trainers in white and pink",
            price: "$115.00",
            image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 5,
            name: "H&M oversized knit sweater in cream",
            price: "$45.00",
            image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 6,
            name: "Mango cropped blazer in dusty pink",
            price: "$125.00",
            image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 7,
            name: "Levi's 501 original fit jeans in vintage blue wash",
            price: "$98.00",
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 8,
            name: "COS ribbed turtleneck top in black",
            price: "$75.00",
            image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 9,
            name: "Adidas Stan Smith trainers in white and green",
            price: "$95.00",
            image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 10,
            name: "Vans Old Skool sneakers in classic black and white",
            price: "$70.00",
            image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 11,
            name: "New Balance 327 trainers in beige and brown",
            price: "$85.00",
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 12,
            name: "Golden Goose Superstar sneakers in white leather with silver star",
            price: "$495.00",
            image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 13,
            name: "Reformation wrap dress in floral print",
            price: "$148.00",
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop&crop=center"
        },

        {
            id: 15,
            name: "& Other Stories chunky gold chain necklace",
            price: "$39.00",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 16,
            name: "Jacquemus Le Bambino mini bag in lavender",
            price: "$540.00",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop&crop=center"
        },
        {
            id: 17,
            name: "Everlane straight leg ankle jeans in vintage indigo",
            price: "$78.00",
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop&crop=center"
        },

        {
            id: 20,
            name: "Mansur Gavriel bucket bag in blush pink",
            price: "$395.00",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=400&fit=crop&crop=center"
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

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    return (

        <>
            <div>
                <WomenHeader />

            </div>
            <div>
                <SecondHeader />
            </div>
            <div>
                <ThirdHeader />
            </div>
            <div className="w-full flex flex-col h-full bg-white">
                <div className="w-full h-[600px] bg-gradient-to-b from-[#f0ede8]  to-[#d8c7b3] mt-[40px] flex">
                    {/*<div className="grid grid-cols-3 w-full h-[700px] ">
                        <img className="w-full h-[700px]" src="https://cdn-img.prettylittlething.com/a/b/a/7/aba79499d7c6c48d7cce521b0fc72542c373352a_CNN3665_1_stone_textured_woven_halter_neck_jumpsuit.jpg?imwidth=600" />
                    </div>*/}
                    <div className="w-full h-full flex items-center justify-end absolute">
                        <span className="text-5xl font-bold mr-60 mb-12">Work the room</span>
                    </div>

                </div>
                <div className="w-full h-[130px] flex items-center justify-center ">
                    <span className="text-4xl font-bold">New in</span>

                </div>

                <div className="grid grid-cols-6 gap-2 w-full h-[300px] ">
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://cdn.shopify.com/s/files/1/0070/8853/7651/files/06005-2237_1_PINK_ChicStapleRibbedKnitSkaterDress.webp?v=1737092845&width=450&height=675" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-xl font-bold text-white mb-4">The latest drops</span>
                        </div>

                    </button>
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://www.reiss.com/cms/resource/blob/1090754/159ca3108e42c9b682f24c92591e9a7a/reiss-ww-lp-2506-blazers-data.jpg" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-2xl font-bold text-white mb-4 ">TOPSHOP</span>
                        </div>

                    </button>
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://cdn.shopify.com/s/files/1/0070/8853/7651/files/06005-2237_1_PINK_ChicStapleRibbedKnitSkaterDress.webp?v=1737092845&width=450&height=675" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-xl font-bold text-white mb-4 ">ARRANGE</span>
                        </div>

                    </button>
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://www.reiss.com/cms/resource/blob/1090754/159ca3108e42c9b682f24c92591e9a7a/reiss-ww-lp-2506-blazers-data.jpg" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-xl font-bold text-white mb-4  ">ASOS LUXE</span>
                        </div>

                    </button>
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://cdn.shopify.com/s/files/1/0070/8853/7651/files/06005-2237_1_PINK_ChicStapleRibbedKnitSkaterDress.webp?v=1737092845&width=450&height=675" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-xl font-bold text-white mb-4  ">Face + Body: premium brands</span>
                        </div>

                    </button>
                    <button className="w-full h-full relative flex cursor-pointer">
                        <div className="w-full h-full flex ">
                            <img className="w-full h-full " src="https://www.reiss.com/cms/resource/blob/1090754/159ca3108e42c9b682f24c92591e9a7a/reiss-ww-lp-2506-blazers-data.jpg" />
                        </div>
                        <div className="absolute flex items-end justify-center h-full w-full ">
                            <span className="text-xl font-bold text-white mb-4 ">Trending bags</span>
                        </div>

                    </button>


                </div>
                <div className="w-full h-[130px] flex items-center justify-center ">
                    <span className="text-4xl font-bold ">New In: selling fast</span>
                </div>
                <div className=" w-full flex h-[600px] flex-row items-center justify-center">
                    <div>
                        <button className="text-2xl cursor-pointer text-black">
                            <ChevronLeft size={40} onClick={prevSlide} />
                        </button>

                    </div>
                    <div className="w-[95%] h-full flex mx-auto">
                            <div className="grid grid-cols-4 w-full h-full">
                            {getCurrentProducts().map((product) => (
                                <div 
                                key={product.id} 
                                className="w-full h-full group cursor-pointer"
                                onClick={() => handleProductClick(product.id)}
                                >
                                    <div className="overflow-hidden ">
                                        <img src={product.image} alt={product.name} className="w-full h-full " />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-xl text-black ">{product.name}</h2>
                                        <p className="text-l text-black ">{product.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <button className="text-2xl cursor-pointer text-black">
                            <ChevronRight size={40} onClick={nextSlide} />
                        </button>

                    </div>

                </div>
                <div className="w-full h-[50px] flex items-center justify-center  ">
                    <div className="space-x-3 flex">
                        {Array.from({ length: totalSlides }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`rounded-full ${index === currentSlide ? 'bg-black w-3 h-3' : 'bg-gray-300 w-2 h-2'}`}>

                            </button>
                        ))}

                    </div>

                </div>
                <div className="w-full h-[50px] flex items-center justify-center  ">
                    <button className="px-8 py-2 bg-black text-white text-lg">
                        SHOP NOW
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

                <div className="mt-10">
                    
                </div>




            </div>
        </>

    );
}