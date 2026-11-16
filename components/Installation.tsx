import { ArrowUpRight, Download, Search, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const stores = [
    { 
        name: 'Chrome Web Store', 
        label: 'Chrome', 
        url: 'https://chromewebstore.google.com/detail/ehaocblggffmileeoeoiafpfjegonhjj',
        icon: '/chrome.svg'
    },
    { 
        name: 'Microsoft Edge Add-ons', 
        label: 'Microsoft Edge', 
        url: 'https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg',
        icon: '/edge.svg'
    },
    { 
        name: 'GitHub Releases', 
        label: 'GitHub', 
        url: 'https://github.com/Subhan-Haider/CodeLens-Website/releases',
        icon: '/github.svg'
    },
];

export default function Installation() {
    const steps = [
        { icon: Download, title: 'Install CodeLens', text: 'Add the extension from your browser’s official store.' },
        { icon: Search, title: 'Paste a store link', text: 'Copy the listing URL for the extension you want to review.' },
        { icon: ShieldCheck, title: 'Review with confidence', text: 'Explore permissions, source files and security findings.' },
    ];
    return <section id="installation" className="border-y border-slate-100 bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-2xl text-center"><p className="mb-3 text-sm font-semibold text-indigo-600">Get started</p><h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">A better view of your browser.</h2><p className="mt-4 text-base leading-7 text-slate-600">Install CodeLens in a few clicks, then inspect any supported public extension.</p></div>
            <div className="grid gap-4 md:grid-cols-3">
                {stores.map((store) => (
                    <a 
                        key={store.name} 
                        href={store.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/[0.04]"
                    >
                        <div className="flex items-center gap-3.5">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2 transition group-hover:scale-105 group-hover:bg-slate-100/80">
                                <Image src={store.icon} alt={store.label} width={24} height={24} className="h-6 w-6 object-contain" />
                            </span>
                            <span>
                                <span className="mb-0.5 block text-xs font-medium text-slate-500">Available on</span>
                                <span className="font-semibold text-slate-900">{store.name}</span>
                            </span>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    </a>
                ))}
            </div>
            <div className="mt-16 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
                {steps.map(({ icon: Icon, title, text }, i) => <div key={title} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="h-5 w-5" /></span><div><p className="mb-1 text-xs font-semibold text-indigo-600">STEP 0{i + 1}</p><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div></div>)}
            </div>
        </div>
    </section>;
}
