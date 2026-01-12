"use client";

import { Navbar } from "@/components/navbar";
import { AgeCard } from "@/components/age-card";
import { ageRanges } from "@/lib/age-ranges";
import { Brain, Hand, ShieldCheck } from "lucide-react";

export default function ShopByAgePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Header Section */}
        <section className="py-16 bg-slate-50 dark:bg-slate-950 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop by Age</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the perfect toys for every developmental stage. We've curated the best products to support your child's growth.
          </p>
        </section>

        {/* Age Range Grid */}
        <section className="py-16 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ageRanges.map((range) => (
              <AgeCard key={range.slug} ageRange={range} />
            ))}
          </div>
        </section>

        {/* Educational/Trust Section */}
        <section className="py-20 bg-white dark:bg-neutral-900">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Right Toy, Right Age</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6 text-blue-600 dark:text-blue-300">
                  <Brain className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Cognitive Development</h3>
                <p className="text-muted-foreground">
                  Toys selected to challenge and stimulate growing minds at every stage.
                </p>
              </div>
              <div className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <div className="h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-6 text-green-600 dark:text-green-300">
                  <Hand className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Motor Skills</h3>
                <p className="text-muted-foreground">
                  Enhance fine and gross motor skills with age-appropriate physical play.
                </p>
              </div>
              <div className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <div className="h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mb-6 text-purple-600 dark:text-purple-300">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Safety First</h3>
                <p className="text-muted-foreground">
                  All products are rigorously tested to meet safety standards for each age group.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
