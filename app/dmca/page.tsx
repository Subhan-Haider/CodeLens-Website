'use client';

import LegalLayout from '@/components/LegalLayout';
import { Download } from 'lucide-react';
import type { FormEvent } from 'react';

function downloadDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const text = ['DMCA takedown request — draft', ...Array.from(fields, ([label, value]) => label + ': ' + value)].join('\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CodeLens-DMCA-draft.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const field = 'mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-base font-normal outline-blue-600';

export default function DMCAPage() {
    return (
        <LegalLayout page="dmca" lastUpdated="January 23, 2026">
            <section>
                <h2>Copyright Notice</h2>
                <p>
                    CodeLens is committed to respecting the intellectual property rights of others. We operate as a search engine and analytical tool for public web content. If you believe your copyrighted work has been indexed or analyzed in a way that constitutes infringement, you can prepare a draft below.
                </p>

                <form method="post" onSubmit={downloadDraft} className="mt-6 space-y-5 rounded-2xl border border-blue-100 bg-slate-50 p-4 sm:p-6 [&_label]:block [&_label]:text-sm [&_label]:font-medium">
                    <h3 className="text-lg font-semibold">Takedown request draft</h3>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label>Full name<input className={field} required name="Full name" autoComplete="name" placeholder="Your full name" /></label>
                        <label>Email address<input className={field} required name="Email address" type="email" autoComplete="email" placeholder="you@example.com" /></label>
                    </div>
                    <label>CodeLens analysis URL<input className={field} required name="CodeLens analysis URL" type="url" placeholder="https://codelens.site/analyze?url=…" /></label>
                    <label>Statement of infringement<textarea className={field} required name="Statement of infringement" rows={5} placeholder="Describe the copyrighted work and the alleged infringement." /></label>
                    <p className="text-sm">Downloading saves a text file on your device. It does not submit a notice. <a href="https://support.subhanh.com/">Contact support</a> for submission instructions.</p>
                    <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white shadow-sm hover:bg-blue-700 sm:w-auto">
                        <Download size={18} /> Download draft
                    </button>
                </form>
            </section>

            <section>
                <h2>Counter Notification</h2>
                <p>
                    If you believe that your extension analysis was removed by mistake or misidentification, contact us through the <a href="https://support.subhanh.com/">support page</a>.
                </p>
            </section>
        </LegalLayout>
    );
}
