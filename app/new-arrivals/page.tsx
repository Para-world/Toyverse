"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { ProductCard } from "@/components/product-card";
import { dummyProducts } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Flame } from "lucide-react";

const INITIAL_DISPLAY_COUNT = 8;
const LOAD_MORE_COUNT = 4;

export default function NewArrivalsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState("newest");
  const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);

  // Get only new products
  const newProducts = useMemo(() => {
    return dummyProducts.filter((p) => p.isNew);
  }, []);

  // Extract categories from new products
  const categories = useMemo(() => {
    return Array.from(new Set(newProducts.map((p) => p.category)));
  }, [newProducts]);

  // Filter and Sort
  const filteredProducts = useMemo(() => {
    let result = [...newProducts];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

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
        // Assuming higher ID means newer for dummy data, or random shuffle for demo
        // In real app, use createdAt
        break;
    }

    return result;
  }, [newProducts, selectedCategory, sortOption]);

  const visibleProducts = filteredProducts.slice(0, displayCount);
  const hasMore = visibleProducts.length < filteredProducts.length;

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + LOAD_MORE_COUNT);
  };

  const sortLabels: Record<string, string> = {
    newest: "Newest First",
    "price-low-high": "Price: Low to High",
    "price-high-low": "Price: High to Low",
    popular: "Most Popular",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <div className="flex items-center text-sm text-muted-foreground mb-2">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-foreground font-medium">New Arrivals</span>
            </div>
            <h1 className="text-4xl font-bold flex items-center gap-2">
              New Arrivals <Flame className="text-orange-500 fill-orange-500" />
            </h1>
            <p className="text-muted-foreground mt-2">
              Discover the latest toys added to our collection.
            </p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-[180px] justify-between">
                {sortLabels[sortOption]}
                <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuItem onClick={() => setSortOption("newest")}>
                Newest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("popular")}>
                Most Popular
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("price-low-high")}>
                Price: Low to High
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("price-high-low")}>
                Price: High to Low
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Badge
            variant={selectedCategory === null ? "default" : "outline"}
            className="cursor-pointer px-4 py-2 text-sm hover:bg-primary/90"
            onClick={() => setSelectedCategory(null)}
          >
            All New Items
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm hover:bg-primary/90"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Product Grid */}
        {visibleProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {visibleProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="flex justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleLoadMore}
                  className="min-w-[200px]"
                >
                  Load More Products
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-lg font-semibold mb-2">No new products found</h3>
            <p className="text-muted-foreground mb-6">
              Try selecting a different category.
            </p>
            <Button onClick={() => setSelectedCategory(null)}>
              Clear Filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
