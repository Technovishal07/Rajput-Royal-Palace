import React, { useState } from "react";
import { FaTimes, FaExpandAlt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import room_1 from './image_1.jpg';
import room_2 from './image_2.jpg';
import fitness from './fitness.jpg';
import dining_1 from './dining_1.jpg';
import dining_2 from './dining_2.jpg';
import event_1 from './event_1.jpg';
import event_2 from './event_2.jpg';
import pool_1 from './pool_1.jpg';
import pool_2 from './pool_2.jpg';

const galleryImages = [
  { id: 1, category: "Sanctuaries", title: "Yuvraj Suite Arcade", src: room_1 },
  { id: 2, category: "Sanctuaries", title: "Maharani Courtyard Bed", src: room_2 },
  { id: 3, category: "Oasis", title: "Mayur Marble Pool", src: pool_1 },
  { id: 4, category: "Oasis", title: "Imperial Sunset Verandah", src: pool_2 },
  { id: 5, category: "Royal Dining", title: "Shahi Raj Gharana Hall", src: dining_1 },
  { id: 6, category: "Royal Dining", title: "Mewar Cellar Banquet", src: dining_2 },
  { id: 7, category: "Wellness", title: "Vedic Fitness Sanctum", src: fitness },
  { id: 8, category: "Darbar Halls", title: "Sheesh Mahal Grand Ballroom", src: event_1 },
  { id: 9, category: "Darbar Halls", title: "Imperial Conclave Pavilion", src: event_2 },
];

const categories = ["All", "Sanctuaries", "Oasis", "Royal Dining", "Wellness", "Darbar Halls"];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    // Parent wrapper section me font-serif apply kiya hai taaki pure view me Times New Roman chale
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Luxury Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Visual Archives
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Palace <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Gallery Portfolio</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Gaze upon the architectural landscapes, signature estate courts, and elite suites across our luxury destination grounds.
          </p>
        </div>

        {/* Minimalist Filter Navigation */}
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
              {category === "All" ? "Full Archive" : category}
              {selectedCategory === category && (
                <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-amber-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Premium Geometric Exhibition Cards Grid (Desktop) */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image.src)}
              className="group bg-slate-900/40 dark:bg-white border border-amber-500/10 p-3 rounded-none transition-all duration-500 shadow-2xl hover:border-amber-500/30 flex flex-col justify-between cursor-pointer"
            >
              {/* Card Image Container */}
              <div className="relative overflow-hidden aspect-[4/3] w-full">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                />

                {/* Subtle Luxury Expand Icon Overlay */}
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/40 transition-all duration-500 flex items-center justify-center">
                  <FaExpandAlt className="text-amber-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100" />
                </div>
              </div>

              {/* Card Meta Content Space */}
              <div className="pt-5 pb-2 px-1 text-center space-y-2">
                <span className="text-[9px] uppercase tracking-[0.35em] text-amber-500/80 font-medium block">
                  {image.category}
                </span>
                <h3 className="text-sm font-medium tracking-wide text-slate-200 dark:text-stone-900 transition-colors duration-300 group-hover:text-amber-400">
                  {image.title}
                </h3>
                <div className="w-4 h-[1px] bg-amber-500/20 mx-auto mt-2"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Swiper Cards (Mobile) */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            speed={1000}
            loop={true}
            spaceBetween={20}
            className="w-full pb-14 custom-regal-swiper"
          >
            {filteredImages.map((image) => (
              <SwiperSlide key={image.id}>
                <div 
                  onClick={() => setSelectedImage(image.src)}
                  className="bg-slate-900/40 dark:bg-white border border-amber-500/10 p-3 rounded-none shadow-2xl flex flex-col justify-between"
                >
                  <div className="relative overflow-hidden aspect-[4/3] w-full">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="pt-4 pb-1 text-center space-y-1">
                    <span className="text-[8px] uppercase tracking-[0.3em] text-amber-500 block">
                      {image.category}
                    </span>
                    <h3 className="text-xs font-medium tracking-wide text-slate-200 dark:text-stone-900">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Translucent Backdrop Blur Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center z-[100] transition-opacity duration-300 animate-fadeIn">
            <div className="relative max-w-[90%] max-h-[85vh] flex items-center justify-center">
              {/* Close Button Anchor */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-14 right-0 md:-right-14 text-stone-400 hover:text-amber-500 transition-colors cursor-pointer bg-transparent focus:outline-none"
              >
                <FaTimes size={22} className="stroke-[1px]" />
              </button>
              <img 
                src={selectedImage} 
                alt="Palace Architectural View" 
                className="w-full h-auto max-h-[75vh] object-contain rounded-none border border-amber-500/10 shadow-2xl" 
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Gallery;