"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AgeRange } from "@/lib/age-ranges";

interface AgeCardProps {
  ageRange: AgeRange;
}

export function AgeCard({ ageRange }: AgeCardProps) {
  return (
    <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={ageRange.image}
          alt={ageRange.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-2xl font-bold mb-1">{ageRange.title}</h3>
          <p className="text-sm text-white/90 line-clamp-1 mb-3">
            {ageRange.description}
          </p>
          <Button asChild variant="secondary" size="sm" className="w-full sm:w-auto">
            <Link href={`/shop-by-age/${ageRange.slug}`}>Shop Now</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
