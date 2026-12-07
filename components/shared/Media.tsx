import Image from 'next/image';
export function Media({ url, alt = '', title = '', ratio = '16/9', priority = false, sizes = '(max-width: 600px) 100vw, (max-width: 1024px) 60vw, 45vw' }: {
    url?: string;
    alt?: string;
    title?: string;
    ratio?: string;
    priority?: boolean;
    sizes?: string;
}) {
    return <div className="media" style={{ aspectRatio: ratio }}>{url ? <Image src={url} alt={alt} fill sizes={sizes} priority={priority} unoptimized={!url.startsWith('/') && !url.startsWith('https://cdn.sanity.io/') && !url.startsWith('https://image.mux.com/')}/> : <span>{title}</span>}</div>;
}
