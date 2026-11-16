import Link from 'next/link';
import { ArrowRight, Code2, Download, ShieldCheck, Search } from 'lucide-react';

const features = [
    { icon: Code2, title: 'Source code viewer', text: 'Browse files in an extension package with syntax highlighting and file navigation.' },
    { icon: ShieldCheck, title: 'Security analysis', text: 'Review permission requests and code patterns surfaced by the analyzer.' },
    { icon: Download, title: 'Package export', text: 'Download supported extension packages for offline study.' },
];

export default function DocsPage() {
    return <main className="min-h-screen bg-white px-6 pb-24 pt-32 text-slate-900"><div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-3xl"><p className="mb-3 text-sm font-semibold text-indigo-600">CodeLens guide</p><h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Documentation</h1><p className="mt-4 text-lg leading-8 text-slate-600">Learn how to inspect a browser extension package and understand the information CodeLens presents.</p></div>
        <section className="mb-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><h2 className="text-xl font-semibold">Getting started</h2><ol className="mt-6 grid gap-5 sm:grid-cols-2">{['Install CodeLens from your browser extension store.', 'Copy the public store URL of the extension you want to review.', 'Paste the link into the analyzer on the home page.', 'Review its permissions, security findings and source files.'].map((step, i) => <li key={step} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-semibold text-indigo-700">{i + 1}</span><span className="pt-1 text-sm leading-6 text-slate-600">{step}</span></li>)}</ol></section>
        <section className="mb-12"><h2 className="mb-5 text-xl font-semibold">What you can do</h2><div className="grid gap-4 md:grid-cols-3">{features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div></section>
        <section className="mb-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><h2 className="text-xl font-semibold">Privacy and security</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Extension analysis is designed to run locally in your browser. Review each finding in context: automated pattern checks can help focus a review, but they do not replace a complete security assessment.</p><ul className="mt-5 space-y-2 text-sm text-slate-600"><li>• No account is required to use the analyzer.</li><li>• Findings are signals for review, not a guarantee that software is safe or unsafe.</li><li>• Source packages may contain code that should only be run in a controlled environment.</li></ul></section>
        <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"><Search className="h-4 w-4" /> Analyze an extension <ArrowRight className="h-4 w-4" /></Link>
    </div></main>;
}
