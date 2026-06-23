import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
// Navigation CSS ko hata diya kyunki ab button nahi chahiye
import "swiper/css/pagination"; 
import { Link } from 'react-scroll';
import { Pagination, Autoplay } from "swiper/modules"; // Autoplay ko import kiya

// Import your asset deck smoothly
import image_1 from './image_1.jpg'; import image_2 from './image_2.jpg'; import image_3 from './image_3.jpg';
import image_4 from './image_4.jpg'; import image_5 from './image_5.jpg'; import image_6 from './image_6.jpg';
import image_7 from './image_7.jpg'; import image_8 from './image_8.jpg'; import image_9 from './image_9.jpg';
import image_10 from './image_10.jpg'; import image_11 from './image_11.jpg'; import image_12 from './image_12.jpg';
import image_13 from './image_13.jpg'; import image_14 from './image_14.jpg'; import image_15 from './image_15.jpg';
import image_16 from './image_16.jpg'; import image_17 from './image_17.jpg'; import image_18 from './image_18.jpg';
import image_19 from './image_19.jpg'; import image_20 from './image_20.jpg'; import image_21 from './image_21.jpg';
import image_22 from './image_22.jpg'; import image_23 from './image_23.jpg'; import image_24 from './image_24.jpg';
import image_25 from './image_25.jpg'; import image_26 from './image_26.jpg'; import image_27 from './image_27.jpg';
import image_28 from './image_28.jpg'; import image_29 from './image_29.jpg'; import image_30 from './image_30.jpg';
import image_31 from './image_31.jpg'; import image_32 from './image_32.jpg'; import image_33 from './image_33.jpg';

