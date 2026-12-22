import { ArrowUpRight, CalendarDays, Check, Copyright, FileText, Scale, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Footer from './Footer';

const pages = {
    privacy: { title: 'Privacy Policy', icon: ShieldCheck, label: 'Privacy' },
    terms: { title: 'Terms of Service', icon: FileText, label: 'Terms' },
    dmca: { title: 'DMCA Takedown', icon: Copyright, label: 'DMCA' },
};

export default function LegalLayout({ page, lastUpdated, children }: {
    page: keyof typeof pages;
    lastUpdated: string;
    children: React.ReactNode;
}) {
    const { title, icon: Icon } = pages[page];
    return (
        <>
            <main className="min-h-svh bg-linear-to-b from-blue-50 via-slate-50 to-white px-4 pt-26 pb-20 text-slate-950 sm:px-8">
                <div className="mx-auto max-w-6xl">
                    <header className="relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-linear-to-br from-white to-blue-100 p-7 sm:p-11">
                        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#a8c9ff_1px,transparent_1px)] bg-size-[18px_18px] mask-linear-to-l mask-linear-from-0% mask-linear-to-70%" />
                        <div aria-hidden="true" className="absolute top-1/2 right-[13%] hidden -translate-y-1/2 rotate-12 sm:block">
                            <div className="absolute inset-0 -translate-x-5 translate-y-1 -rotate-24 rounded-2xl border border-blue-200 bg-white shadow-md" />
                            <div className="relative flex h-36 w-28 flex-col items-center justify-center gap-3 rounded-2xl bg-linear-to-br from-sky-400 via-blue-500 to-blue-700 text-white shadow-xl shadow-blue-700/25 ring-1 ring-white/60">
                                <Icon size={50} strokeWidth={1.65} />
                                <span className="h-1.5 w-16 rounded-full bg-white/70" />
                                <span className="h-1.5 w-10 rounded-full bg-white/50" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-blue-700"><Scale size={18} /> Legal center</div>
                        <h1 className="my-4 text-[clamp(2rem,5vw,3.5rem)] leading-tight font-semibold tracking-[-.05em]">{title}</h1>
                        <p className="flex items-center gap-2 text-sm text-slate-600"><CalendarDays size={16} /> Last updated {lastUpdated}</p>
                    </header>
                    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[260px_1fr]">
                        <aside className="sticky top-[72px] z-10 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs lg:top-24 lg:p-4">
                            <nav aria-label="Legal documents" className="grid grid-cols-3 gap-1 lg:grid-cols-1">
                                {Object.entries(pages).map(([key, { icon: Symbol, title, label }]) => (
                                    <Link key={key} href={`/${key}`} aria-current={page === key ? 'page' : undefined}
                                        className="flex items-center justify-center gap-1.5 rounded-xl py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-700 sm:gap-3 lg:justify-start lg:px-3">
                                        <Symbol size={17} /><span className="sm:hidden">{label}</span><span className="hidden sm:inline">{title}</span>
                                        {page === key && <Check size={16} className="ml-auto hidden lg:block" />}
                                    </Link>
                                ))}
                            </nav>
                            <a href="https://support.subhanh.com/" className="mt-4 hidden items-center justify-between border-t border-slate-100 px-3 pt-4 pb-1 text-sm text-slate-600 hover:text-blue-700 lg:flex">Contact support <ArrowUpRight size={16} /></a>
                        </aside>
                        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white px-5 shadow-xs sm:px-10 [&_section]:py-7 sm:[&_section]:py-9 [&_h2]:mb-3 [&_h2]:flex [&_h2]:items-center [&_h2]:gap-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight sm:[&_h2]:text-2xl [&_p]:leading-7 [&_p]:text-slate-600 [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4">
                            <div className="divide-y divide-slate-100">{children}</div>
                        </article>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
