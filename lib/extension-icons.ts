import type { FileNode } from '@/components/CodeExplorer';

type IconSet = string | Record<string, string>;
interface IconManifest {
    icons?: IconSet;
    action?: { default_icon?: IconSet };
    browser_action?: { default_icon?: IconSet };
    page_action?: { default_icon?: IconSet };
}

export function extensionIcons(manifest: IconManifest, files: FileNode[]): string[] {
    const sources = new Set<string>();
    for (const icons of [manifest?.icons, manifest?.action?.default_icon, manifest?.browser_action?.default_icon, manifest?.page_action?.default_icon]) {
        if (!icons) continue;
        const paths = typeof icons === 'string' ? [icons] :
            Object.entries(icons).sort(([a], [b]) => Number(b) - Number(a)).map(([, path]) => path);
        for (const path of paths) {
            if (typeof path !== 'string') continue;
            let nodes = files;
            let file: FileNode | undefined;
            for (const part of path.split('/').filter(part => part && part !== '.')) {
                file = nodes.find(node => node.name === part);
                if (!file) break;
                nodes = file.children ?? [];
            }
            if (!file?.content) continue;
            if (/\.svg$/i.test(file.name)) {
                sources.add('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(file.content));
            } else if (/^data:image\/(png|jpe?g|gif|webp|ico|x-icon|bmp|avif|apng);base64,/i.test(file.content)) {
                sources.add(file.content);
            }
        }
    }
    return [...sources];
}
