'use client';

import Link from 'next/link';
import { FloatingNav } from '@/components/ui/floating-navbar';
import { Button } from '@/components/ui/button';
import { ShoppingBag, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ModeToggle } from '@/components/mode-toggle';

export function Navbar() {
  const { user, logout } = useAuth();

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Shop All", link: "/products" },
    { 
      name: "Categories", 
      link: "#",
      dropdown: [
        { name: "Action Figures", link: "/category/action-figures" },
        { name: "Soft Toys", link: "/category/soft-toys" },
        { name: "Educational", link: "/category/educational" },
        { name: "Cars & Trucks", link: "/category/cars-trucks" },
        { name: "Outdoor Toys", link: "/category/outdoor" },
        { name: "Baby Toys", link: "/category/baby" },
        { name: "Puzzles", link: "/category/puzzles" },
        { name: "Arts & Crafts", link: "/category/arts-crafts" },
      ]
    },
    { 
      name: "Shop by Age", 
      link: "/shop-by-age",
      dropdown: [
        { name: "0-2 Years (Babies)", link: "/shop-by-age/0-2-years" },
        { name: "3-5 Years (Early Learners)", link: "/shop-by-age/3-5-years" },
        { name: "6-8 Years (Young Kids)", link: "/shop-by-age/6-8-years" },
        { name: "9-12 Years (Tweens)", link: "/shop-by-age/9-12-years" },
        { name: "13+ Years (Teens)", link: "/shop-by-age/13-plus-years" },
      ]
    },
    { name: "New Arrivals 🔥", link: "/new-arrivals" },
    { name: "About", link: "/about" },
  ];

  return (
    <div className="relative w-full">
      <FloatingNav navItems={navItems} className="justify-between min-w-[300px] md:min-w-[600px]">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative h-8 w-8 rounded-full" asChild>
            <Link href="/cart">
              <ShoppingBag className="h-4 w-4" />
              <span className="sr-only">Cart</span>
            </Link>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full p-0">
                  <Avatar className="h-8 w-8">
                    {user.image ? (
                      <AvatarImage src={user.image} alt={user.name} />
                    ) : (
                      <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                    )}
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders">My Orders</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" asChild className="rounded-full px-4">
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild className="rounded-full px-4 bg-black text-white dark:bg-white dark:text-black">
                <Link href="/register">Sign up</Link>
              </Button>
            </div>
          )}
          <ModeToggle />
        </div>
      </FloatingNav>
    </div>
  );
}
