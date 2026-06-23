import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi2"; 
import image1 from "./image1.jpg";
import image2 from "./image2.jpg";
import image3 from "./image3.jpg";

const testimonials = [
  {
    id: 1,
    name: "Vishal Singh",
    role: "Founder & CEO",
    company: "Rajput Royal Palace",
    image: image1,
    rating: 5,
    review:
      "An absolute masterpiece of heritage preservation. The staff executed our requests with peerless precision and royal courtesy.",
    signature: "Vishal Singh",
  },
  {
    id: 2,
    name: "Anjali Singh",
    role: "Co-Founder",
    company: "Rajput Royal Palace",
    image: image2,
    rating: 5,
    review:
      "Breathtaking courtyards and divine culinary spreads. Residing here feels like stepping directly into Rajputana majesty.",
    signature: "Anjali Singh",
  },
  {
    id: 3,
    name: "Vibhash Singh",
    role: "Co-Founder",
    company: "Rajput Royal Palace",
    image: image3,
    rating: 5,
    review:
      "The finest palace hotel we have ever encountered. The private butler assistance inside the Mewar Suite was beyond flawless.",
    signature: "Vibhash Singh",
  },
];

const Testimonials = () => {
  return (
    // Parent wrapper me font-serif tag inject kiya hai taaki fonts Times New Roman me lock ho sakein
    <section
      className="py-28 sm:py-20 md:py-28 bg-black dark:bg-white text-center relative overflow-hidden transition-colors duration-500 font-serif"
      id="testimonials"
    >
      {/* Responsive Glow Layer */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[450px] md:w-[600px] h-[280px] sm:h-[450px] md:h-[600px] bg-amber-500/[0.03] rounded-full blur-[60px] sm:blur-[100px] md:blur-[140px] pointer-events-none"></div>

      {/* Google Fonts से Professional Cursive Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Luxury Header - Fully Fluid Typography */}
        <div className="text-center mb-10 sm:mb-14 md:mb-20 px-2">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] text-amber-500/80 font-bold block mb-2">
            The Boardroom Appraisals
          </span>
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-[44px] font-light text-white dark:text-slate-900 tracking-wide uppercase transition-colors duration-500">
            Global{" "}
            <span className="font-normal text-amber-400 bg-gradient-to-r from-amber-700 via-amber-500 to-amber-600 bg-clip-text text-transparent">
              Owner Chronicles
            </span>
          </h2>
          <div className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mx-auto mt-2.5 sm:mt-4 mb-3 sm:mb-4"></div>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-stone-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed transition-colors duration-500">
            Read documented experiences and timeless endorsements left by
            chairmen, founders, and elite company owners worldwide.
          </p>
        </div>

        {/* Cinematic Responsive Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          speed={1200}
          loop={true}
          touchEventsTarget="container"
          longSwipes={true}
          grabCursor={true} 
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            640: { slidesPerView: 1.2, spaceBetween: 20 }, 
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
          className="w-full pb-14 sm:pb-16 executive-swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="h-auto py-2">
              {/* Card - Fully Adaptive Height & Spacing */}
              <div className="relative bg-[#0d1322] dark:bg-[#fcfbf7] border border-amber-500/10 dark:border-amber-600/15 p-5 sm:p-6 md:p-8 pt-10 sm:pt-12 h-full rounded-[4px] shadow-[0_15px_35px_rgba(0,0,0,0.5)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-500 hover:border-amber-500/40 hover:shadow-[0_20px_50px_rgba(217,119,6,0.1)] group flex flex-col justify-between items-center overflow-hidden">
                
                {/* Traditional Mandala Motif Background */}
                <div className="absolute bottom-0 left-0 w-20 sm:w-24 h-20 sm:h-24 opacity-10 dark:opacity-5 group-hover:opacity-20 dark:group-hover:opacity-10 transition-opacity duration-500 pointer-events-none text-amber-500 dark:text-amber-600">
                  <svg
                    viewBox="0 0 100 100"
                    fill="currentColor"
                    className="w-full h-full transform scale-x-[-1]"
                  >
                    <path d="M0,100 C30,90 40,60 50,50 C60,40 90,30 100,0 L100,100 Z" />
                  </svg>
                </div>

                <div className="w-full flex flex-col items-center z-10">
                  {/* Royal Crown & Lion Framed Avatar */}
                  <div className="relative mb-3 sm:mb-4 pt-3 sm:pt-4">
                    <div className="absolute -top-2.5 sm:-top-3 left-1/2 transform -translate-x-1/2 text-amber-400 dark:text-amber-600 drop-shadow-[0_1px_3px_rgba(217,119,6,0.3)]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-6 h-6 sm:w-8 sm:h-8"
                      >
                        <path d="M2 19h20v2H2v-2zm1-2h18L19.5 7l-3.5 4.5L12 4 8 11.5 4.5 7 3 17z" />
                      </svg>
                    </div>

                    <div className="absolute top-8 sm:top-10 -left-4 sm:-left-6 text-amber-500/30 group-hover:text-amber-600/40 text-sm sm:text-xl transition-colors duration-500">
                      ⚜️
                    </div>
                    <div className="absolute top-8 sm:top-10 -right-4 sm:-right-6 text-amber-500/30 group-hover:text-amber-600/40 text-sm sm:text-xl transition-colors duration-500">
                      ⚜️
                    </div>

                    <div className="p-0.5 sm:p-1 rounded-full bg-gradient-to-b from-amber-500 via-amber-400 to-amber-700">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 rounded-full object-cover border-4 border-[#0d1322] dark:border-[#fcfbf7] p-0.5 bg-[#050811] dark:bg-white shadow-xl transition-all duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Identity Header */}
                  <h3 className="text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-white dark:text-slate-800 mb-0.5 mt-1.5 transition-colors duration-500">
                    {testimonial.name}
                  </h3>

                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-amber-400 dark:text-amber-600 font-semibold mb-1.5 sm:mb-2 block">
                    COMPANY OWNER
                  </span>

                  {/* Star Appraisal Array */}
                  <div className="flex justify-center space-x-1 mb-4">
                    {Array.from({ length: 5 }, (_, index) => (
                      <FaStar
                        key={index}
                        className={`text-[8px] sm:text-[10px] ${index < testimonial.rating ? "text-amber-400" : "text-slate-800 dark:text-stone-300"}`}
                      />
                    ))}
                  </div>

                  {/* Review Text Body */}
                  <div className="relative px-2 sm:px-4 mb-4 sm:mb-6">
                    <span className="absolute -top-2 left-0 text-amber-500/20 text-xl sm:text-2xl">
                      “
                    </span>
                    <p className="text-slate-300 dark:text-stone-600 italic text-[11px] sm:text-[12px] md:text-[13px] leading-relaxed font-light tracking-wide transition-colors duration-500">
                      {testimonial.review}
                    </p>
                    <span className="absolute -bottom-4 right-1 text-amber-500/20 text-xl sm:text-2xl">
                      ”
                    </span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="w-full border-t border-amber-500/10 pt-3 sm:pt-4 mt-auto text-center z-10 relative">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-amber-400/90 dark:text-amber-700 font-bold transition-colors duration-500">
                    {testimonial.role}
                  </p>
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-slate-400 dark:text-stone-500 font-medium mb-1 transition-colors duration-500">
                    {testimonial.company}
                  </p>

                  {/* PROFESSIONAL SIGNATURE BLOCK */}
                  <div className="h-10 sm:h-12 md:h-14 flex items-center justify-center overflow-visible">
                    <p
                      style={{ fontFamily: "'Mrs Saint Delafield', cursive" }}
                      className="text-amber-400/90 dark:text-amber-800 text-[32px] sm:text-[40px] md:text-[46px] select-none tracking-wider font-normal block transform -rotate-[4deg] transition-all duration-500 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                    >
                      {testimonial.signature}
                    </p>
                  </div>

                  {/* Verified Owner Badge */}
                  {/* font-sans class ko remove kiya gaya hai */}
                  <div className="absolute bottom-[-6px] sm:bottom-[-10px] right-[-6px] sm:right-[-10px] bg-gradient-to-r from-amber-600 to-amber-500 text-white px-1.5 py-0.5 rounded-[2px] flex items-center space-x-1 shadow-md scale-75 sm:scale-90">
                    <HiShieldCheck className="text-[10px]" />
                    <span className="text-[7px] sm:text-[8px] uppercase tracking-wider font-extrabold">
                      Verified Owner
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Pagination Dot Custom Styling */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .executive-swiper .swiper-pagination-bullet {
          background: #5e6a75 !important;
          opacity: 1;
          width: 6px;
          height: 6px;
          transition: all 0.3s ease;
        }
        @media (min-width: 640px) {
          .executive-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
          }
        }
        .executive-swiper .swiper-pagination-bullet-active {
          background: #fbbf24 !important;
          width: 14px;
          border-radius: 4px;
        }
      `,
        }}
      />
    </section>
  );
};

export default Testimonials;