import { CSSProperties } from 'react';

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizeMap: Record<Size, number> = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 };

type Props = {
    src?: string;
    alt: string;
    size?: Size;
    ring?: boolean;
    style?: CSSProperties;
};

export default function Avatar({ src, alt, size = 'md', ring = false, style }: Props) {
    const px = sizeMap[size];
    const initials = alt.trim().slice(0, 1).toUpperCase();

    return src ? (
        <img
            src={src}
            alt={alt}
            style={{
                width: px, height: px, borderRadius: '50%', objectFit: 'cover',
                border: ring ? '2px solid var(--bg)' : '1px solid var(--border)',
                boxShadow: ring ? 'var(--shadow-sm)' : undefined,
                flexShrink: 0,
                ...style,
            }}
        />
    ) : (
        <div
            aria-label={alt}
            style={{
                width: px, height: px, borderRadius: '50%',
                background: 'var(--brand-soft)', color: 'var(--brand-dark)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: px * 0.4, fontWeight: 700, flexShrink: 0,
                border: ring ? '2px solid var(--bg)' : '1px solid var(--border)',
                ...style,
            }}
        >
            {initials}
        </div>
    );
}
