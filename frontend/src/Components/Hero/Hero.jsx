import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Link } from "react-scroll";
import image_1 from './image_1.jpg';
import image_2 from './image_2.jpg';
import image_3 from './image_3.jpg';
import image_4 from './image_4.jpg';
import image_5 from './image_5.jpg';
import image_6 from './image_6.jpg';
import { motion } from "framer-motion";

const Hero = () => {
  const images = [image_1, image_2, image_3, image_4, image_5, image_6];

  // Advanced Animation Configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        ease: [0.215, 0.610, 0.355, 1.000], // Premium cubic-bezier transition
        duration: 0.9
      }
    }
  };

  return (
    // font-serif lagane se default font Times New Roman / Serif family me change ho jayega
    <section className="relative w-full h-screen max-h-[1050px] min-h-[650px] overflow-hidden bg-slate-950 font-serif">
      
      {/* Cinematic Swiper Background */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ 
          delay: 5500,
          disableOnInteraction: false
        }}
        speed={1800}
        loop={true}
        className="absolute inset-0 w-full h-full z-0"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="overflow-hidden">
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.06 }}
              transition={{ duration: 6, ease: "linear" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            >
              {/* Premium Luxury Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/50"></div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero Content Layer */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white z-10 px-4 sm:px-8">
        <motion.div
          className="w-full max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Heritage Tagline Prefix */}
          <motion.span 
            variants={itemVariants}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] font-semibold text-amber-500 block mb-4 md:mb-6"
          >
            Welcome To A Living Legacy
          </motion.span>

          {/* Palace Crown Header Title */}
          <motion.h1 
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light mb-6 md:mb-8 tracking-wide leading-[1.15]"
            variants={itemVariants}
          >
            <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">
              Rajput Royal 
            </span> 
            <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent"> Palace</span>
          </motion.h1>
          
          {/* Elegant Divider Decoration */}
          <motion.div variants={itemVariants} className="flex items-center justify-center space-x-4 mb-8 md:mb-10">
            <div className="w-12 h-[1px] bg-amber-500/30"></div>
            <span className="text-amber-500/60 text-xs">✦</span>
            <div className="w-12 h-[1px] bg-amber-500/30"></div>
          </motion.div>
          
          {/* Descriptive Copy */}
          <motion.p 
            className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 md:mb-14 font-light text-stone-300 tracking-wide leading-relaxed"
            variants={itemVariants}
          >
            Immerse yourself in timeless majesty where luxury meets heritage, crafted specifically for unforgettable stays.
          </motion.p>

          {/* Premium Refined Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
            variants={itemVariants}
          >
            <Link
              to="booking"
              smooth={true}
              duration={800}
              offset={-96}
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                // font-sans hata kar default serif apply hone diya
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-10 py-4 text-xs uppercase tracking-[0.25em] font-bold shadow-2xl shadow-amber-500/10 rounded-none transition-all duration-300"
              >
                Book Your Stay
              </motion.button>
            </Link>

            <Link
              to="about"
              smooth={true}
              duration={600}
              offset={-96}
            >
              <motion.button
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                // font-sans hata kar default serif apply hone diya
                className="bg-transparent border border-stone-400/80 hover:border-amber-500 text-stone-200 hover:text-amber-400 px-10 py-4 text-xs uppercase tracking-[0.25em] font-bold rounded-none transition-all duration-300"
              >
                Explore Sanctuary
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Minimal Scrolling Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer"
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="text-[8px] uppercase tracking-[0.3em] text-amber-500/60 font-medium">Discover More</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-amber-500 to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;