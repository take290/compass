import { ReactNode } from 'react';

type Props = {
    icon?: ReactNode;
    title: string;
    subtitle?: string;
    align?: 'left' | 'center';
    action?: ReactNode;
};

export default function SectionHeader({ icon, title, subtitle, align = 'left', action }: Props) {
    const centered = align === 'center';
    return (
        <div style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: centered ? 'center' : 'space-between',
            gap: 16, marginBottom: 32,
            textAlign: centered ? 'center' : 'left',
        }}>
            <div style={{ maxWidth: centered ? 680 : undefined }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: centered ? 'center' : 'flex-start', marginBottom: 6 }}>
                    {icon && <span style={{ color: 'var(--brand)', display: 'inline-flex' }}>{icon}</span>}
                    <h2 style={{
                        fontSize: 'var(--fs-3xl)', fontWeight: 800, margin: 0, color: 'var(--text-primary)',
                        letterSpacing: '-0.5px', lineHeight: 'var(--lh-tight)',
                    }}>{title}</h2>
                </div>
                {subtitle && (
                    <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0, lineHeight: 'var(--lh-normal)' }}>
                        {subtitle}
                    </p>
                )}
            </div>
            {action && <div>{action}</div>}
        </div>
    );
}
