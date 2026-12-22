import { useEffect, useRef, useState } from 'react';
import { Download, FileBox, Music2 } from 'lucide-react';
import { mediaType } from '@/lib/media-types';
import type { FileNode } from './CodeExplorer';

export default function MediaPreview({ file, size }: { file: FileNode; size: string }) {
    const [url, setUrl] = useState('');
    const audio = useRef<HTMLAudioElement>(null);
    const [loop, setLoop] = useState(false);
    const [failed, setFailed] = useState(false);
    const mime = mediaType(file.name);
    const kind = mime?.split('/')[0];

    useEffect(() => {
        if (!(file.blob instanceof Blob) || !file.blob.size) return;
        const objectUrl = URL.createObjectURL(file.blob);
        setUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [file.blob]);

    const src = file.blob ? url : mime === 'image/svg+xml'
        ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(file.content ?? '')
        : file.content?.startsWith('data:image/') ? file.content : '';
    const error = () => setFailed(true);

    if ((kind === 'audio' || kind === 'video') && !src) {
        return (
            <div className="grid h-full place-items-center p-6 text-center text-slate-600" role="status">
                {file.recoveryFailed ? 'This file is empty or missing from the package.' : 'Loading media…'}
            </div>
        );
    }

    return (
        <div className="grid min-h-full place-items-center bg-linear-to-b from-slate-50 to-blue-50/70 p-5">
            <div className="flex w-full min-w-0 max-w-lg flex-col items-center gap-5 text-center">
                {failed || !kind ? (
                    <>
                        <FileBox size={40} className="text-slate-400" />
                        <p className="text-slate-600">This file can’t be previewed in this browser.</p>
                    </>
                ) : kind === 'audio' ? (
                    <div className="grid size-24 place-items-center rounded-3xl bg-linear-to-br from-sky-400 to-blue-700 text-white shadow-xl shadow-blue-200">
                        <Music2 size={44} />
                    </div>
                ) : kind === 'video' ? (
                    <video src={src || undefined} controls playsInline preload="metadata" onError={error} className="max-h-[38vh] w-full rounded-xl bg-black" />
                ) : (
                    // The package image is already local and may be an animated GIF or SVG.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src || undefined} alt={file.name} onError={error} className="max-h-[35vh] max-w-full rounded-lg object-contain" />
                )}
                <div className="max-w-full">
                    <h3 className="text-xl font-semibold break-all">{file.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{file.name.split('.').pop()?.toUpperCase()} · {size}</p>
                </div>
                {kind === 'audio' && !failed && src && <audio aria-label={file.name} src={src} controls preload="metadata" onError={error} className="w-full" ref={audio} loop={loop} />}
                {kind === 'audio' && !failed && src && (
                    <div className="flex items-center gap-4 text-sm text-slate-700">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={loop} onChange={e => setLoop(e.target.checked)} /> Loop
                        </label>
                        <select aria-label="Playback speed" defaultValue="1" className="rounded-lg border border-slate-200 bg-white px-2 py-1"
                            onChange={e => { if (audio.current) audio.current.playbackRate = Number(e.target.value); }}>
                            {[0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
                        </select>
                    </div>
                )}
                {src && <a href={src} download={file.name} className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-xs hover:bg-blue-50"><Download size={16} /> Download file</a>}
            </div>
        </div>
    );
}
