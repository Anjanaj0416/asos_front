import { useState } from "react";
import MenHeader from "../component/menHeader";
import SecondHeader from "../component/secondHeader";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useRef } from "react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const categoryData = {
    'NEW_IN': {
        title: "NEW In: Men's Clothing & Accessories",
        description: "Looking for something new? Discover emerging...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts. Expect fresh drops from sportswear authorities Nike and adidas Originals. Or, if you're after a style change up, you'll find the best men's new in clothing, shoes and accessories courtesy of our very own ASOS Design. Men's denim doesn't get much better than the likes of Topman, while brands like BOSS combine sophisticated prints with casual fits for a weekend-ready look. Want more? Check out our men's back-in-stock and men's sale edits.",
        path: "",
        productCount: "100+"
    },

    'TODAY': {
        title: "Men's New In: Today - Latest Arrivals",
        description: "Closet refresh long overdue? Enter: the men's...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts. Expect fresh drops from sportswear authorities Nike and adidas Originals. Or, if you're after a style change up, you'll find the best men's new in clothing, shoes and accessories courtesy of our very own ASOS Design. Men's denim doesn't get much better than the likes of Topman, while brands like BOSS combine sophisticated prints with casual fits for a weekend-ready look. Want more? Check out our men's back-in-stock and men's sale edits.",
        path: "New in: Today",
        productCount: "100+"
    },
    'CLOTHING': {
        title: "Men's New in: Clothing",
        description: "Check out our edit of men's New In clothing f...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts.",

        path: "New In: Clothing",
        productCount: "1000+"
    },
    'SPORTSWEAR': {
        title: "Men's New In: Sportswear",
        description: "Get your pump on in the latest sportswear pie...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts.",

        path: "New In: Sportswear",
        productCount: "100+"
    },
    'SHOES': {
        title: "Men's New In: Shoes",
        description: "Step up your shoe game with the latest arrivals...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts.",

        path: "New In: Shoes",
        productCount: "200+"
    },
    'ACCESSORIES': {
        title: "Men's New In: Accessories",
        description: "Complete your look with the latest accessories...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts.",

        path: "New In: Accessories",
        productCount: "150+"
    },
    'FACE_BODY': {
        title: "Men's New In: Face + Body",
        description: "Fresh grooming essentials for the modern man...",
        fullDescription: "Looking for something new? Discover emerging trends, the latest clothing for men and the freshest 'fits with our men's new in edit. From sharp office shirts and suits to see you right through to 5pm (and beyond), to he shorts, tees and vests that'll keep you looking fresh – you can find the look here as soon as it lands. What's more, our men's new in clothing selection includes all those accessory touches that make the difference, from laidback caps and timeless shades to boardroom-ready watches and belts.",

        path: "New In: Face + Body",
        productCount: "80+"
    }
};

const dropdownData = [
    { id: 'sort', label: 'Sort', options: ['Recommended', 'What\'s new', 'Price high to low', 'Price low to high'] },
    { id: 'brand', label: 'Brand', options: ['Nike', 'Adidas', 'ASOS Design', 'Topman', 'BOSS'] },
    { id: 'size', label: 'Size', options: ['XS', 'S', 'M', 'SM', 'L', 'XL', 'XXL'] },
    { id: 'color', label: 'Color', options: ['Black', 'White', 'Blue', 'Red', 'Green'] },
    { id: 'price', label: 'Price', options: ['Under $25', '$25 - $50', '$50 - $100', 'Over $100'] },
    { id: 'discount', label: 'Discount', options: ['10% off', '20% off', '30% off', '50% off'] },
    { id: 'body fit', label: 'Body Fit', options: ['Main Collection', 'Plue Size', 'Tall'] },
    { id: 'product type', label: 'Product Type', options: ['T-shirts', 'Pants', 'Shoes', 'Accessories', 'Shirts', 'Jeans', 'Jackets', 'Caps', 'Trainers', 'Watches', 'Belts'] },
    { id: 'style', label: 'Style', options: ['Regular', 'Slim', 'Loose', 'Oversized', 'Other', 'Zip Up', 'Skinny', 'Loose Fit', 'Boggy'] },
    { id: 'new in date', label: 'New In Date', options: ['Today', 'This Week', 'This Month',] }
];




