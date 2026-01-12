"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { ShopFilters } from "@/components/shop-filters";
import { ShopToolbar } from "@/components/shop-toolbar";
import { ProductCard } from "@/components/product-card";
import { ShopPagination } from "@/components/shop-pagination";
import { dummyProducts } from "@/lib/dummy-data";
import { ageRanges } from "@/lib/age-ranges";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const PRODUCTS_PER_PAGE = 8;

export default function AgeDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const ageRange = ageRanges.find((r) => r.slug === slug);

  if (!ageRange) {
    notFound();
  }

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Extract unique categories from products in this age range
  const categories = useMemo(() => {
    const ageProducts = dummyProducts.filter((p) => p.age === slug);
    return Array.from(new Set(ageProducts.map((p) => p.category)));
  }, [slug]);

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    // Start with products for this age range
    let result = dummyProducts.filter((p) => p.age === slug);

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort
    switch (sortOption) {
      case "price-low-high":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high-low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      case "newest":
      default:
        result.sort((a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1));
        break;
    }

    return result;
  }, [slug, searchQuery, selectedCategory, priceRange, sortOption]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, sortOption]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Age Hero Banner */}
      <div className="relative h-[300px] w-full overflow-hidden">
        <Image
          src={ageRange.image}
          alt={ageRange.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{ageRange.title}</h1>
          <p className="text-xl max-w-2xl mb-8">{ageRange.description}</p>
          
          {/* Skills Icons */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {ageRange.skills.map((skill) => (
              <div key={skill.name} className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg p-3 min-w-[80px]">
                <span className="text-2xl mb-1">{skill.icon}</span>
                <span className="text-xs font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/shop-by-age" className="hover:text-foreground transition-colors">
            Shop by Age
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">{ageRange.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
            <ShopFilters
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
            />
            
            {/* Age Tips Card */}
            <Card className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900">
              <div className="flex items-center gap-2 mb-3 text-yellow-800 dark:text-yellow-200">
                <Lightbulb className="h-5 w-5" />
                <h3 className="font-semibold">Development Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-4">
                {ageRange.tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </Card>
          </aside>

          {/* Mobile Filters Sheet */}
          <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <div className="py-4 space-y-8">
                <ShopFilters
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelectCategory={(c) => {
                    setSelectedCategory(c);
                    setIsMobileFiltersOpen(false);
                  }}
                  priceRange={priceRange}
                  onPriceChange={setPriceRange}
                />
                 {/* Age Tips Card Mobile */}
                 <Card className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900">
                  <div className="flex items-center gap-2 mb-3 text-yellow-800 dark:text-yellow-200">
                    <Lightbulb className="h-5 w-5" />
                    <h3 className="font-semibold">Development Tips</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-4">
                    {ageRange.tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            </SheetContent>
          </Sheet>

          {/* Main Content */}
          <div className="flex-1">
            <ShopToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortOption={sortOption}
              onSortChange={setSortOption}
              totalProducts={filteredProducts.length}
              onToggleFilters={() => setIsMobileFiltersOpen(true)}
            />

            {paginatedProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                
                <ShopPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-lg font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query.
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory(null);
                    setPriceRange([0, 100000]);
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
