const formats = new Map(Object.entries({
    mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg',
    opus: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
    weba: 'audio/webm', mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm',
    mov: 'video/quicktime', ogv: 'video/ogg', mkv: 'video/x-matroska',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
    svg: 'image/svg+xml', webp: 'image/webp', ico: 'image/x-icon',
    avif: 'image/avif', bmp: 'image/bmp', apng: 'image/apng',
}));

export function mediaType(filename: string) {
    return formats.get(filename.split('.').pop()?.toLowerCase() ?? '');
}
