"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { X } from "lucide-react";

interface ShopFiltersProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  className?: string;
}

export function ShopFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceChange,
  className,
}: ShopFiltersProps) {
  return (
    <div className={`space-y-8 ${className}`}>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Filters</h3>
          {(selectedCategory || priceRange[1] < 100000) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onSelectCategory(null);
                onPriceChange([0, 100000]);
              }}
              className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
            >
              Clear All
              <X className="ml-1 h-3 w-3" />
            </Button>
          )}
        </div>
        <Separator />
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Category</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <input
              type="radio"
              id="all-categories"
              name="category"
              checked={selectedCategory === null}
              onChange={() => onSelectCategory(null)}
              className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
            />
            <Label htmlFor="all-categories" className="text-sm font-normal cursor-pointer">
              All Categories
            </Label>
          </div>
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <input
                type="radio"
                id={`category-${category}`}
                name="category"
                checked={selectedCategory === category}
                onChange={() => onSelectCategory(category)}
                className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor={`category-${category}`} className="text-sm font-normal cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-sm">Price Range</h4>
          <span className="text-xs text-muted-foreground">
            ₹{priceRange[0]} - ₹{priceRange[1].toLocaleString()}
          </span>
        </div>
        <div className="pt-2">
          <input
            type="range"
            min="0"
            max="50000"
            step="500"
            value={priceRange[1]}
            onChange={(e) => onPriceChange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-primary"
          />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>₹0</span>
            <span>₹50,000+</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Age Range (Mock) */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Age</h4>
        <div className="space-y-2">
          {["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "12+ Years"].map((age) => (
            <div key={age} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`age-${age}`}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor={`age-${age}`} className="text-sm font-normal cursor-pointer">
                {age}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
