import { CSSProperties, HTMLAttributes, ReactNode } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    hoverable?: boolean;
    padding?: number | string;
    tone?: 'default' | 'muted' | 'brand';
};

export default function Card({
    children,
    hoverable = false,
    padding,
    tone = 'default',
    style,
    onMouseEnter,
    onMouseLeave,
    ...rest
}: Props) {
    const toneStyle: CSSProperties =
        tone === 'muted' ? { background: 'var(--surface)' }
            : tone === 'brand' ? { background: 'var(--brand-soft)', borderColor: 'var(--brand-soft)' }
                : { background: 'var(--bg)' };

    return (
        <div
            {...rest}
            style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                padding: padding,
                ...toneStyle,
                ...style,
            }}
            onMouseEnter={e => {
                if (hoverable) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                }
                onMouseEnter?.(e);
            }}
            onMouseLeave={e => {
                if (hoverable) {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                }
                onMouseLeave?.(e);
            }}
        >
            {children}
        </div>
    );
}
