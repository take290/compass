import { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'accent';
type Size = 'sm' | 'md' | 'lg';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
};

const sizeMap: Record<Size, { padding: string; fontSize: number; height: number; gap: number; iconSize: number }> = {
    sm: { padding: '0 14px', fontSize: 13, height: 36, gap: 6, iconSize: 14 },
    md: { padding: '0 20px', fontSize: 14, height: 44, gap: 8, iconSize: 16 },
    lg: { padding: '0 28px', fontSize: 15, height: 52, gap: 10, iconSize: 18 },
};

function getVariantStyle(variant: Variant, disabled: boolean): CSSProperties {
    const base: CSSProperties = { transition: 'background-color 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s' };
    if (disabled) base.opacity = 0.5;

    switch (variant) {
        case 'primary':
            return { ...base, background: 'var(--brand)', color: 'var(--text-inverse)', border: '1px solid var(--brand)', boxShadow: 'var(--shadow-sm)' };
        case 'accent':
            return { ...base, background: 'var(--accent)', color: 'var(--text-inverse)', border: '1px solid var(--accent)', boxShadow: 'var(--shadow-sm)' };
        case 'outline':
            return { ...base, background: 'var(--bg)', color: 'var(--text-primary)', border: '1px solid var(--border-strong)' };
        case 'ghost':
            return { ...base, background: 'transparent', color: 'var(--text-primary)', border: '1px solid transparent' };
        case 'danger':
            return { ...base, background: 'var(--danger)', color: 'var(--text-inverse)', border: '1px solid var(--danger)', boxShadow: 'var(--shadow-sm)' };
    }
}

function getHoverStyle(variant: Variant): CSSProperties {
    switch (variant) {
        case 'primary': return { background: 'var(--brand-dark)', borderColor: 'var(--brand-dark)', boxShadow: 'var(--shadow-md)' };
        case 'accent': return { background: 'var(--accent-dark)', borderColor: 'var(--accent-dark)', boxShadow: 'var(--shadow-md)' };
        case 'outline': return { borderColor: 'var(--brand)', color: 'var(--brand-dark)', background: 'var(--brand-soft)' };
        case 'ghost': return { background: 'var(--surface-muted)' };
        case 'danger': return { background: '#B91C1C', borderColor: '#B91C1C', boxShadow: 'var(--shadow-md)' };
    }
}

export default function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    children,
    disabled,
    style,
    onMouseEnter,
    onMouseLeave,
    ...rest
}: Props) {
    const s = sizeMap[size];
    const isDisabled = disabled || loading;
    const variantStyle = getVariantStyle(variant, !!isDisabled);
    const hoverStyle = getHoverStyle(variant);

    return (
        <button
            {...rest}
            disabled={isDisabled}
            style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                gap: s.gap, padding: s.padding, height: s.height,
                fontSize: s.fontSize, fontWeight: 700, fontFamily: 'inherit',
                borderRadius: 'var(--radius-md)', cursor: isDisabled ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap', width: fullWidth ? '100%' : undefined,
                ...variantStyle, ...style,
            }}
            onMouseEnter={e => {
                if (!isDisabled) Object.assign(e.currentTarget.style, hoverStyle);
                onMouseEnter?.(e);
            }}
            onMouseLeave={e => {
                if (!isDisabled) Object.assign(e.currentTarget.style, variantStyle);
                onMouseLeave?.(e);
            }}
        >
            {loading ? <Loader2 size={s.iconSize} style={{ animation: 'spin 1s linear infinite' }} /> : leftIcon}
            {children}
            {!loading && rightIcon}
        </button>
    );
}
