'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link2, ArrowRight, Loader2 } from 'lucide-react';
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
        <div className="mx-auto mt-9 max-w-[696px]">
            <form onSubmit={handleAnalyze}>
                <Link2 aria-hidden="true" className="ml-4 shrink-0 text-slate-400" size={23} />
                <input
                    aria-label="Extension store URL"
                    aria-invalid={!!error}
                    value={url}
                    onChange={(e) => { setUrl(e.target.value); setError(null); }}
                    placeholder="Paste an extension store URL..."
                    className="min-w-0 flex-1 px-3 text-base text-slate-900 outline-none placeholder:text-slate-400"
                />
                <button disabled={loading} type="submit">
                    {loading ? <><Loader2 size={18} className="animate-spin" /> Analyzing…</> : <>Analyze <ArrowRight size={18} /></>}
                </button>
            </form>
            {error && <div role="alert" className="mt-3 text-sm text-red-700">{error}</div>}
        </div>
    );
}
