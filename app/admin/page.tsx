'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    productCount: 0,
    categoryCount: 0,
    lowStockCount: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/admin/stats');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Failed to load stats', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
             <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</h3>
             <div className="mt-2 text-3xl font-bold">${stats.revenue}</div>
             <p className="text-xs text-green-500 mt-1">+0% from last month</p>
          </div>
           <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
             <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Products</h3>
             <div className="mt-2 text-3xl font-bold">{stats.productCount}</div>
             <p className="text-xs text-gray-500 mt-1">Products in catalog</p>
          </div>
           <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
             <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Categories</h3>
             <div className="mt-2 text-3xl font-bold">{stats.categoryCount}</div>
             <p className="text-xs text-gray-500 mt-1">Active categories</p>
          </div>
           <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
             <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Low Stock</h3>
             <div className="mt-2 text-3xl font-bold">{stats.lowStockCount}</div>
             <p className="text-xs text-blue-500 mt-1">Items need restock</p>
          </div>
       </div>

       <div className="grid gap-6 md:grid-cols-2">
         <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <p className="text-gray-500 text-sm">No recent activity.</p>
         </div>
       </div>
    </div>
  )
}
