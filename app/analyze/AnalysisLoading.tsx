import Image from 'next/image';
import { Check, Download, PackageOpen, ShieldCheck } from 'lucide-react';

const stages = [
    { label: 'Retrieve', icon: Download, status: 'Retrieving the extension package…' },
    { label: 'Unpack', icon: PackageOpen, status: 'Extracting the extension files…' },
    { label: 'Review', icon: ShieldCheck, status: 'Checking permissions and source code…' },
];

export default function AnalysisLoading({ stage = 0 }: { stage?: 0 | 1 | 2 }) {
    return (
        <main className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-white px-5 pt-24 pb-16 text-center">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#edf5ff,transparent_68%)]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#bdd6ff_1px,transparent_1px)] bg-size-[22px_22px] mask-radial-from-0% mask-radial-to-70% opacity-60" />
            <div className="w-full max-w-sm">
                <div aria-hidden="true" className="relative mx-auto grid size-40 place-items-center rounded-full border border-blue-100 bg-blue-100/25">
                    <div className="absolute inset-4 rounded-full border border-blue-200 bg-white/70 shadow-lg shadow-blue-100/60" />
                    <div className="absolute inset-4 rounded-full border-[3px] border-transparent border-t-blue-500 motion-safe:animate-[spin_2s_linear_infinite]">
                        <span className="absolute top-3.5 right-3.5 size-2.5 rounded-full bg-blue-600 ring-4 ring-blue-200/50" />
                    </div>
                    <Image src="/codelens.svg" width={68} height={68} alt="" className="relative drop-shadow-lg" />
                </div>
                <h1 className="mt-7 text-3xl font-semibold tracking-[-.045em] text-slate-950 sm:text-4xl">Analyzing extension</h1>
                <p role="status" className="mt-3 text-slate-600">{stages[stage].status}</p>
                <ol aria-label="Analysis progress" className="mt-10 flex rounded-2xl border border-slate-200 bg-white/90 py-5 shadow-lg shadow-blue-900/5">
                    {stages.map(({ label, icon: Icon }, i) => (
                        <li key={label} aria-current={stage === i ? 'step' : undefined}
                            className={`relative flex flex-1 flex-col items-center gap-2 text-sm font-medium ${stage >= i ? 'text-blue-700' : 'text-slate-500'}`}>
                            {i > 0 && <span className={`absolute top-5 right-[calc(50%+28px)] w-[calc(100%-56px)] border-t ${stage >= i ? 'border-blue-400' : 'border-slate-200'}`} />}
                            <span className={`grid size-10 place-items-center rounded-full ${stage === i ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : stage > i ? 'bg-blue-50' : 'bg-slate-100'}`}>
                                {stage > i ? <Check size={19} /> : <Icon size={19} />}
                            </span>
                            {label}
                        </li>
                    ))}
                </ol>
            </div>
        </main>
    );
}
