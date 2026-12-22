'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftRight, ArrowUpRight, Columns2, Eye, Link2, Loader2, Lock, Plus, Puzzle, ShieldCheck, X } from 'lucide-react';
import { fetchExtensionData } from '@/app/actions/analyzer';
import { detectStore } from '@/lib/extension-utils';
import { performSecurityAudit, processExtensionBuffer, resolveExtensionName } from '@/lib/analysis-engine';
import { extensionIcons } from '@/lib/extension-icons';

interface ComparisonData {
    id: string;
    name: string;
    version: string;
    store: string;
    url: string;
    icons: string[];
    score: number;
    permissions: number;
    trackers: number;
}

function Logo({ icons }: { icons: string[] }) {
    const [i, setIndex] = useState(0);
    return (
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-blue-600 shadow-xs">
            {icons[i] ? <Image unoptimized src={icons[i]} alt="" width={32} height={32} className="size-8 object-contain" onError={() => setIndex(i + 1)} /> : <Puzzle size={22} />}
        </span>
    );
}

const metrics = [
    { label: 'Safety score', icon: ShieldCheck },
    { label: 'Permissions', icon: Lock },
    { label: 'Trackers', icon: Eye },
];

export default function CompareExtensions() {
    const [extensions, setExtensions] = useState<ComparisonData[]>([]);
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function addExtension(event: FormEvent) {
        event.preventDefault();
        if (busy) return;
        const info = detectStore(input);
        if (!info?.store || info.store === 'opera') {
            setError('Enter a Chrome, Edge, or Firefox extension store link.');
            return;
        }
        const id = info.store + '/' + info.id;
        if (extensions.some(item => item.id === id)) {
            setError('This extension is already in the comparison.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            const result = await fetchExtensionData(info.url);
            if (!result.buffer) throw new Error(result.error || 'Could not retrieve the package.');
            const files = await processExtensionBuffer(result.buffer);
            const manifest = JSON.parse(files.find(file => file.path === 'manifest.json')?.content ?? 'null');
            if (!manifest || typeof manifest !== 'object') throw new Error('No extension manifest found.');
            const audit = performSecurityAudit(files);
            const sensitivity = Number.parseInt(localStorage.getItem('cl-depth') || '50', 10);
            const risk = Math.round(audit.riskScore * (Number.isFinite(sensitivity) ? sensitivity / 50 : 1));
            const item = {
                id, store: info.store, url: info.url,
                name: String(resolveExtensionName(manifest, files)),
                version: String(manifest.version ?? ''),
                icons: extensionIcons(manifest, files),
                score: Math.max(0, 100 - risk),
                permissions: (manifest.permissions || manifest.host_permissions || []).length,
                trackers: audit.trackers.length,
            };
            setExtensions(previous => [...previous, item]);
            setInput('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not analyze this extension.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl">
            <section className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-br from-white via-[#f5f9ff] to-[#dfecff] p-6 shadow-xs sm:p-10">
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#afceff_1px,transparent_1px)] bg-size-[17px_17px] mask-linear-to-l mask-linear-from-0% mask-linear-to-60%" />
                <div aria-hidden="true" className="absolute top-9 right-[7%] hidden items-center lg:flex">
                    {[ShieldCheck, Lock].map((Icon, i) => (
                        <div key={i} className={`grid h-28 w-24 place-items-center rounded-2xl border border-white bg-white/90 py-4 shadow-lg shadow-blue-900/10 ${i ? 'rotate-12 text-violet-500' : '-rotate-12 text-blue-600'}`}>
                            <Icon size={32} />
                            <span className="h-1.5 w-12 rounded-full bg-current opacity-25" />
                            <span className="h-1.5 w-8 rounded-full bg-current opacity-15" />
                        </div>
                    ))}
                    <span className="absolute left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-blue-600 text-white shadow-md ring-4 ring-white"><ArrowLeftRight size={21} /></span>
                </div>
                <h1 className="text-4xl font-semibold tracking-[-.05em] sm:text-5xl">Compare <span className="text-blue-600">extensions</span></h1>
                <p className="mt-3 max-w-xl text-lg leading-7 text-slate-600">Compare safety scores, permissions, and trackers side by side.</p>
                <form onSubmit={addExtension} className="mt-8 flex flex-col gap-2 rounded-2xl border border-blue-200 bg-white p-2 shadow-lg shadow-blue-900/5 focus-within:ring-4 focus-within:ring-blue-100 sm:flex-row">
                    <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3">
                        <Link2 className="shrink-0 text-slate-400" size={21} />
                        <input type="text" inputMode="url" aria-label="Extension store URL" readOnly={busy} value={input} onChange={e => { setInput(e.target.value); setError(''); }}
                            placeholder="Paste an extension store URL…" className="min-w-0 flex-1 outline-none placeholder:text-slate-400" />
                    </label>
                    <button disabled={busy} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-b from-blue-500 to-blue-600 px-6 py-3 font-medium text-white shadow-md shadow-blue-600/15 hover:brightness-95 disabled:cursor-wait">
                        {busy ? <><Loader2 size={19} className="animate-spin" />Analyzing…</> : <><Plus size={19} />Add to compare</>}
                    </button>
                </form>
                {error && <p role="alert" className="mt-3 text-sm break-words text-rose-700">{error}</p>}
            </section>
            <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
                <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
                    <Columns2 size={21} className="text-blue-600" />
                    <h2 className="text-xl font-semibold tracking-tight">Comparison</h2>
                    <span aria-live="polite" className="rounded-lg bg-blue-50 px-2.5 py-1 text-sm font-medium text-blue-700">{extensions.length}</span>
                </div>
                <div className="hidden grid-cols-[2fr_repeat(3,1fr)_44px] items-center gap-3 bg-slate-50 px-7 py-4 text-sm font-medium text-slate-600 md:grid">
                    Extension
                    {metrics.map(({ label, icon: Icon }) => <span key={label} className="flex items-center justify-center gap-2"><Icon size={16} />{label}</span>)}
                </div>
                {!extensions.length && (
                    <div className="px-5 py-14 text-center">
                        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Puzzle size={26} /></span>
                        <h3 className="mt-5 text-lg font-semibold">Add your first extension</h3>
                        <p className="mt-1 text-sm text-slate-500">Paste a link from Chrome Web Store, Microsoft Edge Add-ons, or Firefox Add-ons.</p>
                    </div>
                )}
                {extensions.map(item => (
                    <article key={item.id} className="grid grid-cols-3 items-center gap-y-5 border-t border-slate-100 p-5 text-center md:grid-cols-[2fr_repeat(3,1fr)_44px] md:gap-3 md:px-7">
                        <Link href={`/analyze?url=${encodeURIComponent(item.url)}`} className="col-span-3 col-start-1 row-start-1 mr-11 flex min-w-0 items-center gap-3 text-left hover:text-blue-700 md:col-span-1 md:mr-0">
                            <Logo icons={item.icons} />
                            <div className="min-w-0">
                                <h3 className="flex items-center gap-1 font-semibold break-words"><span className="min-w-0">{item.name}</span><ArrowUpRight size={15} className="shrink-0 text-slate-400" /></h3>
                                <span className="text-sm break-all text-slate-500 capitalize">{item.store} · v{item.version}</span>
                            </div>
                        </Link>
                        {metrics.map(({ label }, i) => (
                            <div key={label} className="text-lg font-semibold tabular-nums">
                                <span className="mb-2 block text-xs font-normal text-slate-500 md:sr-only">{label}</span>
                                {i === 0 ? <span className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-base ${item.score < 50 ? 'bg-rose-50 text-rose-700' : item.score < 80 ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-700'}`}>{item.score}<small className="font-normal">/100</small></span>
                                    : i === 1 ? item.permissions : item.trackers}
                            </div>
                        ))}
                        <button aria-label={`Remove ${item.name}`} onClick={() => { setExtensions(list => list.filter(row => row.id !== item.id)); setError(''); }}
                            className="col-start-3 row-start-1 cursor-pointer justify-self-end rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 md:col-start-5"><X size={19} /></button>
                    </article>
                ))}
                {extensions.length === 1 && <p className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-sm text-slate-600">Add another extension above to compare results.</p>}
            </section>
        </div>
    );
}
