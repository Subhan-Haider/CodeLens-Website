'use client';

import { useState } from 'react';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: 'Is CodeLens really free?',
            answer: 'Yes! CodeLens is 100% free and open source. No hidden fees, no premium tiers, no subscriptions.'
        },
        {
            question: 'Does CodeLens collect my data?',
            answer: 'Absolutely not. CodeLens processes everything locally in your browser. We don\'t track, collect, or store any user data. Zero analytics, zero tracking.'
        },
        {
            question: 'Which browsers are supported?',
            answer: 'CodeLens works on Chrome, Edge, and other Chromium-based browsers. Firefox support is coming soon!'
        },
        {
            question: 'Can I analyze private/unpublished extensions?',
            answer: 'CodeLens can only analyze publicly available extensions from web stores. For local/unpublished extensions, you can manually load the source code.'
        },
        {
            question: 'How accurate is the security scoring?',
            answer: 'Our security scoring analyzes permissions, code patterns, and manifest configurations. While highly accurate, it should be used as a guide alongside manual review for critical applications.'
        },
        {
            question: 'Can I contribute to CodeLens?',
            answer: 'Yes! CodeLens is open source. Check out our GitHub repository to contribute code, report bugs, or suggest features.'
        }
    ];

    return (
        <section className="border-t border-slate-100 bg-white px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-3xl">
                <div className="mb-10">
                    <p className="mb-3 text-sm font-semibold text-indigo-600">Common questions</p>
                    <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">A few things to know.</h2>
                    <p className="mt-3 text-base text-slate-600">Details about how CodeLens works and what it can inspect.</p>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-indigo-700"
                            >
                                <h3 className="pr-8 text-base font-semibold tracking-tight text-slate-900">{faq.question}</h3>
                                <span className={`text-xs transition-transform text-muted-foreground ${openIndex === index ? 'rotate-180' : ''}`}>
                                    ▼
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className="max-w-2xl pb-5 pr-10 text-sm leading-6 text-slate-600">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
