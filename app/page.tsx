import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, TrendingUp } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { FeaturedCategories } from '@/components/featured-categories';
import { BestSellers } from '@/components/best-sellers';

export default function Home() {
  // Dummy data for featured products
  const featuredProducts = [
    {
      id: '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    },
    {
      id: '2',
      name: 'Ergonomic Office Chair',
      price: 199.50,
      category: 'Furniture',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80',
    },
    {
      id: '3',
      name: 'Smart Fitness Watch',
      price: 149.00,
      category: 'Wearables',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    },
    {
      id: '4',
      name: 'Minimalist Backpack',
      price: 89.99,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Featured Categories */}
        <FeaturedCategories />

        {/* Best Sellers */}
        <BestSellers />

        {/* Featured Products */}
        <section className="py-16 bg-slate-50 dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Products</h2>
                <p className="text-muted-foreground">Hand-picked items just for you.</p>
              </div>
              <Button variant="ghost" className="hidden sm:flex">
                See all <TrendingUp className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-white/90 text-slate-900 hover:bg-white">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> 4.8
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="p-4 pb-0">
                    <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                    <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-2">
                    <p className="font-bold text-xl">${product.price}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Wevnine Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}