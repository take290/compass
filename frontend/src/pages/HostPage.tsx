import { useState } from 'react';
import { CheckCircle, XCircle, Clock, Wallet, Star, X, ClipboardList, Sparkles } from 'lucide-react';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Avatar from '../components/Avatar';

const PENDING_QUESTS = [
    { id: 1, guest: '佐藤 あおい', avatar: 'https://i.pravatar.cc/40?img=5', task: 'ゴミまとめ', date: '2026/03/07 09:12', photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', property: '海が見える一棟貸し', reward: 200, score: 10 },
    { id: 2, guest: '田中 はると', avatar: 'https://i.pravatar.cc/40?img=12', task: '全消灯', date: '2026/03/07 09:28', photo: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&q=80', property: '海が見える一棟貸し', reward: 150, score: 10 },
    { id: 3, guest: '鈴木 みなみ', avatar: 'https://i.pravatar.cc/40?img=25', task: '施錠確認', date: '2026/03/06 11:45', photo: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80', property: '古民家リノベ', reward: 150, score: 10 },
];

const APPROVED_QUESTS = [
    { id: 4, guest: '高橋 れん', task: 'ゴミまとめ', date: '2026/03/05', property: 'サウナ付きログハウス', reward: 200 },
    { id: 5, guest: '伊藤 ひかる', task: '全消灯', date: '2026/03/04', property: 'サウナ付きログハウス', reward: 150 },
];

export default function HostPage() {
    const [approved, setApproved] = useState<Set<number>>(new Set());
    const [rejected, setRejected] = useState<Set<number>>(new Set());
    const [activeTab, setActiveTab] = useState<'pending' | 'done'>('pending');
    const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

    const handleApprove = (id: number) => setApproved(s => new Set([...s, id]));
    const handleReject = (id: number) => setRejected(s => new Set([...s, id]));

    const pending = PENDING_QUESTS.filter(q => !approved.has(q.id) && !rejected.has(q.id));
    const done = [...PENDING_QUESTS.filter(q => approved.has(q.id) || rejected.has(q.id)), ...APPROVED_QUESTS];

    const stats = [
        { label: '今月の承認数', value: `${approved.size + 2}件`, icon: <CheckCircle size={20} />, color: 'var(--success)', bg: 'var(--success-soft)' },
        { label: '送金済み報酬', value: `¥${((approved.size + 2) * 175).toLocaleString()}`, icon: <Wallet size={20} />, color: 'var(--info)', bg: 'var(--info-soft)' },
        { label: '平均評価', value: '4.97', icon: <Star size={20} />, color: 'var(--accent-dark)', bg: 'var(--accent-soft)' },
    ];

    return (
        <PageShell
            variant="minimal" backHref="/" backLabel="戻る"
            rightSlot={<Badge variant="warning" leftIcon={<Clock size={12} />}>承認待ち {pending.length}件</Badge>}
        >
            {previewPhoto && (
                <div
                    role="dialog" aria-modal="true"
                    onClick={() => setPreviewPhoto(null)}
                    style={{
                        position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.7)',
                        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
                        zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'zoom-out', padding: 32, animation: 'fadeIn 0.2s ease-out',
                    }}
                >
                    <img src={previewPhoto} alt="証拠写真" style={{ maxWidth: '90vw', maxHeight: '85vh', borderRadius: 'var(--radius-lg)', objectFit: 'contain', boxShadow: 'var(--shadow-xl)' }} />
                    <button
                        type="button" aria-label="閉じる"
                        onClick={e => { e.stopPropagation(); setPreviewPhoto(null); }}
                        style={{
                            position: 'absolute', top: 20, right: 20,
                            width: 44, height: 44, borderRadius: '50%',
                            background: 'var(--bg)', border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: 'var(--shadow-md)',
                        }}
                    >
                        <X size={20} color="var(--text-primary)" />
                    </button>
                </div>
            )}

            <div style={{ maxWidth: 820, margin: '0 auto', padding: '32px 24px 80px' }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 24px', letterSpacing: '-0.5px' }}>ホスト管理画面</h1>

                {/* 統計 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
                    {stats.map(s => (
                        <div key={s.label} style={{
                            background: s.bg, borderRadius: 'var(--radius-lg)', padding: '18px 20px',
                            border: `1px solid ${s.bg}`,
                        }}>
                            <div style={{ color: s.color, marginBottom: 6 }}>{s.icon}</div>
                            <div style={{ fontSize: 22, fontWeight: 800, color: s.color, letterSpacing: '-0.5px' }}>{s.value}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* タブ */}
                <div style={{
                    display: 'flex', gap: 4, marginBottom: 24,
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)', padding: 4,
                }}>
                    {[
                        { key: 'pending' as const, label: `承認待ち（${pending.length}件）` },
                        { key: 'done' as const, label: `処理済み（${done.length}件）` },
                    ].map(tab => {
                        const active = activeTab === tab.key;
                        return (
                            <button
                                key={tab.key} type="button" onClick={() => setActiveTab(tab.key)}
                                aria-pressed={active}
                                style={{
                                    flex: 1, padding: '10px', borderRadius: 'var(--radius-sm)',
                                    border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                                    transition: 'background 0.15s, color 0.15s', fontFamily: 'inherit',
                                    background: active ? 'var(--bg)' : 'transparent',
                                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                                    boxShadow: active ? 'var(--shadow-xs)' : 'none',
                                }}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {activeTab === 'pending' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {pending.length === 0 ? (
                            <Card padding={60} style={{ textAlign: 'center' }}>
                                <CheckCircle size={48} color="var(--success)" style={{ marginBottom: 16 }} />
                                <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6, color: 'var(--text-primary)' }}>全件承認済み！</div>
                                <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>現在、承認待ちのクエストはありません。</div>
                            </Card>
                        ) : pending.map(q => (
                            <Card key={q.id} padding={0}>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    padding: '12px 20px', borderBottom: '1px solid var(--border)',
                                    background: 'var(--warning-soft)',
                                }}>
                                    <Clock size={14} color="var(--warning)" />
                                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--warning)' }}>承認待ち</span>
                                    <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{q.date}</span>
                                </div>
                                <div style={{ padding: 20, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                                    <button
                                        type="button" aria-label="証拠写真を拡大"
                                        onClick={() => setPreviewPhoto(q.photo)}
                                        style={{
                                            position: 'relative', width: 124, height: 124,
                                            borderRadius: 'var(--radius-md)', overflow: 'hidden',
                                            border: '1px solid var(--border)', flexShrink: 0,
                                            cursor: 'zoom-in', padding: 0, background: 'none',
                                        }}
                                    >
                                        <img src={q.photo} alt={`${q.guest}の証拠写真`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                                        <div style={{
                                            position: 'absolute', bottom: 6, right: 6,
                                            background: 'rgba(17,24,39,0.7)', color: 'white',
                                            fontSize: 10, padding: '2px 8px', borderRadius: 'var(--radius-pill)', fontWeight: 600,
                                        }}>拡大</div>
                                    </button>

                                    <div style={{ flex: 1, minWidth: 220 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                            <Avatar src={q.avatar} alt={q.guest} size="sm" />
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: 14 }}>{q.guest}</div>
                                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{q.property}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
                                            <Badge variant="info" size="sm" leftIcon={<ClipboardList size={11} />}>{q.task}</Badge>
                                            <Badge variant="success" size="sm" leftIcon={<Wallet size={11} />}>¥{q.reward} 報酬</Badge>
                                            <Badge variant="brand" size="sm" leftIcon={<Sparkles size={11} />}>+{q.score}pt</Badge>
                                        </div>
                                        <div style={{ display: 'flex', gap: 10 }}>
                                            <Button onClick={() => handleApprove(q.id)} size="sm" leftIcon={<CheckCircle size={14} />} style={{ flex: 1 }}>
                                                承認・送金
                                            </Button>
                                            <Button onClick={() => handleReject(q.id)} size="sm" variant="outline" leftIcon={<XCircle size={14} />} style={{ flex: 1, color: 'var(--danger)', borderColor: 'var(--danger)' }}>
                                                却下
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {activeTab === 'done' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {done.map(q => {
                            const isApproved = approved.has(q.id) || (!rejected.has(q.id) && q.id >= 4);
                            return (
                                <Card key={q.id} padding="14px 18px" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: '50%',
                                        background: isApproved ? 'var(--success-soft)' : 'var(--danger-soft)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        {isApproved
                                            ? <CheckCircle size={20} color="var(--success)" />
                                            : <XCircle size={20} color="var(--danger)" />}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2, color: 'var(--text-primary)' }}>{q.guest} · {q.task}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{q.property} · {q.date}</div>
                                    </div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: isApproved ? 'var(--success)' : 'var(--danger)', flexShrink: 0 }}>
                                        {isApproved ? `¥${q.reward} 送金` : '却下'}
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </PageShell>
    );
}
