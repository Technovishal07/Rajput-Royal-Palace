import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules"; // Navigation hata diya gaya hai
import "swiper/css";
// Navigation CSS ki ab zaroorat nahi hai isliye use hata diya hai
import "swiper/css/pagination";
import dining from './dining.jpg';
import meeting from './meeting.jpg';
import pool from './pool.jpg';
import fitness from './fitness.jpg';
import banquet from './banquet.jpg'; 

const amenities = [
  {
    id: 1,
    title: "The Mayur Marble Oasis",
    description: "Immerse yourself in our architectural wonder—a pristine white marble pool reflecting legendary palace sunsets.",
    image: pool,
  },
  {
    id: 2,
    title: "Shahi Raj Gharana Dining",
    description: "Savor generational culinary royal masterpieces prepared by maestros inside our awe-inspiring gold-leaf dining hall.",
    image: dining,
  },
  {
    id: 3,
    title: "Vedic Fitness Sanctum",
    description: "Re-energize your spirit in a high-end state-of-the-art modern gym equipped with personal heritage wellness consultants.",
    image: fitness,
  },
  {
    id: 4,
    title: "The Darbar Boardroom Lounge",
    description: "Conduct high-profile dynamic business ventures in our meticulously carved, high-technology soundproof conference arenas.",
    image: meeting,
  },
  {
    id: 5,
    title: "Imperial Sheesh Mahal Banquet",
    description: "Host legendary majestic weddings, elite sovereign gatherings, and royal celebrations under crystal Belgian chandeliers.",
    image: banquet,
  },
];

const Amenities = () => {
  return (
    // Section me font-serif class add kar di gayi hai jisse poora text Times New Roman family me badal jayega
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="amenities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Elite Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Palace Conveniences
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Sovereign <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Amenities & Comforts</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Uncover tailored world-class luxuries crafted specifically to ensure absolute inner peaceful serenity and royal rejuvenation.
          </p>
        </div>

        {/* Cinematic Asymmetric Swiper Component */}
        <Swiper
          modules={[Pagination, Autoplay]} // Navigation module yahan se hata diya
          pagination={{ clickable: true }}
          autoplay={{ delay: 2000, disableOnInteraction: false }} // Har slide 2 seconds tak chalegi
          speed={1250} // Slide change hone ki smooth transition speed
          loop={true}
          className="w-full luxury-swiper-container"
        >
          {amenities.map((amenity) => (
            <SwiperSlide key={amenity.id} className="pb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-4 md:px-12">
                
                {/* Left Side - Framed Image with Hover Scale */}
                <div className="w-full h-[350px] md:h-[450px] relative overflow-hidden p-2 border border-amber-500/10 bg-slate-900/40 dark:bg-stone-100">
                  <div className="w-full h-full overflow-hidden relative">
                    <img
                      src={amenity.image}
                      alt={amenity.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Right Side - Luxury Content Deck */}
                <div className="w-full space-y-6 text-center md:text-left">
                  <div className="space-y-2">
                    <div className="text-amber-500 text-xs hidden md:block">✦</div>
                    <h3 className="text-2xl md:text-4xl font-medium text-slate-100 dark:text-stone-900 tracking-wide">
                      {amenity.title}
                    </h3>
                  </div>
                  
                  <div className="w-12 h-[1px] bg-amber-500/30 mx-auto md:mx-0"></div>
                  
                  <p className="text-slate-400 dark:text-stone-600 text-sm font-light leading-relaxed tracking-wide max-w-xl mx-auto md:mx-0">
                    {amenity.description}
                  </p>
                  
                  <div className="pt-4">
                    <span className="inline-block text-[9px] uppercase tracking-[0.3em] text-amber-500/80 font-bold border-b border-amber-500/20 pb-1 cursor-default">
                      Exclusive Guest Privilege
                    </span>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Amenities;