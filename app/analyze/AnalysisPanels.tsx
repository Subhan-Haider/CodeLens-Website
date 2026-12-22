import { useState } from 'react';
import { ExternalLink, Globe, Layers, Lock, Network, Search } from 'lucide-react';
import type { FileNode } from '@/components/CodeExplorer';

const card = 'min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs';

export function NetworkPanel({ domains }: { domains: string[] }) {
    const [query, setQuery] = useState('');
    const matches = domains.filter(domain => domain.toLowerCase().includes(query.trim().toLowerCase()));
    return (
        <section className={card}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
                <div className="flex items-center gap-4">
                    <span className="hidden size-12 place-items-center rounded-xl bg-blue-50 text-blue-600 sm:grid"><Network /></span>
                    <div>
                        <h2 className="text-xl font-semibold tracking-tight">External domains</h2>
                        <p className="mt-1 text-sm text-slate-500">References found in package files. Actual connections may differ.</p>
                    </div>
                </div>
                <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500 focus-within:ring-2 focus-within:ring-blue-300 sm:w-72">
                    <Search size={17} />
                    <input type="search" aria-label="Search domains" placeholder="Search domains" value={query} onChange={e => setQuery(e.target.value)} className="min-w-0 flex-1 text-sm text-slate-900 outline-none" />
                </label>
            </div>
            <div className="flex justify-between bg-slate-50 px-6 py-3 text-sm font-medium text-slate-600">
                <span>Domain</span><span>{matches.length} of {domains.length}</span>
            </div>
            <ul className="max-h-[58vh] divide-y divide-slate-100 overflow-auto">
                {matches.map(domain => (
                    <li key={domain} className="flex items-center gap-3 px-5 py-3 transition hover:bg-blue-50/50 sm:px-6">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Globe size={17} /></span>
                        <span className="flex-1 font-mono text-sm break-all">{domain}</span>
                        <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${domain} in a new tab`} className="rounded-lg p-2 text-slate-500 hover:bg-blue-100 hover:text-blue-700"><ExternalLink size={17} /></a>
                    </li>
                ))}
            </ul>
            {!matches.length && <p className="p-12 text-center text-slate-500">{domains.length ? 'No matching domains' : 'No external domains found'}</p>}
        </section>
    );
}

export function FileSummary({ files }: { files: FileNode[] }) {
    const counts = new Map<string, number>();
    let total = 0;
    function count(nodes: FileNode[]) {
        for (const node of nodes) {
            if (node.type === 'folder') count(node.children ?? []);
            else {
                const type = node.name.includes('.') ? node.name.split('.').pop()?.toUpperCase() || 'Other' : 'Other';
                counts.set(type, (counts.get(type) ?? 0) + 1);
                total++;
            }
        }
    }
    count(files);
    const colors = ['bg-blue-600', 'bg-violet-500', 'bg-cyan-500', 'bg-amber-400', 'bg-emerald-500', 'bg-slate-400'];
    const types = [...counts.entries()].sort((a,b) => b[1] - a[1]);
    if (types.length > 6) types.push(['Other files', types.splice(5).reduce((sum, [, n]) => sum + n, 0)]);
    return (
        <aside className={card + ' p-6'}>
            <h2 className="flex items-center gap-3 text-lg font-semibold"><Layers size={20} className="text-blue-600" /> File types</h2>
            <div className="mt-5 text-3xl font-semibold">{total} <span className="text-sm font-normal text-slate-500">total files</span></div>
            <div className="my-5 flex h-2.5 gap-0.5 overflow-hidden rounded-full">
                {types.map(([type,n], i) => <span key={type} className={colors[i]} style={{ flex: n }} />)}
            </div>
            {types.map(([type,n], i) => (
                <div key={type} className="flex items-center gap-3 py-2 text-sm">
                    <span className={`size-2.5 shrink-0 rounded-full ${colors[i]}`} /><span className="flex-1 truncate text-slate-600">{type}</span>{n}
                </div>
            ))}
        </aside>
    );
}

export function ManifestSummary({ manifest }: { manifest: Record<string, unknown> }) {
    return (
        <aside className={card + ' space-y-5 p-5'}>
            <h2 className="flex items-center gap-2 text-lg font-semibold"><Lock size={19} className="text-blue-600" /> Manifest {typeof manifest.manifest_version === 'number' && <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs text-blue-700">V{manifest.manifest_version}</span>}</h2>
            {['permissions','host_permissions','optional_permissions','optional_host_permissions'].map(key => {
                const list = manifest[key];
                const values = Array.isArray(list) ? list.filter(value => typeof value === 'string') : [];
                if (!values.length && key !== 'permissions') return null;
                return (
                    <div key={key} className="border-t border-slate-100 pt-4">
                        <h3 className="mb-3 text-sm font-medium first-letter:uppercase">{key.replaceAll('_',' ')} ({values.length})</h3>
                        <div className="flex max-h-48 flex-wrap gap-2 overflow-auto">
                            {values.map((value,i) => <span key={i} className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs break-all text-slate-700">{value}</span>)}
                        </div>
                    </div>
                );
            })}
        </aside>
    );
}
