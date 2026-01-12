"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    images: string[];
    rating: number;
    isNew?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group relative h-full"
    >
      <Card className="h-full overflow-hidden border-none bg-white dark:bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl">
        <Link href={`/product/${product._id}`} className="block relative aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {product.isNew && (
            <div className="absolute top-3 left-3 z-10">
              <Badge className="bg-blue-600/90 hover:bg-blue-700 backdrop-blur-md text-white border-none px-3 py-1 shadow-lg">New Arrival</Badge>
            </div>
          )}
          
          <div className="absolute top-3 right-3 z-10 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 delay-100">
            <Badge variant="secondary" className="bg-white/90 text-slate-900 backdrop-blur-md shadow-lg gap-1">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> {product.rating}
            </Badge>
          </div>

          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
             <Button className="w-full gap-2 bg-white/90 text-black hover:bg-white backdrop-blur-md shadow-xl border-none">
              <ShoppingCart className="h-4 w-4" />
              Quick Add
            </Button>
          </div>
        </Link>
        
        <CardContent className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{product.category}</p>
          </div>
          <Link href={`/product/${product._id}`}>
            <h3 className="font-bold text-lg leading-snug line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
             <div className="flex flex-col">
                <span className="text-xs text-muted-foreground line-through">₹{(product.price * 1.2).toFixed(0)}</span>
                <span className="text-xl font-black text-foreground">₹{product.price.toLocaleString()}</span>
             </div>
             <motion.button 
                whileTap={{ scale: 0.95 }}
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
             >
                <ShoppingCart className="w-5 h-5" />
             </motion.button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
