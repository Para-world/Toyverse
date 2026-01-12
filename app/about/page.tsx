"use client";

import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  ShieldCheck,
  Leaf,
  Brain,
  Heart,
  Truck,
  RotateCcw,
  Star,
  Users,
  Award,
  MapPin,
  Mail,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* 1. Hero Section */}
        <section className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=80"
            alt="Happy kids playing"
            fill
            className="object-cover opacity-30 dark:opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Crafting joyful experiences through thoughtful, safe, and high-quality toys.
            </p>
          </div>
        </section>

        {/* 2. Brand Story */}
        <section className="py-20 container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We started this store with a simple mission: to bring high-quality, safe, and educational toys to every child. As parents ourselves, we struggled to find toys that were not only fun but also contributed to a child's development without compromising on safety.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe playtime should inspire creativity, curiosity, and imagination. That's why we carefully curate every product in our store, ensuring it meets our strict standards for quality and play value.
              </p>
            </div>
            <div className="flex-1 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80"
                alt="Child playing with toys"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 3. Mission & Values */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Mission & Values</h2>
              <p className="text-muted-foreground">
                We are driven by a set of core values that guide everything we do, from product selection to customer service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Safety First",
                  desc: "All toys are rigorously tested & certified safe.",
                  color: "text-blue-500",
                },
                {
                  icon: Leaf,
                  title: "Eco-Friendly",
                  desc: "Sustainable materials and packaging whenever possible.",
                  color: "text-green-500",
                },
                {
                  icon: Brain,
                  title: "Educational",
                  desc: "Toys designed to foster learning and development.",
                  color: "text-purple-500",
                },
                {
                  icon: Heart,
                  title: "Affordable Quality",
                  desc: "Premium toys at fair prices for every family.",
                  color: "text-red-500",
                },
              ].map((item, idx) => (
                <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6 text-center">
                    <div className={`mx-auto w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4 shadow-sm ${item.color}`}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="py-20 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
               <Image
                src="https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=800&q=80"
                alt="Quality toys"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl font-bold">Why Families Choose Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Truck, text: "Fast & Reliable Delivery" },
                  { icon: RotateCcw, text: "Hassle-free Returns" },
                  { icon: Award, text: "Verified Suppliers" },
                  { icon: CheckCircle, text: "Parent-Approved Picks" },
                  { icon: Star, text: "Best Quality Guarantee" },
                  { icon: Users, text: "Great Customer Support" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Safety & Quality Assurance */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Safety is Our Priority</h2>
            <p className="text-xl max-w-3xl mx-auto mb-12 opacity-90">
              We take safety seriously. Every product in our store undergoes rigorous testing to meet international safety standards (ASTM, CE, ISI). We ensure non-toxic paints, BPA-free plastics, and age-appropriate designs.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {["Non-Toxic", "BPA Free", "Safety Tested", "Eco Friendly"].map((badge) => (
                <div key={badge} className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 font-semibold">
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Journey Timeline */}
        <section className="py-20 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Our Journey</h2>
          <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {[
              { year: "2022", title: "Idea Born", desc: "The concept of a safe, curated toy store was conceived." },
              { year: "2023", title: "First 100 Customers", desc: "We launched and served our first happy families." },
              { year: "2024", title: "Expansion", desc: "Grew to 50+ categories and partnered with top brands." },
              { year: "2025", title: "Premium Collections", desc: "Introducing exclusive and premium toy lines." },
            ].map((item, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-primary text-slate-500 group-[.is-active]:text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className="w-3 h-3 bg-current rounded-full" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-4 rounded-xl border shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-slate-900 dark:text-slate-200">{item.title}</div>
                    <time className="font-caveat font-medium text-primary">{item.year}</time>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Team Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Meet the Team</h2>
            <div className="flex justify-center">
               <div className="max-w-xs bg-card rounded-xl overflow-hidden shadow-lg border">
                  <div className="h-64 relative">
                    <Image 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" 
                      alt="Founder" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">Arjun Mehta</h3>
                    <p className="text-primary font-medium mb-4">Founder & CEO</p>
                    <p className="text-sm text-muted-foreground">
                      Passionate about child development and creating safe play environments.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 8. Reviews Highlight */}
        <section className="py-20 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Parents Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Anjali P.", text: "The quality of toys is unmatched. My kids love them!", rating: 5 },
              { name: "Rahul S.", text: "Fast delivery and excellent customer service. Highly recommend.", rating: 5 },
              { name: "Sneha K.", text: "Finally a store that cares about safety. Peace of mind for parents.", rating: 5 },
            ].map((review, idx) => (
              <Card key={idx} className="bg-card border-none shadow-md">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4 text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="fill-current w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{review.text}"</p>
                  <p className="font-bold">{review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 9. Contact Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                <p className="text-muted-foreground mb-8">
                  Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">support@wevnine.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Support Hours</h3>
                      <p className="text-muted-foreground">Mon - Fri, 9am - 6pm</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Location</h3>
                      <p className="text-muted-foreground">123 Toy Street, Fun City</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                        <Input id="name" placeholder="Your name" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <Input id="email" type="email" placeholder="Your email" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                      <Input id="subject" placeholder="How can we help?" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">Message</label>
                      <Textarea id="message" placeholder="Your message..." className="min-h-[150px]" />
                    </div>
                    <Button type="submit" className="w-full">Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