export default function ViewAll() {
    const params = useParams();

    // Function to determine active category based on URL params
    const getCategoryFromParams = () => {
        if (params.category === 'clothing') return 'CLOTHING';
        if (params.category === 'sportswear') return 'SPORTSWEAR';
        if (params.category === 'shoes') return 'SHOES';
        if (params.category === 'accessories') return 'ACCESSORIES';
        if (params.category === 'face-body') return 'FACE_BODY';
        if (params.category === 'today') return 'TODAY';
        return 'NEW_IN'; // default
    };

    const [activeCategory, setActiveCategory] = useState('NEW_IN');
    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);// State to track which dropdown is open (using dropdown ID)

    useEffect(() => {
        setActiveCategory(getCategoryFromParams());
    }, [params]);
    // Update active category when URL params change

    const currentData = categoryData[activeCategory];
    const dropdownRefs = useRef({});

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdown && dropdownRefs.current[openDropdown] &&
                !dropdownRefs.current[openDropdown].contains(event.target)) {
                setOpenDropdown(null);
            }
        };// using this function to when click the outside dropdown will close

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openDropdown]);

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
        setIsDescriptionExpanded(false);
        setOpenDropdown(null); // close the all the dropdown when category changes
    };
    const toggleDescription = () => {
        setIsDescriptionExpanded(!isDescriptionExpanded);
    }; const toggleDropdown = (dropdownId) => {
        setOpenDropdown(openDropdown === dropdownId ? null : dropdownId);
    };




    return (

        <>
            <div >
                <MenHeader />
            </div>
            <div>
                <SecondHeader />
            </div>

            <div className="w-full  flex flex-col h-full bg-white">
                <div className="w-full h-[50px] border-b-2 flex ">
                    <nav className="w-full h-full flex items-center mx-9">
                        <a className="text-m text-black hover:text-gray-600" href="/"> Home</a>
                        <span className="mx-1"> / </span>
                        <a className="text-m text-black hover:text-gray-600" href="/men"> Men</a>
                        <span className="mx-1"> / </span>
                        <a className="text-m text-black hover:text-gray-600" href="/viewall"> New In</a>
                        <span className="mx-1"> / </span>
                        <a className={`text-m text-gray-800" href="/" ${activeCategory ? 'text-gray-500' : ''}`}> {currentData.path}</a>
                    </nav>
                </div>
                <div className="w-full h-auto  border-b-2 flex flex-col">
                    <div className="w-full h-[70px] flex items-center justify-center bg-white">
                        <h1 className="text-2xl font-bold">{currentData.title}</h1>
                    </div>
                    <div className="w-full h-auto flex flrx-row items-center justify-center bg-white " >
                        <div className="w-full h-full flex flex-row items-center justify-center" onClick={toggleDescription} >
                            <p className="text-lg text-center max-w-4xl" >
                                {isDescriptionExpanded ? currentData.fullDescription : currentData.description}
                            </p>{/*isDescriptionExpanded is true, show fullDescription, else show short description*/}
                            {isDescriptionExpanded ? (
                                <BiChevronUp className="w-4 h-4 ml-1 flex-shrink-0" />
                            ) : (
                                <BiChevronDown className="w-4 h-4 ml-1 flex-shrink-0" />
                            )}
                        </div>
                    </div>
                    <div className="w-full h-[90px] flex flex-row items-center justify-center bg-white gap-3">
                        <Link to="/viewall/newIn/today"
                            onClick={() => handleCategoryClick('TODAY')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'TODAY' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: TODAY
                        </Link>
                        <Link to="/viewall/newIn/clothing"
                            onClick={() => handleCategoryClick('CLOTHING')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'CLOTHING' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: CLOTHING
                        </Link>
                        <Link to="/viewall/newIn/sportswear"
                            onClick={() => handleCategoryClick('SPORTSWEAR')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'SPORTSWEAR' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: SPORTSWEAR
                        </Link>
                        <Link to="/viewall/newIn/shoes"
                            onClick={() => handleCategoryClick('SHOES')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'SHOES' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: SHOES
                        </Link>
                        <Link to="/viewall/newIn/accessories"
                            onClick={() => handleCategoryClick('ACCESSORIES')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'ACCESSORIES' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: ACCESSORIES
                        </Link>
                        <Link to="/viewall/newIn/face-body"
                            onClick={() => handleCategoryClick('FACE_BODY')}
                            className={`px-5 py-1 bg-slate-200 text-black text-l rounded-full 
                            ${activeCategory === 'FACE_BODY' ? 'bg-slate-400 border-black border-2' : ''}`}>
                            NEW IN: FACE + BODY
                        </Link>

                    </div>

                </div>
                <div className="w-full h-[140px] bg-gray-300 flex ">
                    <div className="w-[90%] h-full grid grid-cols-6 gap-2 text mx-auto mt-2">
                        {dropdownData.map((dropdown) => (
                            <Menu
                                as="div"
                                className="inline-block  relative"
                                key={dropdown.id}
                                ref={el => dropdownRefs.current[dropdown.id] = el}
                            >
                                <MenuButton className={` w-52  h-10  flex items-center flex-row cursor-pointer border-b-2 border-t-2 bg-gray-300 justify-between  
                                    ${openDropdown === dropdown.id ?
                                        ' text-blue-600  border-blue-600  '
                                        : 'hover:text-blue-600  hover:border-blue-600'}`}
                                    onClick={() => toggleDropdown(dropdown.id)}>
                                    {dropdown.label}

                                    <div className="flex items-center" >
                                        {openDropdown === dropdown.id ? (
                                            <BiChevronUp className="w-4 h-4 ml-1 justify-end  flex-shrink-0  " />
                                        ) : (
                                            <BiChevronDown className="w-4 h-4 ml-1 justify-end flex-shrink-0 " />
                                        )}
                                    </div>
                                </MenuButton>
                                {openDropdown === dropdown.id && (
                                    <div className="   flex flex-col z-50 w-[300px] h-[210px] bg-gray-200 items-center justify-center mt-1 absolute  ">
                                        <div className="w-full h-[60px] flex items-center justify-between bg-white ">

                                            <span className="text-sm ml-1">
                                                0 selected
                                            </span>
                                            <button
                                                className="px-5 py-1 border-2 border-black text-black text-l  flex items-center justify-center mr-2 "
                                            >
                                                ALL
                                            </button>

                                        </div>
                                        <div className="flex flex-col w-[95%] h-[95%] gap-2 py-1 overflow-y-auto ">
                                            {dropdown.options.map((option, index) => (
                                                <MenuItem key={index}>
                                                    <a className="block px-4 py-3 text-sm text-black bg-white rounded-md hover:shadow-md " href="#">
                                                        {option}
                                                    </a>
                                                </MenuItem>
                                            ))}

                                        </div>


                                    </div>
                                )}

                            </Menu>))}
                    </div>
                </div>
                <div className="w-full h-[50px] flex  items-center justify-center bg-white ">
                    <span className="text-m">{currentData.productCount} styles founded</span>

                </div>
            </div>
        </>
    );
}