import SearchBar from './SearchBar';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
    return (
        <section className="bg-white px-6 pb-20 pt-36 sm:pb-24 sm:pt-44">
            <div className="mx-auto max-w-3xl text-center">
                <h1 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-6xl">
                    Understand what an extension can do.
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    Paste a store link to inspect its permissions, security signals and source files.
                </p>
                <div className="mx-auto mt-8 max-w-2xl">
                    <SearchBar />
                </div>
                <p className="mt-4 text-sm text-slate-500">Chrome, Edge and Firefox · Analysis runs on your device</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href="https://chromewebstore.google.com/detail/ehaocblggffmileeoeoiafpfjegonhjj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-slate-50">
                        Get the Chrome extension <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>
                    <a href="https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-slate-50">
                        Get the Edge extension <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>
                </div>
            </div>
        </section>
    );
}
