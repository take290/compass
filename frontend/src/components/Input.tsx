import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    helpText?: string;
    error?: string;
    leftIcon?: ReactNode;
    rightAdornment?: ReactNode;
};

const Input = forwardRef<HTMLInputElement, Props>(function Input(
    { label, helpText, error, leftIcon, rightAdornment, style, id, ...rest },
    ref,
) {
    const inputId = id ?? (label ? `input-${label.replace(/\s+/g, '-')}` : undefined);
    const hasError = !!error;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {label && (
                <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {label}
                </label>
            )}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'var(--bg)',
                border: `1px solid ${hasError ? 'var(--danger)' : 'var(--border-strong)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '0 14px', height: 46,
                transition: 'border-color 0.15s, box-shadow 0.15s',
            }}
                onFocus={e => {
                    e.currentTarget.style.borderColor = hasError ? 'var(--danger)' : 'var(--brand)';
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? 'var(--danger-soft)' : 'var(--brand-soft)'}`;
                }}
                onBlur={e => {
                    e.currentTarget.style.borderColor = hasError ? 'var(--danger)' : 'var(--border-strong)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            >
                {leftIcon && <span style={{ display: 'inline-flex', color: 'var(--text-muted)' }}>{leftIcon}</span>}
                <input
                    ref={ref}
                    id={inputId}
                    {...rest}
                    style={{
                        border: 'none', outline: 'none', background: 'transparent',
                        fontSize: 14, fontFamily: 'inherit', color: 'var(--text-primary)',
                        flex: 1, height: '100%', padding: 0,
                        ...style,
                    }}
                />
                {rightAdornment}
            </div>
            {(helpText || error) && (
                <span style={{ fontSize: 12, color: hasError ? 'var(--danger)' : 'var(--text-muted)' }}>
                    {error || helpText}
                </span>
            )}
        </div>
    );
});

export default Input;
