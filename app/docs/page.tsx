'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Code2, Download, Layers, LockKeyhole, Rocket, ShieldCheck } from 'lucide-react';
import Footer from '@/components/Footer';

const sections = [
    { id: 'start', title: 'Getting started', short: 'Start', icon: Rocket },
    { id: 'tools', title: 'Analysis tools', short: 'Tools', icon: Layers },
    { id: 'privacy', title: 'Privacy and security', short: 'Privacy', icon: LockKeyhole },
];

const steps = [
    ['Copy a store link', 'Open the extension listing in the Chrome Web Store, Microsoft Edge Add-ons, or Firefox Add-ons and copy its URL.'],
    ['Run the analyzer', 'Paste the link into the field on the CodeLens homepage and select Analyze. You can use the website without installing CodeLens.'],
    ['Review the results', 'Start in Overview. Check the safety score and read each finding, then open Manifest to see which permissions the extension requests.'],
];

const features = [
    { icon: ShieldCheck, title: 'Security analysis', color: 'bg-emerald-50 text-emerald-700', text: 'Read the security summary and check for detected trackers. Export the report as TXT or JSON to share your findings.' },
    { icon: Code2, title: 'Source code viewer', color: 'bg-blue-50 text-blue-600', text: 'Open Files and select a file in the package tree to read its source with syntax highlighting.' },
    { icon: Download, title: 'Package export', color: 'bg-violet-50 text-violet-600', text: 'Download a ZIP for offline review, or save the original package as a CRX for Chrome and Edge or an XPI for Firefox.' },
];

function GuideArtwork() {
    return (
        <svg viewBox="0 0 360 250" aria-hidden="true" className="absolute right-[4%] top-1/2 hidden w-[340px] -translate-y-1/2 md:block">
            <defs>
                <linearGradient id="cover" x2="1" y2="1">
                    <stop stopColor="#78baff" /><stop offset=".54" stopColor="#347aff" /><stop offset="1" stopColor="#1146da" />
                </linearGradient>
                <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#88b7ff" />
                </pattern>
            </defs>
            <rect width="360" height="250" fill="url(#dots)" opacity=".55" />
            <g transform="translate(190 125) rotate(-12) skewX(19)" strokeLinejoin="round">
                {[34, 17, 0].map((y, index) => (
                    <g key={y} transform={`translate(0 ${y - 17})`}>
                        <rect x="-71" y="-74" width="142" height="154" rx="14" fill="#1852dd" />
                        <rect x="-71" y="-79" width="142" height="154" rx="14" fill={index === 2 ? 'url(#cover)' : 'white'} stroke="#abcfff" />
                    </g>
                ))}
                <path d="M-46 -95 V57" stroke="#fff" opacity=".45" strokeWidth="2" />
                <path d="M-5 -56 l-18 13 18 13 M26 -56 l18 13 -18 13 M16 -63 L5 -23 M-22 4 H44 M-22 19 H23" fill="none" stroke="white" strokeLinecap="round" strokeWidth="5" />
            </g>
            <path d="M48 52v18m-9-9h18m239 119v24m-12-12h24" stroke="#548fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
    );
}

export default function DocsPage() {
    const [active, setActive] = useState('start');

    useEffect(() => {
        function updateSection() {
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const current = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160);
            setActive(atEnd ? 'privacy' : current.at(-1)?.id ?? 'start');
        }
        updateSection();
        window.addEventListener('scroll', updateSection, { passive: true });
        window.addEventListener('resize', updateSection);
        return () => {
            window.removeEventListener('scroll', updateSection);
            window.removeEventListener('resize', updateSection);
        };
    }, []);

    return (
        <>
            <main className="mx-auto max-w-7xl px-5 pt-26 pb-24 text-slate-950 sm:px-8">
                <header className="relative overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-br from-[#f7faff] to-[#dcecff] p-7 sm:p-11">
                    <GuideArtwork />
                    <div className="relative md:w-[56%]">
                        <div className="flex items-center gap-2 text-sm font-medium text-blue-700"><BookOpen size={18} /> CodeLens guide</div>
                        <h1 className="mt-4 text-[clamp(2rem,5vw,3.75rem)] leading-tight font-semibold tracking-[-.055em]">Documentation</h1>
                        <p className="mt-3 max-w-lg text-lg leading-7 text-slate-600">Learn how to inspect an extension, understand its permissions, and explore its source code.</p>
                    </div>
                </header>

                <div className="mt-8 grid items-start gap-8 lg:grid-cols-[260px_1fr] lg:gap-16">
                    <aside className="sticky top-[72px] z-10 bg-white py-2 lg:top-24">
                        <h2 className="mb-4 hidden px-4 text-xs font-semibold tracking-widest text-slate-500 uppercase lg:block">On this page</h2>
                        <nav aria-label="On this page" className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
                            {sections.map(({ id, title, short, icon: Icon }) => (
                                <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
                                    className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-1 py-3 max-sm:flex-1 sm:justify-start sm:gap-3 sm:px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 aria-[current=location]:bg-blue-50 aria-[current=location]:text-blue-700">
                                    <Icon size={17} /><span className="sm:hidden">{short}</span><span className="hidden sm:inline">{title}</span>
                                </a>
                            ))}
                        </nav>
                        <div className="mt-6 hidden border-t border-slate-200 pt-6 lg:block">
                            <Link href="/" className="flex items-center justify-between rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-md shadow-blue-100 hover:bg-blue-700">Analyze an extension <ArrowRight size={17} /></Link>
                        </div>
                    </aside>

                    <div className="min-w-0 space-y-10 lg:border-l lg:border-slate-200 lg:pl-12 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-[-.04em] [&_section]:scroll-mt-[145px] lg:[&_section]:scroll-mt-28">
                        <section id="start">
                            <h2>Getting started</h2>
                            <ol className="mt-6">
                                {steps.map(([title, text], i) => (
                                    <li key={title} className="group relative flex gap-5 pb-7 last:pb-0">
                                        <span className="absolute top-10 bottom-1 left-4 border-l border-dashed border-blue-200 group-last:hidden" />
                                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-100">{i + 1}</span>
                                        <div>
                                            <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                                            <p className="mt-1 leading-7 text-slate-600">{text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <Link href="/" className="mt-6 inline-flex items-center gap-2 font-medium text-blue-700 lg:hidden">Analyze an extension <ArrowRight size={17} /></Link>
                        </section>
                        <section id="tools" className="border-t border-slate-200 pt-8">
                            <h2>Analysis tools</h2>
                            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                                {features.map(({ icon: Icon, title, text, color }) => (
                                    <article key={title} className="rounded-2xl border border-slate-200 p-5 shadow-xs">
                                        <span className={`mb-4 grid size-10 place-items-center rounded-xl ${color}`}><Icon size={21} /></span>
                                        <h3 className="font-semibold">{title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                                    </article>
                                ))}
                            </div>
                        </section>
                        <section id="privacy" className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
                            <h2>Privacy and security</h2>
                            <p className="mt-4 leading-7 text-slate-600">CodeLens retrieves packages through its server and analyzes them in your browser. You can run a review without an account.</p>
                            <p className="mt-3 leading-7 text-slate-600">Automated checks can miss issues or flag harmless code. Review findings in context and only run unfamiliar code in a controlled environment.</p>
                            <Link href="/privacy" className="mt-5 inline-flex items-center gap-2 font-medium text-blue-700 hover:underline">Read the privacy policy <ArrowRight size={16} /></Link>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
