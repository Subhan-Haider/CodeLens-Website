import { Code2, LockKeyhole, ShieldCheck } from 'lucide-react';

const features = [
    { icon: ShieldCheck, title: 'Review permissions', description: 'See what access an extension requests.' },
    { icon: Code2, title: 'Inspect source files', description: 'Browse the package code in your browser.' },
    { icon: LockKeyhole, title: 'Keep analysis local', description: 'Review packages on your device.' },
];

export default function Features() {
    return (
        <section id="features" className="border-y border-slate-100 bg-white px-6 py-12 sm:py-16">
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3 sm:gap-6">
                {features.map(({ icon: Icon, title, description }) => (
                    <div key={title} className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Icon className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-semibold text-slate-900">{title}</span><span className="mt-1 block text-sm leading-5 text-slate-500">{description}</span></span>
                    </div>
                ))}
            </div>
        </section>
    );
}
