'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';
import { detectStore } from '@/lib/extension-utils';

export default function SearchBar() {
    const router = useRouter();
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!url.trim()) {
            setError('Please enter a valid URL.');
            return;
        }

        setLoading(true);

        // Small timeout to allow state to update
        setTimeout(() => {
            const info = detectStore(url);
            if (!info) {
                setError('Invalid or unsupported store URL. Please use Chrome, Edge, or Firefox Web Store links.');
                setLoading(false);
                return;
            }

            router.push(`/analyze?url=${encodeURIComponent(info.url)}`);
        }, 100);
    };

    return (
        <div className="w-full relative">
            <form onSubmit={handleAnalyze} className="flex flex-col gap-2 sm:flex-row">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste a Chrome, Edge or Firefox extension link"
                        className={`w-full border-2 ${error ? 'border-red-400 ring-2 ring-red-100' : 'border-indigo-200 shadow-sm hover:border-indigo-300'} rounded-xl bg-white pl-12 pr-4 py-4 text-base text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15`}
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-4 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 active:scale-[.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-sm min-w-[145px]"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Analysis...</span>
                        </>
                    ) : 'Analyze Now'}
                </button>
            </form>

            {error && (
                <div className="absolute top-full left-0 right-0 mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-semibold flex items-center justify-center shadow-sm animate-in fade-in slide-in-from-top-2 z-20">
                    <span className="mr-2">⚠️</span> {error}
                </div>
            )}
        </div>
    );
}
