import React, { useState } from "react";
import { FaHotel, FaBroom, FaCrown, FaCompass } from "react-icons/fa";
import hotelImg from "./hotel.jpg";
import cleaningImg from "./house.jpg";
import luxuryImg from "./five-star.jpg";
import travelImg from "./dest.jpg";

const allServices = [
  {
    category: "Hotel Booking",
    services: [
      { title: "Instant Palace Registry", description: "Secure your grand reservation instantly with priority status assignment.", icon: <FaHotel className="text-xl text-amber-500/90 dark:text-amber-700" />, image: hotelImg },
      { title: "Sovereign Tier Pricing", description: "Flexible accommodation structures curated carefully for elite patrons.", icon: <FaHotel className="text-xl text-amber-500/90 dark:text-amber-700" />, image: hotelImg },
    ],
  },
  {
    category: "Room Cleaning",
    services: [
      { title: "Shahi Housekeeping", description: "Meticulous daily care executing pristine upkeep under royal protocols.", icon: <FaBroom className="text-xl text-amber-500/90 dark:text-amber-700" />, image: cleaningImg },
      { title: "Turn-Down Restoration", description: "Deep cleansing and aromatic preparation after every checkout cycle.", icon: <FaBroom className="text-xl text-amber-500/90 dark:text-amber-700" />, image: cleaningImg },
    ],
  },
  {
    category: "Luxury Suites",
    services: [
      { title: "Executive Court Suites", description: "Spacious historic chambers detailed beautifully with period textiles.", icon: <FaCrown className="text-xl text-amber-500/90 dark:text-amber-700" />, image: luxuryImg },
      { title: "Fort Mehrangarh Panoramas", description: "Relax alongside unparalleled sweeping architectural vistas of the historic city.", icon: <FaCrown className="text-xl text-amber-500/90 dark:text-amber-700" />, image: luxuryImg },
    ],
  },
  {
    category: "Travel Assistance",
    services: [
      { title: "Heritage Expedition Planning", description: "Map out custom guided fort excursions with veteran local historians.", icon: <FaCompass className="text-xl text-amber-500/90 dark:text-amber-700" />, image: travelImg },
      { title: "Imperial Airport Escort", description: "Luxury private vehicular fleet transfers to handle your arrivals smoothly.", icon: <FaCompass className="text-xl text-amber-500/90 dark:text-amber-700" />, image: travelImg },
    ],
  },
];

const categories = ["All", "Hotel Booking", "Room Cleaning", "Luxury Suites", "Travel Assistance"];

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredServices =
    selectedCategory === "All"
      ? allServices.flatMap((service) => service.services)
      : allServices.find((service) => service.category === selectedCategory)?.services || [];

  return (
    // Parent section me font-serif apply kiya hai taaki poora text Times New Roman family me render ho
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Luxury Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Provisions Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Exclusive <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Palace Provisions</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Delve into our catalog of masterfully organized luxury assets designed to elevate and customize your royal residential experience.
          </p>
        </div>

        {/* Minimalist Tab Navigation Controls */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-16 border-b border-slate-900 dark:border-stone-200 pb-4 text-[10px] uppercase tracking-[0.25em] font-bold">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`pb-2 relative transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "text-amber-500"
                  : "text-slate-500 hover:text-slate-300 dark:hover:text-stone-800"
              }`}
            >
              {category === "All" ? "Full Catalog" : category}
              {selectedCategory === category && (
                <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-amber-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Premium Geometric Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <div 
              key={index} 
              className="group bg-slate-900/40 dark:bg-white border border-amber-500/10 p-3 rounded-none transition-all duration-500 shadow-2xl hover:border-amber-500/30 flex flex-col justify-between"
            >
              {/* Card Image Area */}
              <div className="relative overflow-hidden aspect-[4/3] w-full">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105 grayscale-[15%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-slate-950/10 mix-blend-multiply"></div>
              </div>

              {/* Card Content Deck */}
              <div className="pt-6 pb-4 px-2 text-center flex flex-col items-center space-y-3">
                
                {/* Micro Icon Anchor */}
                <div className="transform transition-transform duration-500 group-hover:-translate-y-0.5 opacity-80 group-hover:opacity-100">
                  {service.icon}
                </div>
                
                <h3 className="text-sm font-medium tracking-wide text-slate-200 dark:text-stone-900 transition-colors duration-300 group-hover:text-amber-400">
                  {service.title}
                </h3>
                
                <div className="w-4 h-[1px] bg-amber-500/20 mx-auto"></div>
                
                <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal max-w-xs">
                  {service.description}
                </p>
                
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;