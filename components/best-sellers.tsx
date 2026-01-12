"use client";

import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import Link from "next/link";

export function BestSellers() {
  return (
    <div className="py-20 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-100 mb-4">
            Best Sellers
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Our most popular toys that kids (and adults) absolutely love.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((item, idx) => (
            <CardContainer key={idx} className="inter-var w-full h-full" containerClassName="py-0">
              <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-auto rounded-xl p-6 border">
                <CardItem
                  translateZ="50"
                  className="text-xl font-bold text-neutral-600 dark:text-white"
                >
                  {item.title}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300 line-clamp-2"
                >
                  {item.description}
                </CardItem>
                <CardItem translateZ="100" className="w-full mt-4">
                  <div className="relative w-full aspect-square overflow-hidden rounded-xl group-hover/card:shadow-xl">
                    <Image
                      src={item.image}
                      height="1000"
                      width="1000"
                      className="h-full w-full object-cover rounded-xl"
                      alt={item.title}
                    />
                  </div>
                </CardItem>
                <div className="flex justify-between items-center mt-6">
                  <CardItem
                    translateZ={20}
                    as={Link}
                    href={item.link}
                    target="__blank"
                    className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
                  >
                    View Details →
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    as="button"
                    className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                  >
                    {item.price}
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </div>
  );
}

const projects = [
  {
    title: "LEGO Technic Ferrari",
    description:
      "Build your own Ferrari Daytona SP3 with this authentic LEGO Technic set.",
    link: "/product/lego-ferrari",
    image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=800&q=80",
    price: "₹34,999",
  },
  {
    title: "Barbie Dreamhouse",
    description:
      "The ultimate dollhouse experience with 3 stories, 8 rooms, and a pool.",
    link: "/product/barbie-dreamhouse",
    image: "https://plus.unsplash.com/premium_photo-1683309842421-bfc1d6ca0a33?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9sbGhvdXNlfGVufDB8fDB8fHww",
    price: "₹12,499",
  },
  {
    title: "Hot Wheels Track Set",
    description:
      "Massive loop track set with motorized booster for endless racing action.",
    link: "/product/hot-wheels-track",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80",
    price: "₹4,999",
  },
  {
    title: "Nerf Elite 2.0",
    description:
      "Motorized blaster with 20-dart drum and 40 official Nerf Elite darts.",
    link: "/product/nerf-elite",
    image: "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=800&q=80",
    price: "₹2,999",
  },
  {
    title: "Plush Teddy Bear",
    description:
      "Giant 4-foot teddy bear made with ultra-soft premium plush material.",
    link: "/product/teddy-bear",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80",
    price: "₹1,999",
  },
  {
    title: "RC Monster Truck",
    description:
      "High-speed 4WD remote control monster truck. Waterproof and ready for any terrain.",
    link: "/product/rc-truck",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=800&q=80",
    price: "₹3,499",
  },
  {
    title: "Monopoly Classic",
    description:
      "The fast-dealing property trading game. Buy, sell, and dream your way to riches.",
    link: "/product/monopoly",
    image: "https://images.unsplash.com/photo-1611371805429-840ca05e2b92?w=800&q=80",
    price: "₹999",
  },
  {
    title: "Play-Doh Kitchen",
    description:
      "Create amazing Play-Doh foods with this super chef kitchen set.",
    link: "/product/play-doh",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    price: "₹1,499",
  },
];
