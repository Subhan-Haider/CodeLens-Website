import { Code2, GraduationCap, SearchCheck, ShieldCheck } from 'lucide-react';

const useCases = [
    { icon: SearchCheck, title: 'Security researchers', text: 'Investigate permissions, risky code patterns and extension behavior.' },
    { icon: Code2, title: 'Developers', text: 'Learn from real packages and understand how browser extensions are built.' },
    { icon: ShieldCheck, title: 'Privacy advocates', text: 'See what an extension can access before recommending it to others.' },
    { icon: GraduationCap, title: 'Students and educators', text: 'Use real extension packages to teach secure browser development.' },
];

export default function UseCases() {
    return <section className="bg-white px-6 py-24 sm:py-28"><div className="mx-auto max-w-6xl"><div className="mb-12 max-w-2xl"><p className="mb-3 text-sm font-semibold text-indigo-600">Built for careful browsing</p><h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Useful wherever trust matters.</h2></div><div className="grid gap-4 sm:grid-cols-2">{useCases.map(({ icon: Icon, title, text }) => <article key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span><div><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div></article>)}</div></div></section>;
}
