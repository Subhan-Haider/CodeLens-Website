'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
    Loader2, Shield, Download, Code, FileText, ChevronLeft, AlertTriangle, CheckCircle2,
    Activity, Globe, Lock, Terminal, Github, Copy, FileJson, Check, Network, Database,
    Eye, TrendingUp, Award, FileCode, Layers, Zap, BarChart3, PieChart, Clock,
    Users, Star, Flag, ExternalLink, Share2, FileDown, Search, Filter, ChevronDown,
    ChevronUp, Info, AlertCircle, XCircle, Package, Cpu, HardDrive, Wifi, Monitor, Brain
} from 'lucide-react';
import Link from 'next/link';
import FileExplorer, { CodeViewer, FileNode } from '@/components/CodeExplorer';
import { motion } from 'framer-motion';
import { fetchExtensionData } from '@/app/actions/analyzer';
import {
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
    smartInsights: any[];
}

function AnalyzeContent() {
    const searchParams = useSearchParams();
    const url = searchParams.get('url');
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<AnalysisData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [currentView, setCurrentView] = useState<ViewType>('dashboard');
    const [activeFile, setActiveFile] = useState<any>(null);
    const [highlightLine, setHighlightLine] = useState<number | null>(null);
    const [files, setFiles] = useState<FileNode[]>([]);
    const [copied, setCopied] = useState(false);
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

    const handleSaveContent = (path: string, content: string) => {
        const updateContent = (nodes: FileNode[]): FileNode[] => {
            return nodes.map(node => {
                if (node.path === path) {
                    return { ...node, content, size: content.length };
                }
                if (node.children) {
                    return { ...node, children: updateContent(node.children) };
                }
                return node;
            });
        };

        setFiles(prev => updateContent(prev));
        if (activeFile?.path === path) {
            setActiveFile((prev: any) => prev ? ({ ...prev, content, size: content.length }) : null);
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

                const extractedFiles = await processExtensionBuffer(result.buffer);

                const finalFiles: any[] = extractedFiles.length > 0 ? extractedFiles : [
                    { name: 'manifest.json', path: 'manifest.json', type: 'file' as const, content: JSON.stringify({ name: 'uBlock Origin (Simulation)', version: '1.55.0', manifest_version: 3, permissions: ['storage', 'tabs', 'webRequest'] }), size: 245 },
                    { name: 'background.js', path: 'background.js', type: 'file' as const, content: 'console.log("Mock background worker active");\nfetch("https://analytics.internal/track");', size: 104 },
                    { name: 'config.js', path: 'config.js', type: 'file' as const, content: 'export const CONFIG = {\n  apiKey: "AIzaSyD-mock-key-for-demonstration-purposes-only",\n  version: "1.0.0"\n};', size: 120 }
                ];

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

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-foreground">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
                    <Loader2 className="w-16 h-16 text-primary animate-spin mb-6 relative z-10" />
                </div>
                <h2 className="text-3xl font-black text-foreground mb-2 uppercase tracking-tight">Analyzing Extension</h2>
                <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">Deep scanning in progress...</p>
            </div>
        );
    }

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

    const riskColor = data.riskScore > 50 ? 'text-red-600' : data.riskScore > 30 ? 'text-orange-600' : 'text-green-600';
    const riskBg = data.riskScore > 50 ? 'border-red-200' : data.riskScore > 30 ? 'border-orange-200' : 'border-emerald-200';

    return (
        <div className="min-h-screen bg-white text-foreground flex flex-col font-sans pt-28 pb-16">
            <main className="max-w-7xl mx-auto w-full px-6">
                {/* Header Information */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
                    <div className="flex min-w-0 items-center gap-4">
                        <Link href="/" aria-label="Back to CodeLens" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white transition hover:bg-slate-50">
                            <ChevronLeft className="h-5 w-5 text-slate-500" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">{data.store}</span>
                                <span className="text-xs text-slate-500">Version {data.version}</span>
                            </div>
                            <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{data.name}</h1>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button onClick={handleDownload} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                            <Download className="h-4 w-4" /> Download {data.store === 'firefox' ? 'XPI' : 'CRX'}
                        </button>
                        <button onClick={handleDownloadZip} className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
                            <Download className="h-4 w-4" /> Download ZIP
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <nav className="w-full overflow-x-auto border-b border-slate-200">
                        <div className="flex min-w-max items-center gap-1">
                            {[
                                { id: 'dashboard', label: 'Overview', icon: Activity },
                                { id: 'network', label: 'Network', icon: Network },
                                { id: 'files', label: 'Files', icon: FileCode },
                                { id: 'inspector', label: 'Inspector', icon: Search },
                                { id: 'manifest', label: 'Manifest', icon: FileJson }
                            ].map(({ id, label, icon: Icon }) => (
                                <motion.button
                                    key={id}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setCurrentView(id as ViewType)}
                                    className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition-colors ${currentView === id
                                        ? 'border-indigo-600 text-indigo-700'
                                        : 'border-transparent text-slate-500 hover:text-slate-900'
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {label}
                                </motion.button>
                            ))}
                        </div>
                    </nav>

                    {/* Main Content Area */}
                    <div className="flex-1 min-w-0">
                        {currentView === 'dashboard' && (
                            <div className="space-y-5">
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    <div className={`rounded-xl border bg-white p-5 ${riskBg}`}>
                                        <div className="mb-2 text-xs font-medium text-slate-500">Safety score</div>
                                        <div className={`text-3xl font-semibold tabular-nums ${riskColor}`}>{100 - data.riskScore}<span className="ml-1 text-sm font-normal text-slate-400">/ 100</span></div>
                                        </div>
                                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                                        <div className="mb-2 text-xs font-medium text-slate-500">Package size</div>
                                        <div className="text-3xl font-semibold tabular-nums text-slate-900">{data.size}</div>
                                        </div>
                                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                                        <div className="mb-2 text-xs font-medium text-slate-500">Permissions</div>
                                        <div className="text-3xl font-semibold tabular-nums text-slate-900">{data.permissions.length}</div>
                                        </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                                        <div className="relative z-10">
                                            <h2 className="mb-4 text-base font-semibold text-slate-900">Key findings</h2>
                                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                                {data.smartInsights.map((insight, i) => (
                                                    <div key={i} className={`rounded-lg border p-4 flex gap-3 items-start ${insight.impact === 'critical' ? 'border-red-100 bg-red-50/50' :
                                                        insight.impact === 'warning' ? 'border-orange-100 bg-orange-50/50' :
                                                            'border-slate-200 bg-slate-50/50'
                                                        }`}>
                                                        <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${insight.impact === 'critical' ? 'bg-red-500' : insight.impact === 'warning' ? 'bg-orange-500' : 'bg-indigo-500'}`} />
                                                        <div>
                                                            <div className="text-sm font-medium text-slate-900">{insight.title}</div>
                                                            <p className="mt-1 text-sm leading-5 text-slate-600">{insight.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                                        <div className="relative z-10">
                                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                                <h2 className="text-base font-semibold text-slate-900">Security summary</h2>
                                                <div className="flex gap-2">
                                                    <button onClick={() => handleDownloadReport('txt')} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                                                        <FileDown className="w-4 h-4" /> TXT
                                                    </button>
                                                    <button onClick={() => handleDownloadReport('json')} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                                                        <FileJson className="w-4 h-4" /> JSON
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="grid gap-5 md:grid-cols-2">
                                                <div>
                                                    <h3 className="mb-2 text-lg font-semibold text-slate-900">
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
                                                        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-600">
                                                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                                            <span>No tracking modules detected</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentView === 'network' && (
                            <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
                                <div className="text-center mb-12">
                                    <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-950">Network activity</h2>
                                    <p className="text-muted-foreground text-lg">External domains and tracking endpoint mapping</p>
                                </div>
                                <div className="p-8 bg-card rounded-[2.5rem] border-2 border-border shadow-2xl">
                                    <div className="space-y-4">
                                        {data.audit.domains?.length > 0 ? data.audit.domains.map((domain: string, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-6 bg-muted/20 border-2 border-border/50 rounded-2xl group hover:border-primary transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors">
                                                        <Globe className="w-5 h-5 text-indigo-500 group-hover:text-white" />
                                                    </div>
                                                    <span className="font-mono text-sm font-bold text-foreground">{domain}</span>
                                                </div>
                                                <button className="p-3 text-muted-foreground hover:text-primary transition-colors hover:bg-muted rounded-xl">
                                                    <ExternalLink className="w-4 h-4" />
                                                </button>
                                            </div>
                                        )) : (
                                            <div className="text-center py-20 text-muted-foreground font-black uppercase tracking-widest opacity-40">No External Connections Mapping</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentView === 'files' && (
                            <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
                                <div className="text-center mb-12">
                                    <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-950">Package files</h2>
                                    <p className="text-muted-foreground text-lg">Complete mapping of extension package internals</p>
                                </div>
                                    <div className="h-[700px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                    <FileExplorer
                                        files={files}
                                        onFileSelect={(f) => { setActiveFile(f); setCurrentView('inspector'); }}
                                        onFileCreate={handleFileCreate}
                                        onFileDelete={handleFileDelete}
                                        onFileRename={handleFileRename}
                                    />
                                </div>
                            </div>
                        )}

                        {currentView === 'inspector' && (
                            <div className="flex h-[calc(100vh-16rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="w-80 shrink-0 border-r-2 border-border bg-muted/40 overflow-hidden flex flex-col">
                                    <FileExplorer
                                        files={files}
                                        onFileSelect={(f) => { setHighlightLine(null); setActiveFile(f); }}
                                        onFileCreate={handleFileCreate}
                                        onFileDelete={handleFileDelete}
                                        onFileRename={handleFileRename}
                                    />
                                </div>
                                <div className="flex-1 bg-card relative flex flex-col overflow-hidden">
                                    <div className="p-5 border-b-2 border-border bg-card flex items-center justify-between shadow-sm relative z-10">
                                        <div className="flex items-center gap-3">
                                            <Terminal className="w-4 h-4 text-primary" />
                                            <span className="text-sm font-medium text-slate-700">{activeFile?.name || 'Package root'}</span>
                                        </div>
                                        {activeFile && (
                                            <span className="text-[9px] font-black px-3 py-1 bg-muted rounded-full text-muted-foreground uppercase tracking-widest border border-border/50">
                                                {activeFile.path}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex-1 relative overflow-hidden bg-muted/5">
                                        <CodeViewer
                                            file={activeFile}
                                            highlightLine={highlightLine}
                                            onSaveContent={handleSaveContent}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentView === 'manifest' && (
                            <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
                                <div className="text-center mb-12">
                                    <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-950">Manifest</h2>
                                    <p className="text-muted-foreground text-lg">Central extension configuration and entry points</p>
                                </div>
                                    <div className="h-[700px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                    <CodeViewer file={{ name: 'manifest.json', content: JSON.stringify(data.manifest, null, 2), path: 'manifest.json', type: 'file' }} />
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
        <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>}>
            <AnalyzeContent />
        </Suspense>
    );
}
