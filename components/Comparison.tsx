import { Archive, ScanSearch, FileCode2 } from 'lucide-react';

export default function Comparison() {
    const steps = [
        { icon: Archive, title: 'Start with the package', text: 'Load an extension package from a supported browser store.' },
        { icon: ScanSearch, title: 'Review the findings', text: 'See permissions and security signals in one organized view.' },
        { icon: FileCode2, title: 'Explore the source', text: 'Open files and inspect the code behind the extension.' },
    ];
    return <section className="border-y border-slate-100 bg-white px-6 py-24 sm:py-28"><div className="mx-auto max-w-6xl"><div className="mb-10 max-w-2xl"><p className="mb-3 text-sm font-semibold text-indigo-600">From download to understanding</p><h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">A clearer way to inspect.</h2><p className="mt-4 text-base leading-7 text-slate-600">Follow the details from the extension package through to its source files.</p></div><div className="grid gap-4 md:grid-cols-3">{steps.map(({ icon: Icon, title, text }, i) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><div className="mb-7 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span><span className="text-sm font-medium text-slate-400">0{i + 1}</span></div><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div></div></section>;
}