const Rooms = () => {
  const [priceRange, setPriceRange] = useState([100, 1000]);
  const [roomType, setRoomType] = useState("All");
  const [sortBy, setSortBy] = useState("Price");

  // Ultra-Luxury Imperial Dataset Array
  const roomsData = [
    { id: 1, name: "Yuvraj Sanctuary Chambers", price: 150, rating: 4.8, category: "Standard", images: [image_1, image_2, image_3] },
    { id: 2, name: "Mewar Deluxe Sanctuary", price: 280, rating: 4.9, category: "Deluxe", images: [image_4, image_5, image_6] },
    { id: 3, name: "Rajput Imperial Suite", price: 450, rating: 5.0, category: "Luxury", images: [image_7, image_8, image_9] },
    { id: 4, name: "Royal Family Pavilion", price: 220, rating: 4.8, category: "Family", images: [image_10, image_11, image_12] },
    { id: 5, name: "King Maharaja Grand Suite", price: 390, rating: 4.9, category: "Suite", images: [image_13, image_14, image_15] },
    { id: 6, name: "Palace Garden Retreat", price: 180, rating: 4.7, category: "Standard", images: [image_16, image_17, image_18] },
    { id: 7, name: "Royal Courtyard Suite", price: 310, rating: 4.9, category: "Deluxe", images: [image_19, image_20, image_21] },
    { id: 8, name: "The Regent Penthouse Tower", price: 680, rating: 5.0, category: "Luxury", images: [image_22, image_23, image_24] },
    { id: 9, name: "Lake Vista Heritage Room", price: 240, rating: 4.8, category: "Standard", images: [image_25, image_26, image_27] },
    { id: 10, name: "Superior Sovereign Suite", price: 420, rating: 4.9, category: "Suite", images: [image_28, image_29, image_30] },
    { id: 11, name: "Maharani Presidential Palace Oasis", price: 950, rating: 5.0, category: "Luxury", images: [image_31, image_32, image_33] },
  ];

  const filteredRooms = roomsData.filter((room) => {
    return (
      room.price >= priceRange[0] &&
      room.price <= priceRange[1] &&
      (roomType === "All" || room.category === roomType)
    );
  });

  const sortedRooms = filteredRooms.sort((a, b) => {
    return sortBy === "Price" ? a.price - b.price : b.rating - a.rating;
  });

  return (
    // Parent section me font-serif apply kiya gaya hai taaki pure layout me Times New Roman chale
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 font-serif" id="rooms">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Treatment */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Living Accommodations
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Imperial <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Suites & Sanctuaries</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Every palatial chamber is architected to yield an exquisite equilibrium of historical aesthetic preservation and supreme global contemporary luxury.
          </p>
        </div>

        {/* Minimalist Grid Controls Hub */}
        <div className="mb-16 border-t border-b border-amber-500/10 py-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-[11px] uppercase tracking-widest font-semibold text-slate-400 dark:text-stone-500">
          
          {/* Slider Controls */}
          <div className="flex flex-col space-y-2 px-2">
            <span className="text-amber-500/80 text-[10px]">Price Tier Range</span>
            <div className="flex items-center space-x-3">
              <input
                type="range" min="100" max="1000" step="50"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full h-[2px] bg-slate-800 dark:bg-stone-200 accent-amber-500 cursor-pointer"
              />
              <span className="text-slate-200 dark:text-stone-800">${priceRange[0]}-${priceRange[1]}</span>
            </div>
          </div>

          {/* Type Filter Select Box */}
          <div className="flex flex-col space-y-1 px-2">
            <span className="text-amber-500/80 text-[10px]">Tier Classification</span>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="bg-transparent py-1 border-b border-slate-800 dark:border-stone-200 focus:border-amber-500 focus:outline-none text-slate-200 dark:text-stone-800 cursor-pointer"
            >
              <option value="All" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">All Accommodations</option>
              <option value="Standard" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">Standard Sanctuary</option>
              <option value="Deluxe" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">Deluxe Sanctuary</option>
              <option value="Luxury" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">Imperial Luxury</option>
              <option value="Suite" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">Palace Suites</option>
            </select>
          </div>

          {/* Sorting Controller */}
          <div className="flex flex-col space-y-1 px-2">
            <span className="text-amber-500/80 text-[10px]">Sort Hierarchy</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent py-1 border-b border-slate-800 dark:border-stone-200 focus:border-amber-500 focus:outline-none text-slate-200 dark:text-stone-800 cursor-pointer"
            >
              <option value="Price" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">By Sovereign Value</option>
              <option value="Rating" className="bg-slate-950 text-white dark:bg-white dark:text-stone-900">By Appraised Excellence</option>
            </select>
          </div>
        </div>

        {/* Premium Geometric Room Cards Portfolio */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sortedRooms.map((room) => (
            <div
              key={room.id}
              className="group bg-slate-900/40 dark:bg-white border border-amber-500/10 p-4 rounded-none transition-all duration-500 shadow-2xl hover:border-amber-500/30 flex flex-col justify-between"
            >
              {/* Swiper Visual Deck */}
              <div className="relative overflow-hidden mb-5">
                <Swiper
                  modules={[Pagination, Autoplay]}
                  autoplay={{
                    delay: 1000, 
                    disableOnInteraction: false, 
                  }}
                  pagination={{ clickable: true }}
                  loop={true}
                  className="w-full h-56 rounded-none luxury-swiper"
                >
                  {room.images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={image}
                        alt={`${room.name}`}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Card Meta Content Space */}
              <div className="space-y-4 px-1 text-center">
                <h3 className="text-md font-medium tracking-wide text-slate-100 dark:text-stone-900 group-hover:text-amber-500 transition-colors duration-300">
                  {room.name}
                </h3>
                
                {/* Custom Elite Micro Elements */}
                <div className="flex items-center justify-center space-x-6 text-[10px] uppercase tracking-widest text-slate-400 dark:text-stone-500">
                  <div className="flex items-center text-amber-500/90">
                    <FaStar className="mr-1.5 text-[9px]" />
                    <span className="text-slate-200 dark:text-stone-800">{room.rating}</span>
                  </div>
                  <div>•</div>
                  <div className="tracking-[0.15em] font-light text-slate-200 dark:text-stone-800">${room.price} / Night</div>
                </div>

                <div className="w-8 h-[1px] bg-amber-500/20 mx-auto pt-[1px]"></div>

                {/* Tactical Pure Luxury Action Line Link */}
                <div className="pt-2">
                  <Link
                    to="booking"
                    smooth={true}
                    duration={400}
                    offset={-96}
                    className="inline-block w-full py-3 border border-slate-800 dark:border-stone-200 text-slate-300 dark:text-stone-700 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:border-amber-500 dark:hover:border-amber-700 hover:bg-amber-500 dark:hover:bg-amber-700 hover:text-slate-950 dark:hover:text-white cursor-pointer rounded-none"
                  >
                    Reserve Chamber
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;