"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    title: "Action Figures",
    image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=800&q=80",
    href: "/category/action-figures",
  },
  {
    title: "Soft Toys",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80",
    href: "/category/soft-toys",
  },
  {
    title: "Educational",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    href: "/category/educational",
  },
  {
    title: "Cars & Trucks",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=800&q=80",
    href: "/category/cars-trucks",
  },
  {
    title: "Outdoor Toys",
    image: "https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=800&q=80",
    href: "/category/outdoor",
  },
  {
    title: "Baby Toys",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80",
    href: "/category/baby",
  },
  {
    title: "Puzzles",
    image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?w=800&q=80",
    href: "/category/puzzles",
  },
  {
    title: "Arts & Crafts",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    href: "/category/arts-crafts",
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-800 dark:text-neutral-100">
            Shop by Category
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Find the perfect toy for every interest and age group.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 text-center relative z-10">
                <h3 className="font-semibold text-lg text-neutral-800 dark:text-neutral-200 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
