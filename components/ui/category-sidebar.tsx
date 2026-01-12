"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CategorySidebarProps {
  subcategories: string[];
  selectedSubcategory: string | null;
  onSelectSubcategory: (sub: string | null) => void;
  ageRanges: string[];
  selectedAge: string | null;
  onSelectAge: (age: string | null) => void;
}

export function CategorySidebar({
  subcategories,
  selectedSubcategory,
  onSelectSubcategory,
  ageRanges,
  selectedAge,
  onSelectAge,
}: CategorySidebarProps) {
  return (
    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-32 h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide">
      <div className="bg-white/50 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-6 shadow-xl space-y-8">
        <div>
          <h3 className="font-bold text-xl mb-6 flex items-center gap-3 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            <SlidersHorizontal className="w-5 h-5 text-primary" /> 
            Refine Selection
          </h3>

          <div className="space-y-6">
            {/* Subcategories */}
            <div>
              <h4 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-widest px-2">
                Categories
              </h4>
              <div className="space-y-1">
                <button
                  onClick={() => onSelectSubcategory(null)}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-300 flex items-center justify-between group",
                    selectedSubcategory === null
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 font-medium scale-[1.02]"
                      : "hover:bg-muted text-muted-foreground hover:text-foreground hover:translate-x-1"
                  )}
                >
                  All Products
                  {selectedSubcategory === null && <Check className="w-3.5 h-3.5" />}
                </button>
                {subcategories.map((sub, idx) => (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={sub}
                    onClick={() => onSelectSubcategory(sub)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-300 flex items-center justify-between group",
                      selectedSubcategory === sub
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 font-medium scale-[1.02]"
                        : "hover:bg-muted text-muted-foreground hover:text-foreground hover:translate-x-1"
                    )}
                  >
                    {sub}
                    {selectedSubcategory === sub ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="h-px bg-border/50" />

            {/* Age Range */}
            <div>
              <h4 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-widest px-2">
                Age Group
              </h4>
              <div className="flex flex-wrap gap-2">
                {ageRanges.map((age, idx) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    key={age}
                  >
                    <Badge
                      variant={selectedAge === age ? "default" : "outline"}
                      className={cn(
                        "cursor-pointer px-4 py-2 text-sm transition-all duration-300 border-2",
                        selectedAge === age
                          ? "shadow-md scale-105 border-primary"
                          : "hover:border-primary/50 hover:bg-primary/5"
                      )}
                      onClick={() => onSelectAge(selectedAge === age ? null : age)}
                    >
                      {age} Yrs
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
