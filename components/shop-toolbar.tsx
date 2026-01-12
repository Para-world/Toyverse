"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, ArrowUpDown, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ShopToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: string;
  onSortChange: (option: string) => void;
  totalProducts: number;
  onToggleFilters: () => void;
}

export function ShopToolbar({
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  totalProducts,
  onToggleFilters,
}: ShopToolbarProps) {
  const sortLabels: Record<string, string> = {
    newest: "Newest Arrivals",
    "price-low-high": "Price: Low to High",
    "price-high-low": "Price: High to Low",
    popular: "Most Popular",
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden shrink-0"
          onClick={onToggleFilters}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
        <div className="relative w-full sm:w-[300px]">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-9 w-full"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
        <p className="text-sm text-muted-foreground hidden sm:block">
          Showing {totalProducts} results
        </p>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-[180px] justify-between">
              {sortLabels[sortOption] || "Sort by"}
              <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuItem onClick={() => onSortChange("newest")}>
              Newest Arrivals
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("popular")}>
              Most Popular
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("price-low-high")}>
              Price: Low to High
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("price-high-low")}>
              Price: High to Low
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
