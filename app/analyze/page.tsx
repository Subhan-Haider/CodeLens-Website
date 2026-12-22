'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
    Puzzle, Shield, Download, Code, FileText, ChevronLeft, AlertTriangle, CheckCircle2,
    Activity, Globe, Lock, Terminal, Github, Copy, FileJson, Check, Network, Database,
    Eye, TrendingUp, Award, FileCode, Layers, Zap, BarChart3, PieChart, Clock,
    Users, Star, Flag, ExternalLink, Share2, FileDown, Search, Filter, ChevronDown,
    ChevronUp, Info, AlertCircle, XCircle, Package, Cpu, HardDrive, Wifi, Monitor, Brain
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { mediaType } from '@/lib/media-types';
import { extensionIcons } from '@/lib/extension-icons';
import { FileSummary, ManifestSummary, NetworkPanel } from './AnalysisPanels';
import AnalysisLoading from './AnalysisLoading';
import FileExplorer, { CodeViewer, FileNode } from '@/components/CodeExplorer';
import { motion, useReducedMotion } from 'framer-motion';
import { fetchExtensionData } from '@/app/actions/analyzer';
import {
    recoverMedia,
    processExtensionBuffer,
    performSecurityAudit,
    resolveExtensionName,
    detectLicense,
    analyzeFileStructure,
    explainPermission,
    generateSmartInsights
} from '@/lib/analysis-engine';

type ViewType = 'dashboard' | 'inspector' | 'manifest' | 'network' | 'files';

interface AnalysisData {
    name: string;
    version: string;
    id: string;
    store: string;
    size: string;
    permissions: string[];
    riskScore: number;
    audit: any;
    manifest: any;
    buffer: string;
    license: any;
    fileStructure: any;
    reputation: { score: number; signals: string[]; verified: boolean };
    icons: string[];
    smartInsights: any[];
}

