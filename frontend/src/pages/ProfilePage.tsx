import { Link } from 'react-router-dom';
import { Award, TrendingUp, CheckCircle, Clock, MapPin, Home as HomeIcon, Wallet, Flame, Sparkles, PartyPopper, Star, Users, Gem, Trophy, Lock } from 'lucide-react';
import { ReactNode } from 'react';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Avatar from '../components/Avatar';
import RankBadge from '../components/RankBadge';

const USER = {
    name: '山本 そら',
    avatar: 'https://i.pravatar.cc/80?img=47',
    score: 1240,
    rank: 'silver' as const,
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

type BadgeItem = { name: string; icon: ReactNode; desc: string; earned: boolean };
const BADGES: BadgeItem[] = [
    { name: '初回完了', icon: <PartyPopper size={24} />, desc: '初めての宿泊', earned: true },
    { name: 'きれいな部屋', icon: <Sparkles size={24} />, desc: '全クエストクリア×3泊', earned: true },
    { name: '常連', icon: <Star size={24} />, desc: '5泊以上達成', earned: true },
    { name: 'グループ王', icon: <Users size={24} />, desc: '5人以上のグループで幹事', earned: false },
    { name: 'プラチナ', icon: <Gem size={24} />, desc: '2000pt以上', earned: false },
    { name: 'スーパーゲスト', icon: <Trophy size={24} />, desc: '評価5.0を3回', earned: false },
];

const STATS = [
    { label: '総宿泊数', value: `${USER.totalStays}泊`, icon: <HomeIcon size={20} /> },
    { label: '節約できた金額', value: `¥${USER.totalSavings.toLocaleString()}`, icon: <Wallet size={20} /> },
    { label: '連続クリア', value: `${USER.streak}回`, icon: <Flame size={20} /> },
];

export default function ProfilePage() {
    const progress = (USER.score / USER.nextScore) * 100;

    return (
        <PageShell variant="minimal" backHref="/" backLabel="戻る">
            <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px 80px' }}>
                {/* プロフィールカード */}
                <Card padding={30} style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
                        <Avatar src={USER.avatar} alt={USER.name} size="xl" ring />
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 6px', letterSpacing: '-0.5px' }}>{USER.name}</h1>
                            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
                                <RankBadge rank={USER.rank} />
                                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{USER.totalStays}泊達成</span>
                            </div>
                            <Badge variant="brand" leftIcon={<TrendingUp size={13} />}>
                                現在 {USER.discount}%OFF 適用中
                            </Badge>
                        </div>
                        <Link to="/quest" style={{ textDecoration: 'none' }}>
                            <Button>クエストを報告</Button>
                        </Link>
                    </div>

                    {/* スコアバー */}
                    <div style={{ marginBottom: 22 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>マナースコア</span>
                            <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
                                {USER.score.toLocaleString()}
                                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)', marginLeft: 4 }}>/ {USER.nextScore}pt</span>
                            </span>
                        </div>
                        <div style={{ background: 'var(--surface-muted)', borderRadius: 'var(--radius-pill)', height: 10, overflow: 'hidden' }}>
                            <div style={{
                                width: `${progress}%`, height: '100%',
                                background: 'linear-gradient(90deg, var(--brand) 0%, var(--accent) 100%)',
                                borderRadius: 'var(--radius-pill)', transition: 'width 1s ease',
                            }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>シルバー</span>
                            <span style={{ fontSize: 12, color: 'var(--brand-dark)', fontWeight: 700 }}>
                                {USER.nextRank}まであと {USER.nextScore - USER.score}pt
                            </span>
                        </div>
                    </div>

                    {/* 統計 */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
                        {STATS.map(s => (
                            <div key={s.label} style={{ textAlign: 'center', background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '16px 10px' }}>
                                <div style={{ color: 'var(--brand-dark)', marginBottom: 4, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 2, letterSpacing: '-0.3px' }}>{s.value}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* バッジ */}
                <Card padding={26} style={{ marginBottom: 20 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Award size={20} color="var(--brand)" /> バッジコレクション
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
                        {BADGES.map(b => (
                            <div key={b.name} style={{
                                textAlign: 'center', padding: '18px 12px', borderRadius: 'var(--radius-md)',
                                border: `1px solid ${b.earned ? 'var(--brand-soft)' : 'var(--border)'}`,
                                background: b.earned ? 'var(--brand-soft)' : 'var(--surface)',
                            }}>
                                <div style={{
                                    width: 44, height: 44, borderRadius: '50%',
                                    background: b.earned ? 'var(--bg)' : 'var(--surface-muted)',
                                    color: b.earned ? 'var(--brand-dark)' : 'var(--text-muted)',
                                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 8,
                                }}>
                                    {b.earned ? b.icon : <Lock size={20} />}
                                </div>
                                <div style={{ fontWeight: 700, fontSize: 13, color: b.earned ? 'var(--brand-dark)' : 'var(--text-secondary)', marginBottom: 2 }}>{b.name}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{b.desc}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* 宿泊履歴 */}
                <Card padding={26}>
                    <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Clock size={20} color="var(--brand)" /> 宿泊履歴
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {HISTORY.map(h => (
                            <Link to={`/listing/${h.id}`} key={h.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div style={{
                                    display: 'flex', gap: 16, padding: 14, alignItems: 'center',
                                    border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer', transition: 'background 0.15s, border-color 0.15s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                                >
                                    <img src={h.img} alt={h.title} style={{ width: 72, height: 72, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>{h.title}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                                            <MapPin size={11} />{h.location}
                                        </div>
                                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{h.date}</div>
                                    </div>
                                    <div style={{ textAlign: 'right', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                                        <div style={{ color: 'var(--success)', fontWeight: 800, fontSize: 15 }}>{h.score}</div>
                                        <Badge variant="success" size="sm" leftIcon={<CheckCircle size={10} />}>{h.status}</Badge>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Card>
            </div>
        </PageShell>
    );
}
