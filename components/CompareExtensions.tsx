'use client';

import { useState } from 'react';
import { Search, X, Shield, AlertTriangle, TrendingUp } from 'lucide-react';

interface ComparisonData {
    name: string;
    riskScore: number;
    permissions: number;
    trackers: number;
}

export default function CompareExtensions() {
    const [extensions, setExtensions] = useState<ComparisonData[]>([]);
    const [inputUrl, setInputUrl] = useState('');

    const addExtension = () => {
        // Mock data for demonstration
        const mockData: ComparisonData = {
            name: 'Extension ' + (extensions.length + 1),
            riskScore: Math.floor(Math.random() * 100),
            permissions: Math.floor(Math.random() * 20),
            trackers: Math.floor(Math.random() * 5)
        };
        setExtensions([...extensions, mockData]);
        setInputUrl('');
    };

    const removeExtension = (index: number) => {
        setExtensions(extensions.filter((_, i) => i !== index));
    };

    return (
        <div className="w-full">
            <div className="mb-8">
                <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-950">Compare extensions</h2>
                <p className="text-sm leading-6 text-slate-600">Compare package findings side by side. The current preview uses sample values.</p>
            </div>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        placeholder="Paste extension URL to compare..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
                    />
                </div>
                <button
                    onClick={addExtension}
                    className="rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                    Add to Compare
                </button>
            </div>

            {extensions.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b border-slate-200 bg-slate-50/70">
                                <tr>
                                    <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500">Extension</th>
                                    <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500">Risk score</th>
                                    <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500">Permissions</th>
                                    <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500">Trackers</th>
                                    <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {extensions.map((ext, index) => (
                                    <tr key={index} className="transition-colors hover:bg-slate-50/70">
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-slate-900">{ext.name}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <div className={`text-2xl font-black ${ext.riskScore > 50 ? 'text-red-600' : ext.riskScore > 30 ? 'text-orange-600' : 'text-green-600'}`}>
                                                    {100 - ext.riskScore}
                                                </div>
                                                {ext.riskScore > 50 ? (
                                                    <AlertTriangle className="w-5 h-5 text-red-500" />
                                                ) : (
                                                    <Shield className="w-5 h-5 text-green-500" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-lg font-bold text-slate-700">{ext.permissions}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-lg font-bold ${ext.trackers > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                                                {ext.trackers}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button
                                                onClick={() => removeExtension(index)}
                                                className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                                            >
                                                <X className="w-5 h-5 text-slate-400 group-hover:text-red-500" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {extensions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                    <TrendingUp className="mx-auto mb-4 h-10 w-10 text-slate-300" />
                    <p className="text-sm font-medium text-slate-600">Add an extension to start comparing</p>
                </div>
            )}
        </div>
    );
}
