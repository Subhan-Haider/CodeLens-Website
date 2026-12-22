'use client';

import { useState } from 'react';
import { Menu, X, Github, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navLinks = [
        { name: 'Analyze', href: '/' },
        { name: 'Compare', href: '/compare' },
        { name: 'Docs', href: '/docs' },
    ];

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
            <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
                <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileMenuOpen(false)}>
                    <Image src="/codelens.svg" alt="" width={36} height={36} />
                    <span className="text-[22px] font-semibold tracking-[-.045em] text-slate-950">CodeLens</span>
                </Link>
                <div className="hidden items-center gap-3 md:flex">
                    {navLinks.map((link) => <Link key={link.name} href={link.href} className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${pathname === link.href ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}>{link.name}</Link>)}
                </div>
                <a href="https://github.com/Subhan-Haider/CodeLens-Website" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 md:inline-flex">
                    <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
                <button aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X /> : <Menu />}</button>
            </div>
            {mobileMenuOpen && <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden"><div className="mx-auto flex max-w-7xl flex-col">{navLinks.map((link) => <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">{link.name}</Link>)}<a href="https://github.com/Subhan-Haider/CodeLens-Website" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"><Github className="h-4 w-4" /> GitHub</a></div></div>}
        </nav>
    );
}
