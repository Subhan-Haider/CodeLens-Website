import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white px-6 py-12">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
                <div className="text-center md:text-left">
                    <div className="flex items-center gap-3 justify-center md:justify-start mb-4">
                        <div className="flex items-center justify-center overflow-hidden rounded-lg">
                            <Image src="/codelens.svg" alt="" width={36} height={36} />
                        </div>
                        <h3 className="text-[22px] font-semibold tracking-[-.045em] text-slate-950">CodeLens</h3>
                    </div>
                    <p className="max-w-sm text-sm text-slate-500">A private, on-device toolkit for browser extension security.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-slate-500">
                    <a href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy</a>
                    <a href="/terms" className="hover:text-indigo-600 transition-colors">Terms</a>
                    <a href="/dmca" className="hover:text-blue-600 transition-colors">DMCA</a>
                    <a href="/docs" className="hover:text-indigo-600 transition-colors">Docs</a>
                    <a href="https://about.subhanh.com/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">About</a>
                    <a href="https://support.subhanh.com/" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">Support</a>
                </div>
                <div className="text-xs text-slate-400">
                    © 2026 CodeLens
                </div>
            </div>
        </footer>
    );
}
