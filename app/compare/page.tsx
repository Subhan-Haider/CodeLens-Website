'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import CompareExtensions from '@/components/CompareExtensions';

export default function ComparePage() {
    return (
        <div className="min-h-screen bg-white">
            <header className="sticky top-0 z-50 flex h-[72px] items-center border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl sm:px-8">
                <div className="mx-auto flex w-full max-w-6xl items-center gap-3">
                    <Link href="/" aria-label="Back to CodeLens" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100">
                        <ChevronLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex flex-col">
                        <h1 className="text-base font-semibold tracking-tight text-slate-900">Extension comparison</h1>
                        <span className="text-xs text-slate-500">Side-by-side analysis</span>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
                <CompareExtensions />
            </main>
        </div>
    );
}
