'use client';

import { useState } from 'react';
import { Loader2, AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

interface Issue {
  type: 'warning' | 'error' | 'info';
  entity: string;
  name: string;
  id: string;
  message: string;
}

interface Report {
  timestamp: string;
  totalProducts: number;
  totalCategories: number;
  issues: Issue[];
}

export default function SiteScanPage() {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);

  const runScan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/scan');
      const data = await res.json();
      setReport(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="text-red-500" />;
      case 'warning': return <AlertTriangle className="text-yellow-500" />;
      default: return <Info className="text-blue-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Site Scan</h2>
           <p className="text-sm text-gray-500 mt-1">Health check for your content</p>
        </div>
        <button
          onClick={runScan}
          disabled={loading}
          className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
        >
          {loading && <Loader2 className="animate-spin w-4 h-4" />}
          {loading ? 'Scanning...' : 'Run Scan'}
        </button>
      </div>

      {report && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="grid grid-cols-3 gap-4">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 text-center">
                 <div className="text-3xl font-bold">{report.totalProducts}</div>
                 <div className="text-gray-500 text-sm">Products Scanned</div>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 text-center">
                 <div className="text-3xl font-bold">{report.totalCategories}</div>
                 <div className="text-gray-500 text-sm">Categories Scanned</div>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 text-center">
                 <div className={`text-3xl font-bold ${report.issues.length > 0 ? 'text-yellow-500' : 'text-green-500'}`}>
                   {report.issues.length}
                 </div>
                 <div className="text-gray-500 text-sm">Issues Found</div>
              </div>
           </div>

           <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
              <div className="p-4 bg-gray-50 dark:bg-zinc-800/50 border-b border-gray-200 dark:border-zinc-800">
                 <h3 className="font-semibold">Scan Report Details</h3>
              </div>
              {report.issues.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center gap-4 text-green-500">
                   <CheckCircle className="w-12 h-12" />
                   <p className="font-medium text-lg">No issues found! Your site is healthy.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200 dark:divide-zinc-800">
                   {report.issues.map((issue, i) => (
                     <div key={i} className="p-4 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                        {getIcon(issue.type)}
                        <div className="flex-1">
                           <div className="flex items-center gap-2">
                              <span className="font-semibold text-gray-900 dark:text-white">{issue.entity}: {issue.name}</span>
                              <span className="text-xs font-mono text-gray-400">({issue.id})</span>
                           </div>
                           <p className="text-sm text-gray-600 dark:text-gray-300">{issue.message}</p>
                        </div>
                     </div>
                   ))}
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
}
