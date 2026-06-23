import React from "react";
import { FaBed, FaCrown, FaSwimmingPool, FaMapMarkerAlt, FaUserTie, FaCompass, FaSpa, FaGem } from "react-icons/fa";
import { motion } from "framer-motion";

const About = () => {
  // Advanced Heritage Animation Configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.610, 0.355, 1.000]
      }
    }
  };

  const cardVariants = {
    hover: {
      y: -6,
      borderColor: "rgba(217, 119, 6, 0.4)",
      boxShadow: "0 12px 30px -10px rgba(217, 119, 6, 0.08)",
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const facilities = [
    { icon: <FaBed className="text-lg" />, title: "Regal Suites", desc: "Palatial chambers adorned with traditional textiles and modern comforts" },
    { icon: <FaCrown className="text-lg" />, title: "Royal Courtyards", desc: "Stunning open-air arcades reflecting timeless Rajput architecture" },
    { icon: <FaMapMarkerAlt className="text-lg" />, title: "Historic Estate", desc: "A majestic acreage nestled safely in the cultural heart of the city" },
    { icon: <FaSwimmingPool className="text-lg" />, title: "Imperial Pool", desc: "A pristine marble oasis tailored for serene sunset unwinding" }
  ];

  const activities = [
    { icon: <FaUserTie className="text-lg" />, title: "Royal Concierge", desc: "24/7 personalized butler assistance tailored to your sovereign taste" },
    { icon: <FaCompass className="text-lg" />, title: "Heritage Excursions", desc: "Bespoke guided private tours through legendary local forts and ruins" },
    { icon: <FaSpa className="text-lg" />, title: "Mewar Wellness", desc: "Rejuvenating Vedic therapeutic practices and ancestral spa treatments" },
    { icon: <FaGem className="text-lg" />, title: "Curated Fine Dining", desc: "Authentic royal culinary masterpieces served in majestic banquet halls" }
  ];

  return (
    <section className="py-28 bg-slate-950 dark:bg-stone-50 border-t border-b border-amber-500/10 relative overflow-hidden transition-colors duration-700 font-serif" id="about">
      {/* Subtle Ambient Royal Glow background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/[0.02] rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column - Majestic Narrative Description */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-amber-500 font-bold block">
                ✦ The Living Chronicle ✦
              </span>
              <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900 leading-[1.15]">
                Discover <span className="block font-semibold bg-gradient-to-r from-amber-600 via-yellow-200 to-amber-700 bg-clip-text text-transparent dark:from-amber-700 dark:to-amber-950">Rajput Royal Palace</span>
              </h2>
              <div className="w-20 h-[1px] bg-gradient-to-r from-amber-500/60 to-transparent pt-0.5"></div>
            </div>
            
            <div className="space-y-5 text-slate-400 dark:text-stone-600 font-light leading-relaxed text-[11px] uppercase tracking-wider text-justify">
              <p>
                Welcome to Rajput Royal Palace, where ancient architectural grandeur seamlessly weaves with unparalleled contemporary luxury. Our boutique sanctuary is engineered to resurrect the legendary hospitality of royal dynasties.
              </p>
              <p>
                Whether exploring pristine heritage pathways or surrendering to deep ancestral wellness treatments, our highly personalized services ensure an unforgettable, sovereign escape from the ordinary.
              </p>
            </div>
            
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border border-amber-500 text-amber-500 dark:text-amber-800 dark:border-amber-700 text-[10px] tracking-[0.3em] font-bold uppercase rounded-none bg-transparent hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-800 dark:hover:text-white transition-all duration-300 shadow-xl"
              >
                Explore Sanctum
              </motion.button>
            </div>
          </motion.div>

          {/* Middle Column - Amenities Matrix */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-4 space-y-8"
          >
            <h3 className="text-xs uppercase tracking-[0.35em] font-semibold text-slate-300 dark:text-stone-800 flex items-center">
              <span className="w-6 h-[1px] bg-amber-500/40 mr-4"></span>
              The Amenities
            </h3>
            
            <div className="grid grid-cols-1 gap-5">
              {facilities.map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="flex items-start p-6 bg-slate-900/20 dark:bg-stone-100/40 border border-slate-900 dark:border-stone-200/60 backdrop-blur-sm transition-all duration-300 cursor-default rounded-none"
                >
                  <div className="p-3 mr-4 text-amber-500 dark:text-amber-800 bg-amber-500/5 dark:bg-stone-200/50 rounded-none flex items-center justify-center border border-amber-500/10">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium text-slate-200 dark:text-stone-800 tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Immersive Palace Experiences */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-4 space-y-8"
          >
            <h3 className="text-xs uppercase tracking-[0.35em] font-semibold text-slate-300 dark:text-stone-800 flex items-center">
              <span className="w-6 h-[1px] bg-amber-500/40 mr-4"></span>
              The Experiences
            </h3>
            
            <div className="grid grid-cols-1 gap-5">
              {activities.map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="flex items-start p-6 bg-slate-900/20 dark:bg-stone-100/40 border border-slate-900 dark:border-stone-200/60 backdrop-blur-sm transition-all duration-300 cursor-default rounded-none"
                >
                  <div className="p-3 mr-4 text-amber-500 dark:text-amber-800 bg-amber-500/5 dark:bg-stone-200/50 rounded-none flex items-center justify-center border border-amber-500/10">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium text-slate-200 dark:text-stone-800 tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;