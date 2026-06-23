import React, { useState } from "react";
import { Link } from "react-scroll";
import dest from './dest.jpg';
import hotel from './hotel.jpg';
import five from './five-star.jpg';
import packing from './packing.jpg';
import honey from './honey.jpg';
import advance from './advance.jpg';

const blogPosts = [
  {
    id: 1,
    title: "Top Travel Sanctuaries for the Discerning Traveler",
    description: "Explore the world's finest historic destinations and map out your next cultural journey.",
    fullText: "Discover hidden palatial architecture, private estate experiences, and timeless heritage paths across the globe...",
    image: dest,
    category: "Travel",
    featured: true,
  },
  {
    id: 2,
    title: "The Art of Securing Elite Suite Placements",
    description: "Learn the secrets behind booking boutique palace chambers with continuous luxury privilege.",
    fullText: "An inside guide on navigating exclusive concierge lines, private members registries, and sovereign suite upgrades...",
    image: hotel,
    category: "Hotels",
    featured: true,
  },
  {
    id: 3,
    title: "Heritage Forts vs Modern Luxury Accommodations",
    description: "An elegant structural study contrasting historic dynasties architecture with contemporary hotel stays.",
    fullText: "Delve deep into the bespoke design language, personalized butler provisions, and artistic value offered by living palaces...",
    image: five,
    category: "Hotels",
    featured: false,
  },
  {
    id: 4,
    title: "Curating Your Imperial Travel Kit",
    description: "An elite packing check-list designed to keep your heritage transit seamless, organized, and light.",
    fullText: "From carrying traditional silks and textiles to maintaining modern luxury tech accessories securely during transit...",
    image: packing,
    category: "Travel",
    featured: false,
  },
  {
    id: 5,
    title: "Sovereign Packages for Golden Couples",
    description: "Planning your honeymoon? Discover private royal pavilions tailored for grand sensory romantic stays.",
    fullText: "Explore our signature champagne arrivals, candle-lit courtyard dining setups, and curated heritage tours built for dual memories...",
    image: honey,
    category: "Offers",
    featured: true,
  },
  {
    id: 6,
    title: "The Strategic Advantage of Early Archival Registration",
    description: "Uncover why securing your sanctuary reservation months in advance yields unparalleled bespoke care.",
    fullText: "Early registration opens tailored privileges, allowing our royal chef and concierge team to fully customize your dining and excursion map...",
    image: advance,
    category: "Offers",
    featured: false,
  },
];

const categories = ["All", "Travel", "Hotels", "Offers"];

const Blog = () => {
  const [expandedBlog, setExpandedBlog] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((blog) => blog.category === selectedCategory);

  const handleReadMore = (id) => {
    setExpandedBlog(expandedBlog === id ? null : id);
  };

  return (
    // Parent section me font-serif apply kiya hai taaki poora text Times New Roman family me render ho
    <section className="py-28 bg-slate-950 dark:bg-stone-50 transition-colors duration-700 border-b border-amber-500/5 font-serif" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Luxury Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold block mb-2">
            The Palace Journal 📝
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-100 dark:text-stone-900">
            Latest <span className="font-semibold bg-gradient-to-r from-amber-600 via-amber-400 to-amber-700 bg-clip-text text-transparent">Heritage Chronicles</span>
          </h2>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4 mb-6"></div>
          <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-stone-500 max-w-2xl mx-auto font-light leading-relaxed">
            Stay beautifully updated with refined hospitality guides, generational culinary narratives, and cultural travel recommendations.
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
              {category === "All" ? "Full Archives" : category}
              {selectedCategory === category && (
                <span className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-amber-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Featured Blogs Structural Layout */}
        {filteredBlogs.some((blog) => blog.featured) && (
          <div className="mb-20 text-left">
            <h3 className="text-xs uppercase tracking-[0.3em] font-medium text-amber-500/90 mb-8 flex items-center">
              <span className="w-8 h-[1px] bg-amber-500/40 mr-4"></span>
              Featured Chronicles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredBlogs
                .filter((blog) => blog.featured)
                .map((blog) => (
                  <div
                    key={blog.id}
                    className="group bg-slate-900/30 dark:bg-white rounded-none border border-amber-500/5 p-4 shadow-2xl flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300"
                  >
                    <div className="overflow-hidden relative mb-5">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[15%] group-hover:grayscale-0"
                      />
                    </div>
                    <div className="space-y-4 px-1 text-center flex-grow flex flex-col justify-between">
                      <div className="space-y-3">
                        <h4 className="text-md font-medium tracking-wide text-slate-100 dark:text-stone-900">
                          {blog.title}
                        </h4>
                        <div className="w-6 h-[1px] bg-amber-500/20 mx-auto"></div>
                        <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal">
                          {expandedBlog === blog.id ? blog.fullText : blog.description}
                        </p>
                      </div>
                      <div className="pt-4">
                        <button
                          onClick={() => handleReadMore(blog.id)}
                          className="w-full py-2.5 border border-slate-800 dark:border-stone-200 text-slate-300 dark:text-stone-700 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:border-amber-500 dark:hover:border-amber-700 hover:bg-amber-500 dark:hover:bg-amber-700 hover:text-slate-950 dark:hover:text-white cursor-pointer rounded-none"
                        >
                          {expandedBlog === blog.id ? "Minimize Article" : "Read Chronicle"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Standard Secondary Archive Grid Layout */}
        <div className="text-left">
          {filteredBlogs.some((blog) => !blog.featured) && (
            <h3 className="text-xs uppercase tracking-[0.3em] font-medium text-slate-400 dark:text-stone-500 mb-8 flex items-center">
              <span className="w-8 h-[1px] bg-slate-800 dark:bg-stone-200 mr-4"></span>
              Supplementary Archives
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredBlogs
              .filter((blog) => !blog.featured)
              .map((blog) => (
                <div
                  key={blog.id}
                  className="group bg-slate-900/30 dark:bg-white rounded-none border border-amber-500/5 p-4 shadow-2xl flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300"
                >
                  <div className="overflow-hidden relative mb-5">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[15%] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="space-y-4 px-1 text-center flex-grow flex flex-col justify-between">
                    <div className="space-y-3">
                      <h4 className="text-md font-medium tracking-wide text-slate-100 dark:text-stone-900">
                        {blog.title}
                      </h4>
                      <div className="w-6 h-[1px] bg-amber-500/20 mx-auto"></div>
                      <p className="text-slate-400 dark:text-stone-500 text-[11px] font-light leading-relaxed normal-case tracking-normal">
                        {expandedBlog === blog.id ? blog.fullText : blog.description}
                      </p>
                    </div>
                    <div className="pt-4">
                      <button
                        onClick={() => handleReadMore(blog.id)}
                        className="w-full py-2.5 border border-slate-800 dark:border-stone-200 text-slate-300 dark:text-stone-700 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:border-amber-500 dark:hover:border-amber-700 hover:bg-amber-500 dark:hover:bg-amber-700 hover:text-slate-950 dark:hover:text-white cursor-pointer rounded-none"
                      >
                        {expandedBlog === blog.id ? "Minimize Article" : "Read Chronicle"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Blog;