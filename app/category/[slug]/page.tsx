"use client";

import { useState, useMemo } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { ProductCard } from "@/components/product-card";
import { dummyProducts } from "@/lib/dummy-data";
import { categoryData } from "@/lib/category-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, SlidersHorizontal, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CategorySidebar } from "@/components/ui/category-sidebar";

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { cn } from "@/lib/utils";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = categoryData[slug];

  if (!data) {
    notFound();
  }

  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [selectedAge, setSelectedAge] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState("popular");

  // Filter Products
  const filteredProducts = useMemo(() => {
    let result = dummyProducts.filter((p) => {
        if (slug === 'action-figures') return p.category === 'Action Figures';
        if (slug === 'soft-toys') return p.category === 'Soft Toys';
        if (slug === 'educational') return p.category === 'Educational';
        if (slug === 'cars-trucks') return p.category === 'Cars & Trucks';
        if (slug === 'outdoor') return p.category === 'Outdoor' || p.category === 'Cars & Trucks'; // Logic kept
        if (slug === 'baby') return p.category === 'Baby Toys';
        if (slug === 'puzzles') return p.category === 'Puzzles';
        if (slug === 'arts-crafts') return p.category === 'Arts & Crafts';
        return false;
    });

    if (selectedSubcategory) {
      result = result.filter((p) => p.subcategory === selectedSubcategory);
    }

    if (selectedAge) {
        // Simple age matching logic enhancement (assuming string match or more complex logic if needed)
        // For now, exact match or partial match if data improved
        result = result.filter((p) => p.age === selectedAge || p.age?.includes(selectedAge));
    }

    switch (sortOption) {
      case "price-low-high":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high-low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1));
        break;
      case "popular":
      default:
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [slug, selectedSubcategory, selectedAge, sortOption]);

  const trendingProducts = useMemo(() => {
     // Get top rated items from this category logic or global
     return [...dummyProducts]
        .filter(p => p.rating >= 4.8)
        .sort(() => 0.5 - Math.random()) // Randomize slightly
        .slice(0, 5);
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50 selection:bg-primary/30">
        <Navbar />

        {/* Hero Section */}
        <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
             <Image
                src={data.bannerImage}
                alt={data.title}
                fill
                className="object-cover"
                priority
             />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-50/50 dark:to-slate-950/50" />
            
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl space-y-6"
                >
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {data.skillTags.map((tag, i) => (
                            <motion.span 
                                key={tag} 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20 text-white shadow-lg"
                            >
                                {tag}
                            </motion.span>
                        ))}
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white drop-shadow-2xl">
                        {data.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                        {data.description}
                    </p>
                </motion.div>
            </div>
        </div>

        <div className="container mx-auto px-4 -mt-20 relative z-10 mb-20">
            {/* Featured Carousel (Swiper) - Only if items exist */}
            {trendingProducts.length > 0 && (
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-2xl mb-16 border border-slate-100 dark:border-slate-800"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Sparkles className="text-yellow-500 w-6 h-6 fill-yellow-500" />
                        <h2 className="text-2xl font-bold">Editor's Top Picks</h2>
                    </div>
                    
                    <Swiper
                        modules={[Autoplay, EffectCards]}
                        spaceBetween={20}
                        slidesPerView={1}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        className="w-full pb-10 px-2"
                    >
                        {trendingProducts.map((product) => (
                            <SwiperSlide key={product._id} className="h-auto">
                                <ProductCard product={product} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            )}

            <div className="flex flex-col lg:flex-row gap-10 xl:gap-14">
                {/* Sidebar */}
                <CategorySidebar 
                    subcategories={data.subcategories}
                    selectedSubcategory={selectedSubcategory}
                    onSelectSubcategory={setSelectedSubcategory}
                    ageRanges={data.ageRanges}
                    selectedAge={selectedAge}
                    onSelectAge={setSelectedAge}
                />

                {/* Main Grid */}
                <div className="flex-1">
                    {/* Controls */}
                    <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl mb-8 flex flex-wrap items-center justify-between gap-4 border border-slate-200 dark:border-slate-800 sticky top-24 z-20 shadow-sm transition-all duration-300">
                        <p className="text-muted-foreground font-medium text-sm">
                            Showing <span className="text-foreground font-bold">{filteredProducts.length}</span> results
                        </p>
                        
                        <div className="flex items-center gap-2">
                             {/* Mobile Filters Trigger could go here */}
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="gap-2 bg-background hover:bg-muted/50 border-input/50">
                                        Sort by <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    <DropdownMenuItem onClick={() => setSortOption("popular")}>Most Popular</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setSortOption("newest")}>Newest Arrivals</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setSortOption("price-low-high")}>Price: Low to High</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setSortOption("price-high-low")}>Price: High to Low</DropdownMenuItem>
                                </DropdownMenuContent>
                             </DropdownMenu>
                        </div>
                    </div>

                    {/* Grid */}
                    <AnimatePresence mode="wait">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
                                {filteredProducts.map((product, idx) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center justify-center py-32 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700"
                            >
                                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                                    <SlidersHorizontal className="w-10 h-10 text-muted-foreground" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">No products found</h3>
                                <p className="text-muted-foreground mb-8 max-w-md">
                                    We couldn't find any products matching your current filters. Try changing your selection.
                                </p>
                                <Button 
                                    size="lg" 
                                    onClick={() => { setSelectedSubcategory(null); setSelectedAge(null); }}
                                    className="rounded-full px-8"
                                >
                                    Clear All Filters
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
      </div>
    </SmoothScroll>
  );
}
