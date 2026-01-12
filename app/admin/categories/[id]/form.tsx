'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowLeft, Upload, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CategoryFormClient({ id }: { id: string }) {
  const isNew = id === 'new';
  const router = useRouter();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    bannerImage: '',
    subcategories: '',
    skillTags: '',
    ageRanges: '',
  });

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/admin/categories/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setFormData({
            title: data.title,
            slug: data.slug,
            description: data.description,
            bannerImage: data.bannerImage || '',
            subcategories: data.subcategories.join(', '),
            skillTags: data.skillTags.join(', '),
            ageRanges: data.ageRanges.join(', '),
          });
        })
        .finally(() => setLoading(false));
    }
  }, [id, isNew]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const file = e.target.files[0];
    const data = new FormData();
    data.append('file', file);

    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: data });
      const json = await res.json();
      if (json.url) {
        setFormData((prev) => ({ ...prev, bannerImage: json.url }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...formData,
      subcategories: formData.subcategories.split(',').map(s => s.trim()).filter(Boolean),
      skillTags: formData.skillTags.split(',').map(s => s.trim()).filter(Boolean),
      ageRanges: formData.ageRanges.split(',').map(s => s.trim()).filter(Boolean),
    };

    try {
      const url = isNew ? '/api/admin/categories' : `/api/admin/categories/${id}`;
      const method = isNew ? 'POST' : 'PUT';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to save');
      router.push('/admin/categories');
      router.refresh();
    } catch (err) {
      console.error(err);
      alert('Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">{isNew ? 'New Category' : 'Edit Category'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800">
           <div>
             <label className="block text-sm font-medium mb-1">Title</label>
             <input
               name="title"
               value={formData.title}
               onChange={handleChange}
               required
               className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
             />
           </div>
           <div>
             <label className="block text-sm font-medium mb-1">Slug</label>
             <input
               name="slug"
               value={formData.slug}
               onChange={handleChange}
               required
               className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700 font-mono text-sm"
             />
           </div>
           <div>
             <label className="block text-sm font-medium mb-1">Description</label>
             <textarea
               name="description"
               value={formData.description}
               onChange={handleChange}
               rows={3}
               className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
             />
           </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800">
           <h3 className="text-sm font-medium mb-4">Metadata & Filters</h3>
           <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium mb-1">Subcategories (Comma separated)</label>
               <input
                 name="subcategories"
                 value={formData.subcategories}
                 onChange={handleChange}
                 className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                 placeholder="e.g. Marvel, DC, Anime"
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">Skill Tags (Comma separated)</label>
               <input
                 name="skillTags"
                 value={formData.skillTags}
                 onChange={handleChange}
                 className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                 placeholder="e.g. Motor Skills, Creativity"
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">Age Ranges (Comma separated)</label>
               <input
                 name="ageRanges"
                 value={formData.ageRanges}
                 onChange={handleChange}
                 className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700"
                 placeholder="e.g. 3-5, 6-8, 9-12"
               />
             </div>
           </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800">
           <h3 className="text-sm font-medium mb-4">Banner Image</h3>
           <div className="flex items-start gap-6">
              {formData.bannerImage ? (
                <div className="relative w-40 h-24 rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-700">
                  <Image src={formData.bannerImage} alt="Banner" fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({...p, bannerImage: ''}))}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full"
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : (
                <div className="w-40 h-24 bg-gray-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center border border-dashed border-gray-300 dark:border-zinc-700">
                  <ImageIcon size={24} className="text-gray-400" />
                </div>
              )}
              <div className="flex-1">
                 <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                   <Upload size={16} />
                   <span className="text-sm">Upload New Banner</span>
                   <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                 </label>
                 <p className="text-xs text-gray-500 mt-2">Recommended size: 1200x400px</p>
              </div>
           </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {saving ? 'Saving...' : 'Save Category'}
          </button>
        </div>
      </form>
    </div>
  );
}
