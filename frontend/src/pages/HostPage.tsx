import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle, XCircle, Clock, Image } from 'lucide-react';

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
    const navigate = useNavigate();
    const [approved, setApproved] = useState<Set<number>>(new Set());
    const [rejected, setRejected] = useState<Set<number>>(new Set());
    const [activeTab, setActiveTab] = useState<'pending' | 'done'>('pending');
    const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

    const handleApprove = (id: number) => {
        setApproved(s => new Set([...s, id]));
    };
    const handleReject = (id: number) => {
        setRejected(s => new Set([...s, id]));
    };

    const pending = PENDING_QUESTS.filter(q => !approved.has(q.id) && !rejected.has(q.id));
    const done = [...PENDING_QUESTS.filter(q => approved.has(q.id) || rejected.has(q.id)), ...APPROVED_QUESTS];

    return (
        <div style={{ background: 'var(--bg-soft)', minHeight: '100vh' }}>
            {/* 写真モーダル */}
            {previewPhoto && (
                <div
                    onClick={() => setPreviewPhoto(null)}
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                    <img src={previewPhoto} alt="proof" style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: 16, objectFit: 'contain' }} />
                    <div style={{ position: 'absolute', top: 20, right: 20, color: 'white', fontSize: 32, lineHeight: 1 }}>×</div>
                </div>
            )}

            {/* ヘッダー */}
            <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 600, fontSize: 14 }}>
                    <ChevronLeft size={20} />戻る
                </button>
                <span style={{ fontSize: 18, fontWeight: 700 }}>ホスト管理画面</span>
                <div style={{ marginLeft: 'auto', background: '#FEF9C3', color: '#CA8A04', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                    ⏳ 承認待ち {pending.length}件
                </div>
            </header>

            <div style={{ maxWidth: 760, margin: '0 auto', padding: '32px 24px 80px' }}>

                {/* 統計 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
                    {[
                        { label: '今月の承認数', value: `${approved.size + 2}件`, color: '#10B981', bg: '#DCFCE7', icon: '✅' },
                        { label: '送金済み報酬', value: `¥${((approved.size + 2) * 175).toLocaleString()}`, color: '#3B82F6', bg: '#EFF6FF', icon: '💸' },
                        { label: '平均評価', value: '4.97 ★', color: '#FBBF24', bg: '#FFFBEB', icon: '⭐' },
                    ].map(s => (
                        <div key={s.label} style={{ background: s.bg, borderRadius: 16, padding: '20px 18px', border: `1px solid ${s.color}30` }}>
                            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
                            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* タブ */}
                <div style={{ display: 'flex', gap: 0, marginBottom: 24, background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: 4, overflow: 'hidden' }}>
                    {[
                        { key: 'pending', label: `承認待ち（${pending.length}件）` },
                        { key: 'done', label: `処理済み（${done.length}件）` },
                    ].map(tab => (
                        <button key={tab.key} onClick={() => setActiveTab(tab.key as 'pending' | 'done')} style={{ flex: 1, padding: '10px', borderRadius: 8, border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'all 0.15s', background: activeTab === tab.key ? 'var(--brand)' : 'transparent', color: activeTab === tab.key ? 'white' : 'var(--text-secondary)' }}>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* クエストカード */}
                {activeTab === 'pending' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {pending.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-secondary)' }}>
                                <CheckCircle size={48} color="#10B981" style={{ marginBottom: 16 }} />
                                <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8, color: 'var(--text-primary)' }}>全件承認済み！</div>
                                <div style={{ fontSize: 14 }}>現在、承認待ちのクエストはありません。</div>
                            </div>
                        ) : pending.map(q => (
                            <div key={q.id} style={{ background: 'white', borderRadius: 20, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--border)', background: '#FFFBEB' }}>
                                    <Clock size={15} color="#CA8A04" />
                                    <span style={{ fontSize: 12, fontWeight: 700, color: '#CA8A04' }}>承認待ち</span>
                                    <span style={{ fontSize: 12, color: 'var(--text-secondary)', marginLeft: 'auto' }}>{q.date}</span>
                                </div>
                                <div style={{ padding: '20px', display: 'flex', gap: 16 }}>
                                    {/* 写真 */}
                                    <div
                                        onClick={() => setPreviewPhoto(q.photo)}
                                        style={{ position: 'relative', width: 120, height: 120, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', flexShrink: 0, cursor: 'pointer' }}
                                    >
                                        <img src={q.photo} alt="proof" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' }}
                                            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.3)')}
                                            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,0,0,0)')}
                                        >
                                            <Image size={20} color="white" style={{ opacity: 0 }} className="preview-icon" />
                                        </div>
                                        <div style={{ position: 'absolute', bottom: 4, right: 4, background: 'rgba(0,0,0,0.5)', color: 'white', fontSize: 10, padding: '2px 6px', borderRadius: 10, fontWeight: 600 }}>タップで拡大</div>
                                    </div>

                                    {/* 情報 */}
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                                            <img src={q.avatar} alt={q.guest} style={{ width: 32, height: 32, borderRadius: '50%' }} />
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: 14 }}>{q.guest}</div>
                                                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{q.property}</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                                            <span style={{ background: '#EFF6FF', color: 'var(--brand)', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>📋 {q.task}</span>
                                            <span style={{ background: '#DCFCE7', color: '#15803D', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>💸 ¥{q.reward} 報酬</span>
                                            <span style={{ background: '#F3E8FF', color: '#7C3AED', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>+{q.score}pt</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: 10 }}>
                                            <button
                                                onClick={() => handleApprove(q.id)}
                                                style={{ flex: 1, background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'opacity 0.15s' }}
                                                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                                                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                                            >
                                                <CheckCircle size={15} /> 承認・送金
                                            </button>
                                            <button
                                                onClick={() => handleReject(q.id)}
                                                style={{ flex: 1, background: 'white', color: '#EF4444', border: '1px solid #FCA5A5', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                                            >
                                                <XCircle size={15} /> 却下
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'done' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {done.map(q => {
                            const isApproved = approved.has(q.id) || (!rejected.has(q.id) && 'id' in q && q.id >= 4);
                            return (
                                <div key={q.id} style={{ background: 'white', borderRadius: 16, border: '1px solid var(--border)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: isApproved ? '#DCFCE7' : '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        {isApproved ? <CheckCircle size={20} color="#10B981" /> : <XCircle size={20} color="#EF4444" />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{q.guest} · {q.task}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{q.property} · {q.date}</div>
                                    </div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: isApproved ? '#10B981' : '#EF4444' }}>
                                        {isApproved ? `¥${q.reward} 送金` : '却下'}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
