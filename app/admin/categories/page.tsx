'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface Category {
  _id: string;
  title: string;
  slug: string;
  bannerImage: string;
  subcategories: string[];
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const res = await fetch('/api/admin/categories');
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure? This will delete the category.')) return;
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setCategories(categories.filter((c) => c._id !== id));
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  if (loading) return <div className="p-12 text-center"><Loader2 className="animate-spin inline" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Categories</h2>
          <p className="text-sm text-gray-500 mt-1">Manage product categories structure</p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          Add Category
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category._id} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden group">
             <div className="relative h-40 bg-gray-100 dark:bg-zinc-800">
                {category.bannerImage ? (
                  <Image src={category.bannerImage} alt={category.title} fill className="object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <ImageIcon className="h-8 w-8 text-gray-300" />
                  </div>
                )}
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Link href={`/admin/categories/${category._id}`} className="p-2 bg-white/90 dark:bg-black/90 rounded-full hover:text-blue-500 shadow-sm backdrop-blur">
                     <Edit size={16} />
                   </Link>
                   <button onClick={() => handleDelete(category._id)} className="p-2 bg-white/90 dark:bg-black/90 rounded-full hover:text-red-500 shadow-sm backdrop-blur">
                     <Trash2 size={16} />
                   </button>
                </div>
             </div>
             <div className="p-4">
               <h3 className="font-semibold text-lg">{category.title}</h3>
               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">/{category.slug}</p>
               <div className="mt-4 flex flex-wrap gap-2">
                 {category.subcategories.slice(0, 3).map((sub, i) => (
                   <span key={i} className="text-xs bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded-md text-gray-600 dark:text-gray-300">
                     {sub}
                   </span>
                 ))}
                 {category.subcategories.length > 3 && (
                   <span className="text-xs text-gray-400 px-2 py-1">+{category.subcategories.length - 3}</span>
                 )}
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
