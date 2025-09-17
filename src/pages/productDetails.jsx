import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Heart, Minus, Plus, Share2 } from 'lucide-react';
import { useState } from 'react';
import SecondHeader from '../component/secondHeader';
import WomenHeader from '../component/womenHeader';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';
import { FaPlus } from 'react-icons/fa';

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [selectedColor, setSelectedColor] = useState('');
    const [expandedSections, setExpandedSections] = useState({
        productDetails: false,
        brand: false,
        lookAfterMe: false,
        aboutMe: false
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const ExpandableSection = ({ title, isExpanded, onToggle, children }) => (
        <div className="w-full border-t-2">
            <button
                onClick={onToggle}
                className="w-full h-12 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
            >
                <span className="text-black font-medium">{title}</span>
                {isExpanded ?
                    <Minus size={20} className="mr-4" /> :
                    <Plus size={20} className="mr-4" />
                }
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className="p-4 bg-gray-50 ">
                    {children}
                </div>
            </div>
        </div>
    );


    // This should ideally come from a context or API
    // For now, we'll use the same product data
    const products = [
        {
            id: 1,
            name: "ASOS DESIGN high waisted wide leg trousers in black",
            price: "$65.00",
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
            images: [
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop&crop=center",

            ],
            description: "High-waisted wide leg trousers in classic black. Perfect for both office wear and casual occasions. Made from comfortable stretch fabric for all-day comfort.",
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            colors: [
                { name: 'Black', value: '#000000' },
                { name: 'Navy', value: '#1a237e' }
            ],

            category: 'Trousers',
            gender: 'women',
            brand: {
                name: 'ASOS DESIGN',
                description: 'ASOS DESIGN is our collection of all the fashion you need - from perfect-fit jeans to statement dresses, and everything in between. Created by us, styled by you.'
            },
            details: {
                fit: 'High waisted, wide leg fit',
                material: '65% Polyester, 33% Viscose, 2% Elastane',
                features: ['High waisted design', 'Wide leg silhouette', 'Zip fly with button fastening', 'Belt loops', 'Front and back pockets'],
                modelInfo: 'Model wears: UK 8/ EU 36/ US 4 and is 175cm/5\'9" tall'
            },
            care: {
                instructions: ['Machine wash according to instructions on care label', 'Do not bleach', 'Iron on low heat', 'Do not dry clean'],
                note: 'Wipe clean only for best results'
            }

        },
        {
            id: 3,
            name: "Ray-Ban aviator sunglasses in gold with brown lens",
            price: "$165.00",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
            images: [
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",

            ],
            description: "Classic aviator sunglasses featuring gold frames and brown lenses. UV protection and timeless style combined.",
            sizes: ['One Size'],
            colors: [
                { name: 'Black', value: '#000000' },
                { name: 'Navy', value: '#1a237e' }
            ],

            category: 'Accessories',
            gender: 'women',
            brand: {
                name: 'Ray-Ban',
                description: 'Ray-Ban is a brand of luxury sunglasses and eyeglasses created in 1936 by Bausch & Lomb. Known for their iconic designs and superior quality.'
            },
            details: {
                lensWidth: '58mm',
                bridgeWidth: '14mm',
                templeLength: '135mm',
                features: ['100% UV protection', 'Scratch-resistant lenses', 'Adjustable nose pads', 'Classic aviator shape'],
                frameColor: 'Gold',
                lensColor: 'Brown'
            },
            care: {
                instructions: ['Clean with microfiber cloth', 'Use lens cleaning solution when needed', 'Store in protective case'],
                note: 'Handle with care to avoid scratches'
            }
        },
        {
            id: 4,
            name: "Nike Air Force 1 '07 trainers in white and pink",
            price: "$115.00",
            image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
            images: [
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",

            ],
            description: "Iconic Nike Air Force 1 sneakers in white with pink accents. Comfortable and stylish for everyday wear.",
            sizes: ['5', '6', '7', '8', '9', '10', '11'],
            category: 'Shoes',
            gender: 'women'
        },
        {
            id: 5,
            name: "H&M oversized knit sweater in cream",
            price: "$45.00",
            image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",
            images: [
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",

            ],
            description: "Cozy oversized knit sweater in cream. Perfect for layering and casual comfort.",
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            category: 'Knitwear'
        },
        {
            id: 6,
            name: "Mango cropped blazer in dusty pink",
            price: "$125.00",
            image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=300&h=400&fit=crop&crop=center",
            images: [
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=300&h=400&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop&crop=center",

            ],
            description: "Stylish cropped blazer in dusty pink. Perfect for professional and smart-casual looks.",
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            category: 'Blazers'
        },
        {
            id: 7,
            name: "Levi's 501 original fit jeans in vintage blue wash",
            price: "$98.00",
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop&crop=center",
            description: "Classic Levi's 501 jeans in vintage blue wash. Timeless style and durable construction.",
            sizes: ['24', '26', '28', '30', '32', '34'],
            category: 'Jeans'
        },
        {
            id: 8,
            name: "COS ribbed turtleneck top in black",
            price: "$75.00",
            image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=300&h=400&fit=crop&crop=center",
            description: "Minimalist ribbed turtleneck top in black. Versatile piece for layering and standalone wear.",
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            category: 'Tops'
        },
        {
            id: 9,
            name: "Adidas Stan Smith trainers in white and green",
            price: "$95.00",
            image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300&h=400&fit=crop&crop=center",
            description: "Classic Adidas Stan Smith sneakers in white with green accents. Timeless tennis shoe design.",
            sizes: ['5', '6', '7', '8', '9', '10', '11'],
            category: 'Shoes'
        },
        {
            id: 10,
            name: "Vans Old Skool sneakers in classic black and white",
            price: "$70.00",
            image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=400&fit=crop&crop=center",
            description: "Iconic Vans Old Skool sneakers in classic black and white colorway. Skateboarding heritage meets street style.",
            sizes: ['5', '6', '7', '8', '9', '10', '11'],
            category: 'Shoes'
        },
        {
            id: 11,
            name: "New Balance 327 trainers in beige and brown",
            price: "$85.00",
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=400&fit=crop&crop=center",
            description: "Retro-inspired New Balance 327 trainers in beige and brown. Comfortable and stylish for everyday wear.",
            sizes: ['5', '6', '7', '8', '9', '10', '11'],
            category: 'Shoes'
        },
        {
            id: 12,
            name: "Golden Goose Superstar sneakers in white leather with silver star",
            price: "$495.00",
            image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=300&h=400&fit=crop&crop=center",
            description: "Luxury Golden Goose Superstar sneakers with distressed white leather and iconic silver star.",
            sizes: ['5', '6', '7', '8', '9', '10', '11'],
            category: 'Shoes'
        },
        {
            id: 13,
            name: "Reformation wrap dress in floral print",
            price: "$148.00",
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop&crop=center",
            description: "Sustainable wrap dress in beautiful floral print. Flattering silhouette and eco-friendly materials.",
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            category: 'Dresses'
        },
        {
            id: 15,
            name: "& Other Stories chunky gold chain necklace",
            price: "$39.00",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=400&fit=crop&crop=center",
            description: "Statement chunky gold chain necklace. Perfect for layering or wearing alone for a bold look.",
            sizes: ['One Size'],
            category: 'Jewelry'
        },
        {
            id: 16,
            name: "Jacquemus Le Bambino mini bag in lavender",
            price: "$540.00",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop&crop=center",
            description: "Iconic Jacquemus Le Bambino mini bag in soft lavender. Luxury craftsmanship and distinctive design.",
            sizes: ['One Size'],
            category: 'Bags'
        },
        {
            id: 17,
            name: "Everlane straight leg ankle jeans in vintage indigo",
            price: "$78.00",
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop&crop=center",
            description: "Sustainable straight leg ankle jeans in vintage indigo wash. Ethical production and timeless style.",
            sizes: ['24', '26', '28', '30', '32', '34'],
            category: 'Jeans'
        },
        {
            id: 20,
            name: "Mansur Gavriel bucket bag in blush pink",
            price: "$395.00",
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=400&fit=crop&crop=center",
            description: "Elegant bucket bag in soft blush pink. Italian leather craftsmanship and minimalist design.",
            sizes: ['One Size'],
            category: 'Bags'
        }
    ];

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Product not found</h2>
                    <button
                        onClick={() => navigate('/women')}
                        className="bg-black text-white px-6 py-2 hover:bg-gray-800"
                    >
                        Back to Women's
                    </button>
                </div>
            </div>
        );
    }
    // Use images array if available, otherwise fallback to single image
    const productImages = product.images || [product.image];

    const handlePrevImage = () => {
        setSelectedImageIndex(prev => prev === 0 ? productImages.length - 1 : prev - 1);
    };

    const handleNextImage = () => {
        setSelectedImageIndex(prev => prev === productImages.length - 1 ? 0 : prev + 1);
    };


    return (
        <>

            {product.gender === 'women' && <WomenHeader />}
            <SecondHeader />

            <div className='w-full min-h-screen bg-white flex flex-col'>
                <div className='w-full h-[50px] bg-white flex items-center justify-start  '>
                    <nav className='flex flex-row items-center gap-3 ml-24'>
                        <a className='text-m' href='/'>Home</a>
                        <span className='text-m'>/</span>
                        <a className='text-m' href='/women '>Women</a>
                        <span className='text-m'>/</span>
                        <a className='text-m' href='/{{product.category}}'>{product.category}</a>
                        <span className='text-m'>/</span>
                        <a className='text-m  text-gray-500'>{product.name}</a>
                    </nav>

                </div>
                <div className='w-full h-[600px] bg-red-300 flex items-center justify-center'>
                    <div className='w-[70%] mx-auto h-[600px] bg-white flex flex-row '>
                        <div className='w-auto h-[600px] bg-white flex flex-col ml-16 '>
                            {productImages.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImageIndex(index)
                                    } className={`flex-shrink-0 w-20 h-24  border-2 ${selectedImageIndex === index ? 'border-black' : 'border-gray-200'
                                        } hover:border-gray-400 transition-colors`}

                                >
                                    <img
                                        src={img}
                                        alt={product.name}
                                        className='w-full h-full object-cover px-2 py-2'
                                    >
                                    </img>
                                </button>
                            ))}
                        </div>
                        <div className='w-[500px] h-[550px] bg-yellow-300 flex items-center justify-center'>
                            <div className='relative w-full h-full bg-white flex items-center justify-center'>
                                <img
                                    src={productImages[selectedImageIndex]}
                                    alt={product.name}
                                    className='w-full h-full object-cover'>
                                </img>
                                {productImages.length > 1 && (
                                    <>
                                        <button
                                            onClick={handlePrevImage}
                                            className='absolute  left-0 top-1/2 transform -translate-y-1/2 w-10 h-10  text-black flex items-center justify-center hover:bg-gray-800'>
                                            <ChevronLeft className='w-12 h-12' />
                                        </button>
                                        <button
                                            onClick={handleNextImage}
                                            className='absolute right-0 top-1/2 transform -translate-y-1/2 w-10 h-10  text-black flex items-center justify-center hover:bg-gray-800'>
                                            <ChevronRight className='w-12 h-12' />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className='w-[500px] h-full   flex flex-col overflow-y-auto'>
                            <div className='w-[70%] mx-auto h-auto  flex flex-col'>
                                <div className='w-full h-[50px] text-black flex items-center justify-start '>{product.name}</div>
                                <div className='w-full h-[50px] text-xl text-slate-600 flex items-center justify-start'>{product.price}</div>
                                <div className='w-full h-[50px] bg-blue-400 flex  justify-start flex-row gap-2'>
                                    <IoCheckmarkCircleOutline size={30} />
                                    <span className='text-black '>This item is excluded from discount codes.
                                    </span>
                                </div>
                                <div className='w-full h-[90px] flex flex-col mt-5'>
                                    {product.colors && product.colors.length > 0 && (
                                        <div className='w-full h-full flex flex-col gap-4 '>
                                            <div className='gap-2 flex flex-row'>
                                                <span className='text-black '>COLOUR : </span>
                                                <span className='text-gray-500 '>{selectedColor || product.colors[0].name}</span>
                                            </div>
                                            <div className='gap-3 flex flex-row '>
                                                {product.colors.map((color, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => setSelectedColor(color.name)}
                                                        className={`w-12 h-12 rounded-full ${selectedColor === color.name || (!selectedColor && index === 0)
                                                            ? 'border-black' : 'border-gray-300'
                                                            } hover:border-gray-500 transition-colors overflow-hidden`}>
                                                        <div className='w-full h-full '
                                                            style={{ backgroundColor: color.value }}>

                                                        </div>

                                                    </button>
                                                ))}

                                            </div>

                                        </div>
                                    )}

                                </div>
                                <div className='w-full h-[50px] flex flex-row mt-5 gap-5'>
                                    <button className='w-[80%] h-full bg-green-500 text-white flex items-center justify-center hover:bg-green-700'>
                                        ADD TO BAG
                                    </button>
                                    <button
                                        className=' h-12 w-12 flex items-center justify-center bg-slate-300 rounded-full'>
                                        <Heart size={30} className='  hover:fill-black' />
                                    </button>
                                </div>
                                <div className='w-full flex-1 flex flex-col mt-5 '>
                                    <ExpandableSection
                                        title="Product Details"
                                        isExpanded={expandedSections.productDetails}
                                        onToggle={() => toggleSection('productDetails')}
                                    >
                                        <div className="p-4  w-full h-auto">
                                            <p>{product.description}</p>
                                        </div>
                                    </ExpandableSection>
                                    <ExpandableSection
                                        title="Brand"
                                        isExpanded={expandedSections.brand}
                                        onToggle={() => toggleSection('brand')}>
                                        <div className='w-full h-auto '>
                                            {product.brand ? (
                                                <div>
                                                    <h4>{product.brand.name}</h4>
                                                    <p>{product.brand.description}</p>
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}

                                        </div>

                                    </ExpandableSection>
                                    <ExpandableSection
                                        title="Look After Me"
                                        isExpanded={expandedSections.lookAfterMe}
                                        onToggle={() => toggleSection('lookAfterMe')}
                                    >
                                        <div className='w-full h-auto'>
                                            {product.care ? (
                                                <div>
                                                    <ul className="list-disc list-inside">
                                                        {product.care.instructions.map((instruction, index) => (
                                                            <li key={index}>{instruction}</li>
                                                        ))}
                                                    </ul>
                                                    {product.care.note && (
                                                        <p className="italic">{product.care.note}</p>
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )
                                            }

                                        </div>
                                    </ExpandableSection>
                                    <ExpandableSection
                                    title="About Me" 
                                        isExpanded={expandedSections.aboutMe}
                                        onToggle={() => toggleSection('aboutMe')}
                                    >
                                        <div className='w-full h-auto'>
                                            <p>This {product.category.toLowerCase()} is part of our {product.gender}'s collection. 
                                            Designed with both style and comfort in mind, it's perfect for various occasions 
                                            and can be easily styled with other pieces in your wardrobe.</p>
                                        </div>

                                    </ExpandableSection>
                                </div>



                            </div>


                        </div>


                    </div>

                </div>

            </div>
        </>

    );
}