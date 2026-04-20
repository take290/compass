import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, Menu, User, ArrowLeft } from 'lucide-react';

type Props = {
    children: ReactNode;
    variant?: 'full' | 'minimal';
    backHref?: string;
    backLabel?: string;
    rightSlot?: ReactNode;
    hideFooter?: boolean;
    showSearch?: boolean;
};

export default function PageShell({
    children,
    variant = 'full',
    backHref,
    backLabel,
    rightSlot,
    hideFooter = false,
    showSearch = false,
}: Props) {
    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text-primary)' }}>
            {variant === 'full' ? <FullNav showSearch={showSearch} /> : <MinimalNav backHref={backHref} backLabel={backLabel} rightSlot={rightSlot} />}
            <main>{children}</main>
            {!hideFooter && <Footer />}
        </div>
    );
}

function FullNav({ showSearch }: { showSearch: boolean }) {
    const [q, setQ] = useState('');
    return (
        <nav
            aria-label="メインナビゲーション"
            style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(255,255,255,0.85)',
                borderBottom: '1px solid var(--border)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}
        >
            <div style={{
                maxWidth: 1280, margin: '0 auto', padding: '0 32px',
                height: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20,
            }}>
                <Link to="/" aria-label="ホーム" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <div style={{
                        width: 34, height: 34, background: 'var(--brand)', borderRadius: 10,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: 'var(--shadow-sm)',
                    }}>
                        <MapPin size={18} color="white" />
                    </div>
                    <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>compass</span>
                </Link>

                {showSearch && (
                    <div
                        role="search"
                        style={{
                            display: 'flex', alignItems: 'center', gap: 0,
                            border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-pill)',
                            boxShadow: 'var(--shadow-xs)', overflow: 'hidden', flex: 1, maxWidth: 520,
                            transition: 'box-shadow 0.2s, border-color 0.2s', background: 'var(--bg)',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = 'var(--brand)'; }}
                        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
                    >
                        <input
                            placeholder="行き先を検索"
                            aria-label="行き先"
                            value={q}
                            onChange={e => setQ(e.target.value)}
                            style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, background: 'transparent', padding: '12px 20px', flex: 1, color: 'var(--text-primary)' }}
                        />
                        <div style={{ width: 1, height: 22, background: 'var(--border)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, padding: '0 14px', whiteSpace: 'nowrap' }}>いつでも</span>
                        <div style={{ width: 1, height: 22, background: 'var(--border)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, padding: '0 14px', whiteSpace: 'nowrap' }}>ゲスト</span>
                        <button
                            aria-label="検索"
                            style={{
                                margin: '6px', width: 38, height: 38, background: 'var(--brand)', borderRadius: '50%',
                                border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', flexShrink: 0, transition: 'background 0.15s',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.background = 'var(--brand-dark)')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'var(--brand)')}
                        >
                            <Search size={16} color="white" />
                        </button>
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                    <Link to="/how-it-works"><NavLink label="仕組み" /></Link>
                    <Link to="/quest"><NavLink label="クエスト" /></Link>
                    <Link to="/host"><NavLink label="ホスト" /></Link>
                    <Link to="/profile" aria-label="プロフィール" style={{ textDecoration: 'none' }}>
                        <button
                            style={{
                                marginLeft: 6, display: 'flex', alignItems: 'center', gap: 10,
                                padding: '6px 8px 6px 14px', borderRadius: 'var(--radius-pill)',
                                border: '1px solid var(--border-strong)', background: 'var(--bg)',
                                cursor: 'pointer', boxShadow: 'var(--shadow-xs)',
                                transition: 'box-shadow 0.15s, border-color 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = 'var(--brand)'; }}
                            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
                        >
                            <Menu size={15} color="var(--text-secondary)" />
                            <div style={{ width: 30, height: 30, background: 'var(--text-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={16} color="white" />
                            </div>
                        </button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ label }: { label: string }) {
    return (
        <span
            style={{
                padding: '10px 14px', fontSize: 14, fontWeight: 600,
                color: 'var(--text-secondary)', borderRadius: 'var(--radius-pill)',
                cursor: 'pointer', transition: 'background 0.15s, color 0.15s',
                display: 'inline-block',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-muted)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >{label}</span>
    );
}

function MinimalNav({ backHref, backLabel, rightSlot }: { backHref?: string; backLabel?: string; rightSlot?: ReactNode }) {
    return (
        <nav style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(255,255,255,0.9)',
            borderBottom: '1px solid var(--border)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                {backHref ? (
                    <Link to={backHref} style={{ textDecoration: 'none' }}>
                        <button style={{
                            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
                            border: '1px solid var(--border-strong)', background: 'var(--bg)',
                            borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                            fontSize: 13, fontWeight: 600, color: 'var(--text-primary)',
                            transition: 'border-color 0.15s, color 0.15s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.color = 'var(--brand-dark)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                        >
                            <ArrowLeft size={14} /> {backLabel ?? '戻る'}
                        </button>
                    </Link>
                ) : (
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, background: 'var(--brand)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MapPin size={16} color="white" />
                        </div>
                        <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)' }}>compass</span>
                    </Link>
                )}
                {rightSlot}
            </div>
        </nav>
    );
}

function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid var(--border)', padding: '32px 32px', background: 'var(--surface)',
            marginTop: 40,
        }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 26, height: 26, background: 'var(--brand)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <MapPin size={14} color="white" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>compass</span>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 8 }}>© 2026 Compass, Inc.</span>
                </div>
                <div style={{ display: 'flex', gap: 24 }}>
                    {['プライバシー', '利用規約', 'ヘルプ', 'お問い合わせ'].map(l => (
                        <a key={l} href="#"
                            style={{ fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--brand-dark)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                        >{l}</a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