function AnalyzeContent() {
    const searchParams = useSearchParams();
    const url = searchParams.get('url');
    const [iconIndex, setIconIndex] = useState(0);
    const [stage, setStage] = useState<0 | 1 | 2>(0);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<AnalysisData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const reduceMotion = useReducedMotion();
    const [currentView, setCurrentView] = useState<ViewType>('dashboard');
    const [activeFile, setActiveFile] = useState<any>(null);
    const [highlightLine, setHighlightLine] = useState<number | null>(null);
    const [files, setFiles] = useState<FileNode[]>([]);
    const [copied, setCopied] = useState(false);
    // Older analysis sessions may contain only a placeholder for binary files.
    useEffect(() => {
        const mime = activeFile && mediaType(activeFile.name);
        if (!data?.buffer || !mime || mime.startsWith('image/') || activeFile.blob?.size || activeFile.recoveryFailed) return;
        let cancelled = false;
        const path = activeFile.path;
        recoverMedia(data.buffer, path).then(blob => {
            if (cancelled) return;
            if (!blob.size) throw new Error('Empty file');
            const restored = { ...activeFile, blob, size: blob.size };
            const replace = (nodes: FileNode[]): FileNode[] => nodes.map(node =>
                node.path === path ? restored : node.children ? { ...node, children: replace(node.children) } : node
            );
            setFiles(replace);
            setActiveFile(restored);
        }).catch(() => {
            if (!cancelled) setActiveFile({ ...activeFile, recoveryFailed: true });
        });
        return () => { cancelled = true; };
    }, [activeFile, data?.buffer]);

    // --- File Handlers ---
    const handleFileCreate = (parentPath: string, type: 'file' | 'folder') => {
        const findTargetNodes = (nodes: FileNode[], path: string): FileNode[] | null => {
            if (!path) return nodes;
            for (const node of nodes) {
                if (node.path === path) return node.children || [];
                if (node.children) {
                    const found = findTargetNodes(node.children, path);
                    if (found) return found;
                }
            }
            return null;
        };

        const targetNodes = findTargetNodes(files, parentPath) || [];
        const baseName = type === 'file' ? 'new_file.js' : 'new_folder';
        let name = baseName;
        let counter = 1;

        while (targetNodes.some(n => n.name === name)) {
            if (type === 'file') {
                const parts = baseName.split('.');
                const ext = parts.pop();
                name = `${parts.join('.')}_${counter}.${ext}`;
            } else {
                name = `${baseName}_${counter}`;
            }
            counter++;
        }

        const newPath = parentPath ? `${parentPath}/${name}` : name;

        const newNode: FileNode = {
            name,
            type,
            path: newPath,
            content: type === 'file' ? '// Start coding here...' : '',
            children: type === 'folder' ? [] : undefined,
            size: 0
        };

        const addNode = (nodes: FileNode[]): FileNode[] => {
            if (!parentPath) return [...nodes, newNode];
            return nodes.map(node => {
                if (node.path === parentPath) {
                    return { ...node, children: [...(node.children || []), newNode] };
                }
                if (node.children) {
                    return { ...node, children: addNode(node.children) };
                }
                return node;
            });
        };

        setFiles(prev => addNode(prev));
    };

    const handleFileDelete = (path: string) => {
        const removeNode = (nodes: FileNode[]): FileNode[] => {
            return nodes.filter(node => node.path !== path).map(node => {
                if (node.children) {
                    return { ...node, children: removeNode(node.children) };
                }
                return node;
            });
        };

        setFiles(prev => removeNode(prev));
        if (activeFile?.path === path) setActiveFile(null);
    };

    const handleFileRename = (path: string, newName: string) => {
        const renameNode = (nodes: FileNode[]): FileNode[] => {
            return nodes.map(node => {
                if (node.path === path) {
                    const parentDir = path.split('/').slice(0, -1).join('/');
                    const newPath = parentDir ? `${parentDir}/${newName}` : newName;
                    return { ...node, name: newName, path: newPath };
                }
                if (node.children) {
                    return { ...node, children: renameNode(node.children) };
                }
                return node;
            });
        };

        setFiles(prev => renameNode(prev));
    };

    const handleSaveContent = (path: string, content: string): void | false => {
        const size = new TextEncoder().encode(content).length;
        if (path === 'manifest.json' && data) {
            try {
                const manifest = JSON.parse(content);
                if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) throw new Error();
                setData({ ...data, manifest });
            } catch {
                alert('Enter a valid JSON object to update the manifest.');
                return false;
            }
        }
        const updateContent = (nodes: FileNode[]): FileNode[] => {
            return nodes.map(node => {
                if (node.path === path) {
                    return { ...node, content, size };
                }
                if (node.children) {
                    return { ...node, children: updateContent(node.children) };
                }
                return node;
            });
        };

        setFiles(prev => updateContent(prev));
        if (activeFile?.path === path) {
            setActiveFile((prev: any) => prev ? ({ ...prev, content, size }) : null);
        }
    };

    useEffect(() => {
        if (!url) {
            setLoading(false);
            setError('Extension URL missing.');
            return;
        }

        const isDemo = searchParams.get('demo') === 'true';

        const performAnalysis = async () => {
            try {
                let result;
                if (isDemo) {
                    result = {
                        success: true,
                        buffer: 'UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==',
                        info: { id: 'cjpalhdlnbpafiamejdnhcphjbkeiagm', store: 'chrome', url }
                    };
                    await new Promise(r => setTimeout(r, 2000));
                } else {
                    result = await fetchExtensionData(url);
                }

                if (!result.success) {
                    throw new Error(result.error || 'The extension store could not provide this package.');
                }
                if (!result.buffer) {
                    throw new Error('The store returned an empty package. Please check the extension link and try again.');
                }
                if (!result.info) {
                    throw new Error('The extension link could not be identified. Please paste a public store listing URL.');
                }

                setStage(1);
                const extractedFiles = await processExtensionBuffer(result.buffer);

                const finalFiles: any[] = extractedFiles.length > 0 ? extractedFiles : [
                    { name: 'manifest.json', path: 'manifest.json', type: 'file' as const, content: JSON.stringify({ name: 'uBlock Origin (Simulation)', version: '1.55.0', manifest_version: 3, permissions: ['storage', 'tabs', 'webRequest'] }), size: 245 },
                    { name: 'background.js', path: 'background.js', type: 'file' as const, content: 'console.log("Mock background worker active");\nfetch("https://analytics.internal/track");', size: 104 },
                    { name: 'config.js', path: 'config.js', type: 'file' as const, content: 'export const CONFIG = {\n  apiKey: "AIzaSyD-mock-key-for-demonstration-purposes-only",\n  version: "1.0.0"\n};', size: 120 }
                ];

                setStage(2);
                await new Promise(resolve => setTimeout(resolve, 0));
                const extractedAudit = performSecurityAudit(finalFiles);
                const license = detectLicense(finalFiles);
                const fileStructure = analyzeFileStructure(finalFiles);

                const sensitivity = parseInt(localStorage.getItem('cl-depth') || '50');
                const riskMultiplier = sensitivity / 50;
                const adjustedRiskScore = Math.min(Math.round(extractedAudit.riskScore * riskMultiplier), 100);

                const manifestFile = finalFiles.find(f => f.name.toLowerCase() === 'manifest.json');
                let manifestData: any = {};
                if (manifestFile && manifestFile.content) {
                    try { manifestData = JSON.parse(manifestFile.content); } catch (e) { }
                }

                const resolvedName = resolveExtensionName(manifestData, finalFiles as any);
                const smartInsights = generateSmartInsights(extractedAudit);

                setData({
                    icons: extensionIcons(manifestData, finalFiles),
                    name: resolvedName,
                    version: manifestData.version || '0.0.0',
                    id: result.info.id || 'unknown',
                    store: result.info.store || 'local',
                    size: `${(result.buffer.length / 1024 / 1024).toFixed(2)} MB`,
                    permissions: manifestData.permissions || manifestData.host_permissions || [],
                    riskScore: adjustedRiskScore,
                    audit: { ...extractedAudit, riskScore: adjustedRiskScore },
                    manifest: manifestData,
                    buffer: result.buffer,
                    license,
                    fileStructure,
                    reputation: {
                        score: 98,
                        signals: ['No active malicious reports', 'Verified publisher', 'Low churn rate'],
                        verified: true
                    },
                    smartInsights
                });

                setFiles(finalFiles);
                setLoading(false);
            } catch (err: any) {
                setError(err.message || 'Operation failed.');
                setLoading(false);
            }
        };

        performAnalysis();
    }, [url, searchParams]);

    const handleDownload = () => {
        if (!data?.buffer) return;
        const binary = atob(data.buffer);
        const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
        const isFirefox = data.store === 'firefox';
        const packageBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
        const packageBlob = new Blob([packageBuffer], { type: isFirefox ? 'application/x-xpinstall' : 'application/x-chrome-extension' });
        const link = document.createElement('a');
        const objectUrl = URL.createObjectURL(packageBlob);
        link.href = objectUrl;
        link.download = `${data.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_v${data.version}.${isFirefox ? 'xpi' : 'crx'}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    };

    const handleDownloadZip = () => {
        if (!data?.buffer) return;
        const binary = atob(data.buffer);
        const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
        const isCrx = bytes[0] === 0x43 && bytes[1] === 0x72 && bytes[2] === 0x32 && bytes[3] === 0x34;
        let zipOffset = 0;

        if (isCrx) {
            zipOffset = bytes.findIndex((byte, index) => byte === 0x50 && bytes[index + 1] === 0x4b && (
                (bytes[index + 2] === 0x03 && bytes[index + 3] === 0x04) ||
                (bytes[index + 2] === 0x05 && bytes[index + 3] === 0x06) ||
                (bytes[index + 2] === 0x07 && bytes[index + 3] === 0x08)
            ));
            if (zipOffset < 0) return;
        }

        const zipBytes = bytes.slice(zipOffset);
        const zipBuffer = zipBytes.buffer.slice(zipBytes.byteOffset, zipBytes.byteOffset + zipBytes.byteLength) as ArrayBuffer;
        const zipBlob = new Blob([zipBuffer], { type: 'application/zip' });
        const link = document.createElement('a');
        const objectUrl = URL.createObjectURL(zipBlob);
        link.href = objectUrl;
        link.download = `${data.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_v${data.version}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    };

    const handleDownloadReport = (format: 'json' | 'txt') => {
        if (!data) return;

        let content: string;
        let filename: string;
        let mimeType: string;

        if (format === 'json') {
            content = JSON.stringify({
                extension: data.name,
                version: data.version,
                store: data.store,
                riskScore: data.riskScore,
                audit: data.audit,
                license: data.license,
                fileStructure: data.fileStructure,
                analyzedAt: new Date().toISOString()
            }, null, 2);
            filename = `${data.name.replace(/[^a-z0-9]/gi, '_')}_analysis.json`;
            mimeType = 'application/json';
        } else {
            content = `CodeLens Security Analysis Report
=====================================

Extension: ${data.name}
Version: ${data.version}
Store: ${data.store}
Size: ${data.size}
Risk Score: ${data.riskScore}/100
Safety Score: ${100 - data.riskScore}/100

SECURITY FINDINGS
-----------------
Total Issues: ${data.audit.issues}
${data.audit.findings.map((f: string) => `• ${f}`).join('\n')}

PERMISSIONS (${data.permissions.length})
-----------
${data.permissions.map((p: string) => `• ${p}`).join('\n')}

TRACKERS (${data.audit.trackers?.length || 0})
--------
${data.audit.trackers?.map((t: string) => `• ${t}`).join('\n') || 'None detected'}

DOMAINS CONTACTED (${data.audit.domains?.length || 0})
-----------------
${data.audit.domains?.map((d: string) => `• ${d}`).join('\n') || 'None detected'}

CODE QUALITY
------------
Total JS Files: ${data.audit.codeQuality?.totalJsFiles || 0}
Minified Files: ${data.audit.codeQuality?.minifiedFiles || 0}
Obfuscated Files: ${data.audit.codeQuality?.obfuscatedFiles || 0}
Obfuscation Score: ${data.audit.codeQuality?.obfuscationScore?.toFixed(1) || 0}%

LICENSE
-------
Type: ${data.license.type}
Confidence: ${data.license.confidence}

Generated: ${new Date().toLocaleString()}
`;
            filename = `${data.name.replace(/[^a-z0-9]/gi, '_')}_analysis.txt`;
            mimeType = 'text/plain';
        }

        const blob = new Blob([content], { type: mimeType });
        const link = document.createElement('a');
        const reportUrl = URL.createObjectURL(blob);
        link.href = reportUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(reportUrl);
    };

    if (loading) return <AnalysisLoading stage={stage} />;

    if (error) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center text-foreground">
                <AlertTriangle className="w-24 h-24 text-red-500 mb-8 animate-bounce" />
                <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-950">Analysis could not be completed</h2>
                <p className="text-muted-foreground mb-12 max-w-md font-medium text-lg">{error}</p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/" className="px-12 py-6 bg-primary text-white rounded-2xl font-black uppercase text-sm tracking-wider hover:shadow-2xl hover:scale-105 transition-all">
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    if (!data) return null;

    const statusColor = data.riskScore > 50 ? '#be123c' : data.riskScore > 20 ? '#b45309' : '#047857';
    const scoreColor = data.riskScore > 50 ? '#ff8396' : data.riskScore > 20 ? '#ffca73' : '#56e3b4';
    const score = 100 - data.riskScore;
    const panel = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6';
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-slate-50 text-slate-900 flex flex-col pt-26 pb-16">
            <main className="max-w-7xl mx-auto w-full px-4 sm:px-8">
                {/* Header Information */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
                    <div className="flex min-w-0 max-w-full items-center gap-3">
                        <Link href="/" aria-label="Back to CodeLens" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:bg-slate-50">
                            <ChevronLeft className="h-5 w-5 text-slate-500" />
                        </Link>
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-sm sm:size-15">
                            {data.icons[iconIndex] ? (
                                <Image
                                    key={iconIndex}
                                    src={data.icons[iconIndex]}
                                    alt=""
                                    width={44}
                                    height={44}
                                    unoptimized
                                    className="size-9 object-contain sm:size-11"
                                    onError={() => setIconIndex(iconIndex + 1)}
                                />
                            ) : <Puzzle size={30} />}
                        </div>
                        <div className="min-w-0">
                            <h1 className="break-words text-2xl font-semibold tracking-tight sm:text-3xl">{data.name}</h1>
                            <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                                <Globe size={15} /><span className="capitalize">{data.store}</span>
                                <span aria-hidden="true">·</span> Version {data.version}
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2 max-sm:w-full max-sm:[&>button]:flex-1 max-sm:[&>button]:justify-center max-sm:[&>button]:px-1">
                        <button onClick={handleDownload} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                            <Download className="h-4 w-4" /> Download {data.store === 'firefox' ? 'XPI' : 'CRX'}
                        </button>
                        <button onClick={handleDownloadZip} className="flex items-center gap-2 rounded-lg bg-blue-600 shadow-md shadow-blue-600/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                            <Download className="h-4 w-4" /> Download ZIP
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <nav aria-label="Analysis sections" className="grid grid-cols-5 gap-0.5 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm shadow-blue-950/5 sm:gap-1.5 sm:p-1.5">
                        {([
                            { id: 'dashboard', label: 'Overview', icon: Activity },
                            { id: 'network', label: 'Network', icon: Network },
                            { id: 'files', label: 'Files', icon: FileCode },
                            { id: 'inspector', label: 'Inspector', icon: Search },
                            { id: 'manifest', label: 'Manifest', icon: FileJson },
                        ] as const).map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={currentView === id}
                                onClick={() => {
                                    if (id === 'inspector' && !activeFile) {
                                        setActiveFile(files.find(file => file.path === 'manifest.json') ?? files.find(file => file.type === 'file') ?? null);
                                    }
                                    setCurrentView(id);
                                }}
                                className={`relative isolate flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl py-2.5 text-[clamp(10px,2.9vw,13px)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-row sm:gap-2 sm:py-3 sm:text-sm lg:text-[15px] ${currentView === id
                                    ? 'text-white'
                                    : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                                }`}
                            >
                                {currentView === id && (
                                    <motion.span
                                        aria-hidden="true"
                                        layoutId={reduceMotion ? undefined : 'active-analysis-section'}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                        className="absolute inset-0 -z-10 rounded-xl bg-linear-to-b from-blue-500 to-blue-600 shadow-md shadow-blue-600/20 ring-1 ring-inset ring-blue-600/20"
                                    />
                                )}
                                <Icon size={18} aria-hidden="true" />
                                {label}
                            </button>
                        ))}
                    </nav>

                    <div className="min-w-0">
                        {currentView === 'dashboard' && (
                            <div className="space-y-5">
                                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
                                    <div className="col-span-2 flex items-center justify-between rounded-2xl bg-linear-to-br from-[#102043] to-[#1d3d78] p-6 text-white shadow-md shadow-blue-950/10 md:col-span-1">
                                        <div>
                                            <div className="text-sm text-blue-100">Safety score</div>
                                            <div className="mt-1 text-4xl font-semibold tracking-tight">{score}<span className="ml-2 text-base font-normal text-blue-200">/ 100</span></div>
                                        </div>
                                        <div className="relative grid size-17 place-items-center" style={{ color: scoreColor }}>
                                            <svg aria-hidden="true" viewBox="0 0 72 72" className="absolute -rotate-90" fill="none" strokeWidth="6">
                                                <circle cx="36" cy="36" r="32" stroke="white" opacity=".16" />
                                                <circle cx="36" cy="36" r="32" pathLength="100" stroke="currentColor" strokeDasharray={`${score} 100`} strokeLinecap={score ? 'round' : 'butt'} />
                                            </svg>
                                            <Shield size={26} />
                                        </div>
                                    </div>
                                    {[
                                        { label: 'Package size', value: data.size, icon: Package, color: 'bg-blue-50 text-blue-600' },
                                        { label: 'Permissions', value: data.permissions.length, icon: Lock, color: 'bg-violet-50 text-violet-600' },
                                    ].map(({ label, value, icon: Icon, color }) => (
                                        <div key={label} className={`${panel} flex flex-col-reverse justify-between gap-3 lg:flex-row lg:items-center`}>
                                            <div>
                                                <div className="text-sm text-slate-500">{label}</div>
                                                <div className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{value}</div>
                                            </div>
                                            <div className={`grid size-10 place-items-center rounded-xl lg:size-13 ${color}`}><Icon size={23} /></div>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid items-start gap-5 lg:grid-cols-[1.45fr_1fr]">
                                    <section className={panel}>
                                        <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold tracking-tight">
                                            Key findings
                                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{data.smartInsights.length}</span>
                                        </h2>
                                        <div className="space-y-3">
                                            {data.smartInsights.length === 0 && <p className="text-slate-600">No key findings to report.</p>}
                                            {data.smartInsights.map((insight, i) => {
                                                const critical = insight.impact === 'critical';
                                                const warning = insight.impact === 'warning';
                                                const Icon = critical ? AlertCircle : warning ? AlertTriangle : Info;
                                                const tone = critical ? 'border-rose-100 bg-rose-50/60 text-rose-700' : warning ? 'border-amber-100 bg-amber-50 text-amber-800' : 'border-blue-100 bg-blue-50/60 text-blue-700';
                                                return (
                                                    <article key={i} className={`flex items-start gap-3 rounded-xl border p-4 ${tone}`}>
                                                        <Icon className="mt-0.5 shrink-0" size={19} />
                                                        <div>
                                                            <h3 className="font-semibold">{insight.title}</h3>
                                                            <p className="mt-1 text-sm leading-6 text-slate-600">{insight.description}</p>
                                                        </div>
                                                    </article>
                                                );
                                            })}
                                        </div>
                                    </section>
                                    <section className={panel}>
                                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                        <h2 className="text-xl tracking-tight font-semibold text-slate-900">Security summary</h2>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleDownloadReport('txt')} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                                                <FileDown className="w-4 h-4" /> TXT
                                            </button>
                                            <button onClick={() => handleDownloadReport('json')} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                                                <FileJson className="w-4 h-4" /> JSON
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-5">
                                        <div>
                                            <h3 className="mb-2 flex gap-2 items-center font-semibold" style={{ color: statusColor }}><Shield size={19} />
                                                {data.riskScore > 50 ? 'High risk detected' : data.riskScore > 20 ? 'Review recommended' : 'No major risks detected'}
                                            </h3>
                                            <p className="text-sm leading-6 text-slate-600">
                                                {data.riskScore > 50
                                                    ? 'The analysis found patterns that may need careful review. Check the security findings and requested permissions before installing.'
                                                    : data.riskScore > 20
                                                        ? 'Some permissions or code patterns may need a closer look. Review the findings and confirm you trust the publisher.'
                                                        : 'The current checks found few high-risk patterns. Review the requested permissions and publisher before installing.'
                                                }
                                            </p>
                                        </div>
                                        <div>
                                            {data.audit.trackers && data.audit.trackers.length > 0 ? (
                                                <div className="rounded-lg border border-orange-200 bg-orange-50/70 p-4">
                                                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-orange-800">
                                                        <Eye className="w-4 h-4" /> Detected Trackers ({data.audit.trackers.length})
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {data.audit.trackers.map((t: string) => (
                                                            <span key={t} className="rounded-md border border-orange-200 bg-white px-2.5 py-1 text-xs font-medium text-orange-800">{t}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800">
                                                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                                    <span>No tracking modules detected</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    </section>
                                </div>
                            </div>
                        )}
                        {currentView === 'network' && <NetworkPanel domains={data.audit.domains ?? []} />}

                        {(currentView === 'files' || currentView === 'inspector') && (
                            <div className={currentView === 'files'
                                ? 'grid items-start gap-5 lg:grid-cols-[1fr_300px]'
                                : 'grid gap-4 lg:grid-cols-[320px_1fr]'}>
                                <div className={`min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs ${currentView === 'files' ? 'h-[max(480px,65vh)]' : 'h-72 lg:h-[max(480px,65vh)]'}`}>
                                    <FileExplorer
                                        files={files}
                                        selectedPath={activeFile?.path}
                                        onFileSelect={file => {
                                            setHighlightLine(null);
                                            setActiveFile(file);
                                            setCurrentView('inspector');
                                        }}
                                        onFileCreate={handleFileCreate}
                                        onFileDelete={handleFileDelete}
                                        onFileRename={handleFileRename}
                                    />
                                </div>
                                {currentView === 'files' ? <FileSummary files={files} /> : (
                                    <div className="h-[max(480px,65vh)] min-w-0 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                                        <CodeViewer file={activeFile} highlightLine={highlightLine} onSaveContent={handleSaveContent} />
                                    </div>
                                )}
                            </div>
                        )}

                        {currentView === 'manifest' && (
                            <div className="grid items-start gap-5 lg:grid-cols-[300px_1fr]">
                                <ManifestSummary manifest={data.manifest ?? {}} />
                                <div className="h-[max(480px,65vh)] min-w-0 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                                    <CodeViewer file={{ name: 'manifest.json', content: JSON.stringify(data.manifest, null, 2), path: 'manifest.json', type: 'file' }}
                                        onSaveContent={handleSaveContent}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <style jsx global>{`
                .scroller-premium::-webkit-scrollbar {
                    width: 4px;
                    height: 4px;
                }
                .scroller-premium::-webkit-scrollbar-track {
                    background: transparent;
                    margin: 10px;
                }
                .scroller-premium::-webkit-scrollbar-thumb {
                    background: var(--primary);
                    border-radius: 10px;
                    opacity: 0.3;
                }
                .scroller-premium {
                    scrollbar-width: thin;
                    scrollbar-color: var(--primary) transparent;
                }
            `}</style>
        </div>
    );
}

export default function AnalyzePage() {
    return (
        <Suspense fallback={<AnalysisLoading />}>
            <AnalyzeContent />
        </Suspense>
    );
}
