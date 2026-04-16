import { Link, useNavigate } from 'react-router-dom';
import { Award, ChevronLeft, TrendingUp, CheckCircle, Clock, MapPin } from 'lucide-react';

const USER = {
    name: '山本 そら',
    avatar: 'https://i.pravatar.cc/80?img=47',
    score: 1240,
    rank: 'シルバー',
    nextRank: 'ゴールド',
    nextScore: 2000,
    discount: 12,
    totalStays: 7,
    totalSavings: 18400,
    streak: 4,
};

const HISTORY = [
    { id: 1, title: '海が見える一棟貸し', location: '神奈川県 葉山町', date: '2026年2月15〜20日', score: '+120pt', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&q=80', status: '完了' },
    { id: 2, title: '古民家リノベ・囲炉裏付き', location: '長野県 松本市', date: '2025年12月21〜25日', score: '+80pt', img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=200&q=80', status: '完了' },
    { id: 3, title: 'サウナ付きログハウス', location: '山梨県 河口湖', date: '2025年9月10〜12日', score: '+100pt', img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=200&q=80', status: '完了' },
];

const BADGES = [
    { name: '初回完了', icon: '🎉', desc: '初めての宿泊', earned: true },
    { name: 'きれいな部屋', icon: '🧹', desc: '全クエストクリア×3泊', earned: true },
    { name: '常連', icon: '🌟', desc: '5泊以上達成', earned: true },
    { name: 'グループ王', icon: '👥', desc: '5人以上のグループで幹事', earned: false },
    { name: 'プラチナ', icon: '💎', desc: '2000pt以上', earned: false },
    { name: 'スーパーゲスト', icon: '🏆', desc: '評価5.0を3回', earned: false },
];

export default function ProfilePage() {
    const navigate = useNavigate();
    const progress = (USER.score / USER.nextScore) * 100;

    return (
        <div style={{ background: 'var(--bg-soft)', minHeight: '100vh' }}>
            {/* ヘッダー */}
            <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 600, fontSize: 14 }}>
                    <ChevronLeft size={20} />戻る
                </button>
                <span style={{ fontSize: 18, fontWeight: 700 }}>マイページ</span>
            </header>

            <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>

                {/* プロフィールカード */}
                <div style={{ background: 'white', borderRadius: 24, padding: 32, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', marginBottom: 24 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28 }}>
                        <div style={{ position: 'relative' }}>
                            <img src={USER.avatar} alt={USER.name} style={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid var(--brand)', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--brand)', color: 'white', fontSize: 12, width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
                                {USER.rank === 'シルバー' ? '🥈' : USER.rank === 'ゴールド' ? '🥇' : '💎'}
                            </div>
                        </div>
                        <div style={{ flex: 1 }}>
                            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>{USER.name}</h1>
                            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>{USER.rank}ランク · {USER.totalStays}泊達成</div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#EFF6FF', color: 'var(--brand)', padding: '6px 14px', borderRadius: 20, fontSize: 14, fontWeight: 700 }}>
                                <TrendingUp size={14} />現在 {USER.discount}%OFF 適用中
                            </div>
                        </div>
                        <Link to="/quest">
                            <button style={{ background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 12, padding: '12px 20px', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                                クエストを報告
                            </button>
                        </Link>
                    </div>

                    {/* スコアバー */}
                    <div style={{ marginBottom: 20 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <span style={{ fontWeight: 700, fontSize: 15 }}>マナースコア</span>
                            <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--brand)' }}>{USER.score.toLocaleString()}<span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginLeft: 4 }}>/ {USER.nextScore}pt</span></span>
                        </div>
                        <div style={{ background: 'var(--border)', borderRadius: 100, height: 10, overflow: 'hidden' }}>
                            <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, var(--brand), #0EA5E9)', borderRadius: 100, transition: 'width 1s ease' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{USER.rank}</span>
                            <span style={{ fontSize: 12, color: 'var(--brand)', fontWeight: 700 }}>次のランク：{USER.nextRank}まであと {USER.nextScore - USER.score}pt</span>
                        </div>
                    </div>

                    {/* 統計 */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                        {[
                            { label: '総宿泊数', value: `${USER.totalStays}泊`, icon: '🏠' },
                            { label: '節約できた金額', value: `¥${USER.totalSavings.toLocaleString()}`, icon: '💰' },
                            { label: '連続クリア', value: `${USER.streak}回`, icon: '🔥' },
                        ].map(s => (
                            <div key={s.label} style={{ textAlign: 'center', background: 'var(--bg-soft)', borderRadius: 12, padding: '16px 12px' }}>
                                <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
                                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 2 }}>{s.value}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* バッジ */}
                <div style={{ background: 'white', borderRadius: 24, padding: 28, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', marginBottom: 24 }}>
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Award size={20} color="var(--brand)" /> バッジコレクション
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                        {BADGES.map(b => (
                            <div key={b.name} style={{ textAlign: 'center', padding: '16px 10px', borderRadius: 14, border: `1px solid ${b.earned ? '#BFDBFE' : 'var(--border)'}`, background: b.earned ? '#EFF6FF' : 'var(--bg-soft)', opacity: b.earned ? 1 : 0.5 }}>
                                <div style={{ fontSize: 28, marginBottom: 6 }}>{b.earned ? b.icon : '🔒'}</div>
                                <div style={{ fontWeight: 700, fontSize: 12, color: b.earned ? 'var(--brand)' : 'var(--text-secondary)', marginBottom: 2 }}>{b.name}</div>
                                <div style={{ fontSize: 10, color: 'var(--text-light)' }}>{b.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 宿泊履歴 */}
                <div style={{ background: 'white', borderRadius: 24, padding: 28, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Clock size={20} color="var(--brand)" /> 宿泊履歴
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {HISTORY.map(h => (
                            <Link to={`/listing/${h.id}`} key={h.id} style={{ textDecoration: 'none' }}>
                                <div style={{ display: 'flex', gap: 16, padding: '16px', border: '1px solid var(--border)', borderRadius: 14, cursor: 'pointer', transition: 'background 0.15s' }}
                                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-soft)')}
                                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                                >
                                    <img src={h.img} alt={h.title} style={{ width: 72, height: 72, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>{h.title}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                                            <MapPin size={11} />{h.location}
                                        </div>
                                        <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{h.date}</div>
                                    </div>
                                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                        <div style={{ color: '#10B981', fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{h.score}</div>
                                        <span style={{ background: '#DCFCE7', color: '#15803D', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                                            <CheckCircle size={10} style={{ display: 'inline', marginRight: 3 }} />{h.status}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
