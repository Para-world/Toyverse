import React from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="h-[40rem] w-full rounded-md flex md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      <div className="p-4 max-w-7xl  mx-auto relative z-10  w-full pt-20 md:pt-0">
        <h1 className="text-4xl md:text-7xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
          Elevate Your <br /> Lifestyle.
        </h1>
        <div className="mt-4 font-normal text-base text-neutral-300 max-w-lg text-center mx-auto">
          <TextGenerateEffect
            words="Discover our curated collection of premium products designed to enhance your daily life. Quality meets aesthetics."
            className="text-center text-base md:text-lg font-normal text-neutral-300"
          />
        </div>
        <div className="flex justify-center gap-4 mt-8">
          <Button
            size="lg"
            className="bg-white text-black hover:bg-neutral-200 transition-colors"
          >
            Shop Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-transparent text-white border-white hover:bg-white/10"
          >
            View Collections
          </Button>
        </div>
      </div>
    </div>
  );
}
