'use client';

import MediaPreview from './MediaPreview';
import { mediaType } from '@/lib/media-types';
import { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
    File, Folder, ChevronRight, ChevronDown, Code, Image as ImageIcon,
    Music2, Film, Search, Plus, Trash2, Edit3, Save, X, FilePlus, FolderPlus,
    Maximize2, HardDrive, Terminal, Cpu, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FileNode {
    name: string;
    type: 'file' | 'folder';
    children?: FileNode[];
    content?: string;
    path: string;
    blob?: Blob;
    recoveryFailed?: boolean;
    isBinary?: boolean;
    size?: number; // In bytes
}

const formatSize = (bytes?: number) => {
    if (bytes === undefined) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }
    return `${size.toFixed(1)} ${units[unitIndex]}`;
};

interface FileExplorerProps {
    selectedPath?: string;
    files: FileNode[];
    onFileSelect: (file: FileNode) => void;
    onFileCreate: (parentPath: string, type: 'file' | 'folder') => void;
    onFileDelete: (path: string) => void;
    onFileRename: (path: string, newName: string) => void;
}

export default function FileExplorer({
    selectedPath,
    files,
    onFileSelect,
    onFileCreate,
    onFileDelete,
    onFileRename
}: FileExplorerProps) {
    const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root', '']));
    const [searchQuery, setSearchQuery] = useState('');
    const [renamingPath, setRenamingPath] = useState<string | null>(null);
    const [newName, setNewName] = useState('');

    const toggleFolder = (path: string) => {
        const newSet = new Set(expandedFolders);
        if (newSet.has(path)) newSet.delete(path);
        else newSet.add(path);
        setExpandedFolders(newSet);
    };

    const calculateTotalSize = (nodes: FileNode[]): number => {
        return nodes.reduce((acc, node) => {
            if (node.type === 'folder') return acc + calculateTotalSize(node.children || []);
            return acc + (node.size || 0);
        }, 0);
    };

    const filterNodes = (nodes: FileNode[]): FileNode[] => {
        if (!searchQuery) return nodes;
        return nodes.reduce((acc: FileNode[], node) => {
            const matches = node.name.toLowerCase().includes(searchQuery.toLowerCase());
            if (node.type === 'folder') {
                const childMatches = filterNodes(node.children || []);
                if (matches || childMatches.length > 0) {
                    acc.push({ ...node, children: childMatches });
                }
            } else if (matches) {
                acc.push(node);
            }
            return acc;
        }, []);
    };

    const handleRenameSubmit = (path: string) => {
        if (newName.trim()) {
            onFileRename(path, newName.trim());
        }
        setRenamingPath(null);
        setNewName('');
    };

    const renderNode = (node: FileNode, depth = 0) => {
        const isExpanded = !!searchQuery || expandedFolders.has(node.path);
        const isRenaming = renamingPath === node.path;

        if (node.type === 'folder') {
            return (
                <div key={`${node.path}-${node.type}`} className="select-none">
                    <div
                        className="group flex items-center justify-between rounded-lg px-3 py-3 hover:bg-blue-50 cursor-pointer transition-colors"
                        style={{ paddingLeft: `${depth * 1.2 + 1}rem` }}
                    >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0" onClick={() => toggleFolder(node.path)}>
                            <div className="w-4 h-4 flex items-center justify-center">
                                {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                            </div>
                            <Folder className={`w-4 h-4 ${isExpanded ? 'text-blue-600 fill-blue-100' : 'text-blue-500 fill-blue-50'}`} />
                            {isRenaming ? (
                                <input
                                    className="w-full rounded border border-indigo-300 bg-white px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-100"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    onBlur={() => handleRenameSubmit(node.path)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleRenameSubmit(node.path)}
                                />
                            ) : (
                                <span className={`truncate text-sm ${isExpanded ? 'font-medium text-slate-900' : 'text-slate-700'}`}>{node.name}</span>
                            )}
                        </div>
                        <div className="flex items-center gap-1.5 sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all shrink-0">
                            <button onClick={() => onFileCreate(node.path, 'file')} className="p-1 hover:bg-primary/10 rounded" title="New File"><FilePlus className="w-3 h-3 text-primary" /></button>
                            <button onClick={() => { setRenamingPath(node.path); setNewName(node.name); }} className="p-1 hover:bg-primary/10 rounded" title="Rename"><Edit3 className="w-3 h-3 text-primary" /></button>
                            <button onClick={() => onFileDelete(node.path)} className="p-1 hover:bg-red-500/10 rounded" title="Delete"><Trash2 className="w-3 h-3 text-red-500" /></button>
                        </div>
                    </div>
                    {isExpanded && (
                        <div className="relative">
                            {node.children?.map(child => renderNode(child, depth + 1))}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div
                key={`${node.path}-${node.type}`}
                className={`group flex items-center justify-between rounded-lg py-3 pr-2 cursor-pointer transition-colors ${selectedPath === node.path ? 'bg-blue-50 ring-1 ring-inset ring-blue-100' : 'hover:bg-slate-50'}`}
                style={{ paddingLeft: `${depth * 1.2 + 1.2}rem` }}
            >
                <div className="flex items-center gap-2.5 flex-1 min-w-0" onClick={() => onFileSelect(node)}>
                    <div className="w-4 h-4 flex items-center justify-center shrink-0">
                        {getLocationIcon(node.name)}
                    </div>
                    {isRenaming ? (
                        <input
                            className="w-full rounded border border-indigo-300 bg-white px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-100"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onBlur={() => handleRenameSubmit(node.path)}
                            onKeyDown={(e) => e.key === 'Enter' && handleRenameSubmit(node.path)}
                        />
                    ) : (
                        <div className="flex min-w-0 flex-1 items-baseline justify-between">
                            <span className="truncate text-sm text-slate-700 group-hover:text-slate-950">{node.name}</span>
                            <span className="ml-2 shrink-0 text-xs text-slate-400">{formatSize(node.size)}</span>
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-1.5 sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all shrink-0 ml-2">
                    <button onClick={() => { setRenamingPath(node.path); setNewName(node.name); }} className="p-1 hover:bg-primary/10 rounded" title="Rename"><Edit3 className="w-3 h-3 text-primary" /></button>
                    <button onClick={() => onFileDelete(node.path)} className="p-1 hover:bg-red-500/10 rounded" title="Delete"><Trash2 className="w-3 h-3 text-red-500" /></button>
                </div>
            </div>
        );
    };

    const filteredFiles = filterNodes(files);
    const totalSize = calculateTotalSize(files);
    const countFiles = (nodes: FileNode[]): number => nodes.reduce((count, node) => count + (node.type === 'file' ? 1 : countFiles(node.children || [])), 0);
    const fileCount = countFiles(files);

    return (
        <div className="flex h-full flex-col bg-white">
            <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold tracking-tight text-slate-900">Package files <span className="ml-1 rounded-lg bg-blue-100 px-2 py-1 text-xs text-blue-700">{fileCount}</span></h2>
                    <div className="flex items-center gap-1">
                        <button onClick={() => onFileCreate('', 'file')} title="New file" className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"><FilePlus className="h-4 w-4" /></button>
                        <button onClick={() => onFileCreate('', 'folder')} title="New folder" className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"><FolderPlus className="h-4 w-4" /></button>
                    </div>
                </div>

                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-indigo-600" />
                    <input
                        type="text"
                        placeholder="Search files"
                        className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
                {filteredFiles.map(node => renderNode(node))}
                {filteredFiles.length === 0 && (
                    <div className="p-8 text-center flex flex-col items-center gap-3">
                        <Search className="h-6 w-6 text-slate-300" />
                        <p className="text-sm text-slate-500">No matching files</p>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-500">
                <span>{fileCount} {fileCount === 1 ? 'file' : 'files'}</span>
                <span>{formatSize(totalSize)}</span>
            </div>
        </div>
    );
}

function getLocationIcon(filename: string) {
    const ext = filename?.split('.').pop()?.toLowerCase();
    const mime = mediaType(filename);
    if (mime?.startsWith('audio/')) return <Music2 size={16} className="text-blue-600" />;
    if (mime?.startsWith('video/')) return <Film size={16} className="text-rose-500" />;
    if (mime?.startsWith('image/')) return <ImageIcon size={16} className="text-purple-500" />;
    switch (ext) {
        case 'json':
            return <span className="text-[11px] font-semibold text-amber-500 flex items-center h-4 w-4 justify-center">{'{}'}</span>;
        case 'js':
        case 'ts':
        case 'tsx':
        case 'jsx':
            return <span className="text-[11px] font-semibold text-blue-500 flex items-center h-4 w-4 justify-center">JS</span>;
        case 'css':
            return <span className="text-[11px] font-semibold text-sky-500 flex items-center h-4 w-4 justify-center">#</span>;
        case 'md':
            return <FileText className="w-3.5 h-3.5 text-indigo-500" />;
        default:
            return <File className="w-3.5 h-3.5 text-muted-foreground/40" />;
    }
}

interface CodeViewerProps {
    file: FileNode | null;
    highlightLine?: number | null;
    onSaveContent?: (path: string, content: string) => void | false;
}

export function CodeViewer({ file, highlightLine, onSaveContent }: CodeViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState('');

    useEffect(() => {
        if (file) {
            setEditContent(file.content || '');
            setIsEditing(false);
        }
    }, [file]);

    useEffect(() => {
        if (highlightLine && containerRef.current && !isEditing) {
            const timer = setTimeout(() => {
                const lines = containerRef.current?.querySelectorAll('.prism-line');
                const targetLine = lines?.[highlightLine - 1] as HTMLElement;
                if (targetLine) {
                    targetLine.scrollIntoView({ behavior: 'auto', block: 'center' });
                }
            }, 30);
            return () => clearTimeout(timer);
        }
    }, [highlightLine, file, isEditing]);

    if (!file) {
        return (
            <div className="flex h-full flex-1 items-center justify-center bg-white px-6 py-12 text-center">
                <div>
                    <Code className="mx-auto h-6 w-6 text-slate-300" />
                    <h3 className="mt-3 text-sm font-medium text-slate-700">Select a file to inspect</h3>
                    <p className="mt-1 text-sm text-slate-500">Choose a file from the list to view its contents.</p>
                </div>
            </div>
        );
    }

    const extension = file.name?.split('.').pop()?.toLowerCase() || 'text';
    const preview = !!file.blob || !!mediaType(file.name) || file.isBinary;
    const languageMap: Record<string, string> = {
        'js': 'javascript',
        'ts': 'typescript',
        'json': 'json',
        'html': 'html',
        'css': 'css',
        'md': 'markdown'
    };

    const handleSave = () => {
        if (onSaveContent) {
            if (onSaveContent(file.path, editContent) === false) return;
        }
        setIsEditing(false);
    };

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-[#14223a] px-4 py-3 text-slate-100">
                <h2 className="flex min-w-0 flex-1 items-center gap-3 text-sm font-medium">
                    <Terminal className="size-5 shrink-0 text-blue-300" />
                    <span className="truncate" title={file.path}>{file.path}</span>
                </h2>
                <div className="flex items-center gap-2">
                    {onSaveContent && !preview && (
                        <AnimatePresence mode="wait">
                            {isEditing ? (
                                <motion.div
                                    key="save-cancel"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex items-center gap-2"
                                >
                                    <button
                                        onClick={() => { setIsEditing(false); setEditContent(file.content || ''); }}
                                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-500/20 px-3 py-2 text-sm font-medium text-blue-100 hover:bg-blue-600"
                                    >
                                        <X className="w-3.5 h-3.5" /> Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-500/20 px-3 py-2 text-sm font-medium text-blue-100 hover:bg-blue-600"
                                    >
                                        <Save className="w-3.5 h-3.5" /> Save locally
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.button
                                    key="edit"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onClick={() => setIsEditing(true)}
                                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-500/20 px-3 py-2 text-sm font-medium text-blue-100 hover:bg-blue-600"
                                >
                                    <Edit3 className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" /> Edit
                                </motion.button>
                            )}
                        </AnimatePresence>
                    )}
                </div>
            </div>

            <div ref={containerRef} className="flex-1 overflow-auto bg-card relative scroller-premium">
                {preview ? (
                    <MediaPreview key={file.path} file={file} size={formatSize(file.size)} />
                ) : isEditing ? (
                    <div className="w-full h-full relative">
                        <textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="w-full h-full p-5 bg-[#0c172b] text-slate-100 font-mono text-[13px] outline-none resize-none leading-loose selection:bg-primary/30"
                            style={{ fontFamily: '"SF Mono", "Fira Code", monospace' }}
                            placeholder="Enter code payload..."
                        />
                        <div className="absolute bottom-10 right-10 flex gap-4 pointer-events-none">
                            <div className="px-4 py-2 bg-card/80 backdrop-blur border border-border/50 rounded-xl shadow-2xl">
                                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Lines: {editContent.split('\n').length}</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <SyntaxHighlighter
                        language={languageMap[extension] || 'text'}
                        style={vscDarkPlus}
                        customStyle={{
                            margin: 0,
                            padding: '1.25rem 0.75rem',
                            background: '#0c172b',
                            height: '100%',
                            fontSize: '13px',
                            lineHeight: '1.7',
                            fontFamily: '"SF Mono", "Fira Code", monospace'
                        }}
                        showLineNumbers={true}
                        lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: '#8093b2', textAlign: 'right' }}
                        wrapLines={true}
                        lineProps={(line) => {
                            const style: any = { display: 'block' };
                            if (line === highlightLine) {
                                Object.assign(style, {
                                    backgroundColor: 'rgba(79, 70, 229, 0.15)',
                                    borderLeft: '4px solid var(--primary)',
                                    marginRight: '2rem'
                                });
                            }
                            return { style, className: 'prism-line' };
                        }}
                    >
                        {file.content || '// Empty Data Stream'}
                    </SyntaxHighlighter>
                )}
            </div>
        </div>
    );
}
