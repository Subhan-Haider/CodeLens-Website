'use client';

import { useState } from 'react';
import { Send, Heart, Replay, Star, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'We\'ll Miss You | CodeLens Feedback',
    description: 'Help us improve CodeLens by sharing why you\'re uninstalling. Your feedback is invaluable to our development.',
};

export default function UninstallPage() {
    const [submitted, setSubmitted] = useState(false);
    const [reason, setReason] = useState('');

    const reasons = [
        "Found a better alternative",
        "Missing specific features",
        "Too complex or hard to use",
        "Performance issues",
        "Privacy or security concerns",
        "Just testing it out",
        "Other"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <main className="min-h-screen bg-background flex items-center justify-center px-6 py-24">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full text-center space-y-8"
                >
                    <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-indigo-500/20">
                        <Heart className="w-10 h-10 text-indigo-500 fill-indigo-500/20" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter uppercase italic gradient-text">Thank You.</h1>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                        Your feedback has been received. We're constantly working to improve CodeLens, and your insights are invaluable.
                    </p>
                    <div className="pt-8">
                        <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-xl">
                            Return to Homepage <Replay className="w-4 h-4" />
                        </Link>
                    </div>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-background pt-32 pb-24 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 mb-4 block">We'll miss you</span>
                        <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase italic mb-6">
                            Help us <span className="gradient-text">improve.</span>
                        </h1>
                        <p className="text-muted-foreground font-medium max-w-xl mx-auto">
                            We're sorry to see you go. If you have a moment, please let us know why you're uninstalling CodeLens so we can do better next time.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-card border-2 border-border p-8 sm:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <MessageSquare className="w-32 h-32" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                        <div>
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6 block">Why are you leaving?</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {reasons.map((r) => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setReason(r)}
                                        className={`px-6 py-4 rounded-2xl border-2 text-left transition-all font-bold text-sm flex items-center justify-between group ${reason === r
                                            ? 'border-indigo-500 bg-indigo-500/5 text-foreground'
                                            : 'border-border bg-muted/30 text-muted-foreground hover:border-border/80 hover:bg-muted/50'
                                            }`}
                                    >
                                        {r}
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${reason === r ? 'border-indigo-500 bg-indigo-500' : 'border-border group-hover:border-indigo-500/30'
                                            }`}>
                                            {reason === r && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground block">Anything else you'd like to share?</label>
                            <textarea
                                className="w-full px-6 py-4 bg-muted/30 border-2 border-border rounded-3xl focus:border-indigo-600 outline-none font-bold min-h-[150px] transition-all"
                                placeholder="Your feedback helps us grow..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-6 bg-foreground text-background rounded-2xl font-black uppercase text-sm tracking-[0.2em] hover:bg-indigo-600 hover:text-white transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                            disabled={!reason}
                        >
                            Submit Feedback <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </form>
                </motion.div>

                <div className="mt-12 text-center flex flex-col items-center gap-4">
                    <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Changed your mind?</p>
                    <Link href="/#installation" className="text-indigo-500 font-black uppercase text-[10px] tracking-widest hover:text-indigo-400 transition-colors flex items-center gap-2">
                        <Star className="w-3 h-3 fill-indigo-500" /> Install CodeLens Again
                    </Link>
                </div>
            </div>
        </main>
    );
}
