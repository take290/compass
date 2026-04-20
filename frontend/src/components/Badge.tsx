import { CSSProperties, ReactNode } from 'react';

type Variant = 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
type Size = 'sm' | 'md';

type Props = {
    children: ReactNode;
    variant?: Variant;
    size?: Size;
    leftIcon?: ReactNode;
    style?: CSSProperties;
};

const variantMap: Record<Variant, { bg: string; color: string; border: string }> = {
    brand: { bg: 'var(--brand-soft)', color: 'var(--brand-dark)', border: 'var(--brand-soft)' },
    accent: { bg: 'var(--accent-soft)', color: 'var(--accent-dark)', border: 'var(--accent-soft)' },
    success: { bg: 'var(--success-soft)', color: 'var(--success)', border: 'var(--success-soft)' },
    warning: { bg: 'var(--warning-soft)', color: 'var(--warning)', border: 'var(--warning-soft)' },
    danger: { bg: 'var(--danger-soft)', color: 'var(--danger)', border: 'var(--danger-soft)' },
    info: { bg: 'var(--info-soft)', color: 'var(--info)', border: 'var(--info-soft)' },
    neutral: { bg: 'var(--surface-muted)', color: 'var(--text-secondary)', border: 'var(--border)' },
};

const sizeMap: Record<Size, { padding: string; fontSize: number; gap: number }> = {
    sm: { padding: '2px 8px', fontSize: 11, gap: 4 },
    md: { padding: '4px 12px', fontSize: 12, gap: 6 },
};

export default function Badge({ children, variant = 'brand', size = 'md', leftIcon, style }: Props) {
    const v = variantMap[variant];
    const s = sizeMap[size];
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: s.gap,
            background: v.bg, color: v.color, border: `1px solid ${v.border}`,
            padding: s.padding, fontSize: s.fontSize, fontWeight: 700,
            borderRadius: 'var(--radius-pill)', whiteSpace: 'nowrap',
            ...style,
        }}>
            {leftIcon}
            {children}
        </span>
    );
}
