'use client';

import { Shield, Lock, Globe, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function LegalPage({ title, lastUpdated, children }: { title: string, lastUpdated: string, children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
            <main className="mx-auto max-w-4xl px-6 py-32">
                <div className="mb-12">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
                        <Globe className="w-3 h-3" /> Global Compliance
                    </div>
                    <h1 className="mb-4 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl">{title}</h1>
                    <p className="text-sm text-slate-500">Last updated {lastUpdated}</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm prose prose-slate max-w-none sm:p-10">
                    {children}
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200">
                        <Shield className="mb-4 h-6 w-6 text-indigo-600" />
                        <h4 className="mb-2 font-semibold text-slate-900">Privacy</h4>
                        <p className="text-sm leading-6 text-slate-600">We do not store extension source code permanently.</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200">
                        <Lock className="mb-4 h-6 w-6 text-indigo-600" />
                        <h4 className="mb-2 font-semibold text-slate-900">Security</h4>
                        <p className="text-sm leading-6 text-slate-600">All analysis occurs in an isolated, encrypted sandbox.</p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200">
                        <AlertCircle className="mb-4 h-6 w-6 text-indigo-600" />
                        <h4 className="mb-2 font-semibold text-slate-900">Reporting</h4>
                        <p className="text-sm leading-6 text-slate-600">Issues found? Contact our security response team.</p>
                    </div>
                </div>

                <div className="mt-32 text-center border-t border-border pt-20">
                    <p className="text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.5em] mb-8">© 2026 CodeLens Security. All Rights Reserved.</p>
                    <div className="flex justify-center gap-10">
                        <Link href="/terms" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Terms</Link>
                        <Link href="/privacy" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary">Privacy</Link>
                        <Link href="/dmca" className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary">DMCA</Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
