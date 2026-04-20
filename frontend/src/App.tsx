import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import {
    MapPin, Star, ChevronRight, TrendingUp, Heart,
    Users, CheckCircle2, Wallet, Home as HomeIcon, Sparkles,
    Quote,
} from 'lucide-react';
import InvitePage from './pages/InvitePage';
import QuestPage from './pages/QuestPage';
import ListingDetailPage from './pages/ListingDetailPage';
import ProfilePage from './pages/ProfilePage';
import HostPage from './pages/HostPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PageShell from './components/PageShell';
import Button from './components/Button';
import Card from './components/Card';
import Badge from './components/Badge';
import Avatar from './components/Avatar';
import RankBadge from './components/RankBadge';
import SectionHeader from './components/SectionHeader';

/* ============================
   ダミーデータ
============================ */
const LISTINGS = [
    { id: 1, title: '海が見える開放的な一棟貸し', location: '神奈川県 葉山町', price: 12800, originalPrice: 15200, rating: 4.97, reviews: 128, img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80', tag: 'スーパーホスト', tagVariant: 'info' as const, dates: '3/15 〜 3/20', discount: 16 },
    { id: 2, title: '古民家リノベ・囲炉裏付き丸ごと貸切', location: '長野県 松本市', price: 8500, originalPrice: 9800, rating: 4.91, reviews: 87, img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80', tag: 'マナー★5', tagVariant: 'brand' as const, dates: '3/21 〜 3/25', discount: 13 },
    { id: 3, title: 'サウナ付きログハウス・ペット可', location: '山梨県 富士河口湖町', price: 9200, originalPrice: 11000, rating: 4.88, reviews: 64, img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600&q=80', tag: '新着', tagVariant: 'success' as const, dates: '3/28 〜 4/1', discount: 16 },
    { id: 4, title: '駅徒歩1分・デザイナーズ一軒家', location: '東京都 世田谷区', price: 18500, originalPrice: 18500, rating: 5.0, reviews: 203, img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', tag: 'スーパーホスト', tagVariant: 'info' as const, dates: '4/5 〜 4/8', discount: 0 },
];

const RANKINGS = [
    { rank: 1, name: '佐藤 あおい', score: 2840, badge: 'platinum', avatar: 'https://i.pravatar.cc/40?img=5', discount: '28%OFF' },
    { rank: 2, name: '田中 はると', score: 2310, badge: 'gold', avatar: 'https://i.pravatar.cc/40?img=12', discount: '23%OFF' },
    { rank: 3, name: '鈴木 みなみ', score: 1950, badge: 'gold', avatar: 'https://i.pravatar.cc/40?img=25', discount: '19%OFF' },
    { rank: 4, name: '高橋 れん', score: 1420, badge: 'silver', avatar: 'https://i.pravatar.cc/40?img=33', discount: '14%OFF' },
    { rank: 5, name: '伊藤 ひかる', score: 980, badge: 'silver', avatar: 'https://i.pravatar.cc/40?img=47', discount: '9%OFF' },
] as const;

const REVIEWS = [
    { name: '中村 そら', avatar: 'https://i.pravatar.cc/40?img=9', rating: 5, text: 'マナークエストのおかげで前回より¥2,400も安くなりました！ゴミ出しと施錠の2つをクリアしただけでこんなに変わるとは。次回が今から楽しみです。', date: '2026年2月', discount: '¥2,400割引達成' },
    { name: '小林 ゆい', avatar: 'https://i.pravatar.cc/40?img=20', rating: 5, text: 'グループ旅行の幹事として使いましたが、本人確認がスムーズすぎて感動！全員のクエストが終わった瞬間に予約確定の通知が来るのが最高でした。', date: '2026年1月', discount: '5人グループ全員確認完了' },
    { name: '渡辺 こうき', avatar: 'https://i.pravatar.cc/40?img=60', rating: 5, text: 'スコアがどんどん上がっていくのがゲームみたいでモチベになります。今はプラチナまであと500pt。宿泊するたびにスコアが増えるのが本当に楽しい。', date: '2026年3月', discount: 'マナースコア累計2,100pt' },
];

const STATS = [
    { value: '15,800+', label: '登録ユーザー', icon: <Users size={18} /> },
    { value: '98.4%', label: 'マナークエスト達成率', icon: <CheckCircle2 size={18} /> },
    { value: '¥3,200', label: '平均キャッシュバック/泊', icon: <Wallet size={18} /> },
    { value: '4.96', label: '平均ホスト評価', icon: <Star size={18} /> },
    { value: '2,300+', label: '掲載物件数', icon: <HomeIcon size={18} /> },
];

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomeLayout />} />
                <Route path="/invite/:token" element={<InvitePage />} />
                <Route path="/quest" element={<QuestPage />} />
                <Route path="/listing/:id" element={<ListingDetailPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/host" element={<HostPage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
            </Routes>
        </BrowserRouter>
    );
}

function HomeLayout() {
    return (
        <PageShell showSearch>
            <Hero />
            <StatsBar />
            <ListingsSection />
            <RankingSection />
            <ReviewsSection />
            <CtaSection />
        </PageShell>
    );
}

/* ============================
   ヒーロー
============================ */
function Hero() {
    return (
        <section style={{
            background: 'linear-gradient(180deg, #FFF7ED 0%, #FFF1F2 55%, #FFFFFF 100%)',
            padding: '88px 32px 88px', textAlign: 'center',
        }}>
            <div style={{ maxWidth: 720, margin: '0 auto' }}>
                <Badge variant="brand" leftIcon={<Sparkles size={13} />} size="md"
                    style={{ marginBottom: 28, padding: '6px 16px' }}>
                    マナーが資産になる、次世代予約プラットフォーム
                </Badge>
                <h1 style={{
                    fontSize: 'clamp(40px, 6vw, 62px)', fontWeight: 800, lineHeight: 1.1,
                    margin: '0 0 24px', letterSpacing: '-1.8px', color: 'var(--text-primary)',
                }}>
                    誠実な宿泊が、<br />
                    <span style={{
                        background: 'linear-gradient(135deg, #EC4899 0%, #F59E0B 100%)',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}>青春の記録になる。</span>
                </h1>
                <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7, margin: '0 0 40px' }}>
                    仲間との旅をもっとスマートに。<br />
                    分散型本人確認 × マナースコアで、信頼をお金に変える。
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button size="lg">宿泊場所を探す</Button>
                    <Link to="/how-it-works" style={{ textDecoration: 'none' }}>
                        <Button size="lg" variant="outline">仕組みを見る</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}

/* ============================
   統計バー
============================ */
function StatsBar() {
    return (
        <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)', padding: '28px 32px' }}>
            <div style={{ maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
                {STATS.map(s => (
                    <div key={s.label} style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--brand-dark)', marginBottom: 6 }}>
                            {s.icon}
                            <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.5px' }}>{s.value}</span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ============================
   物件セクション
============================ */
function ListingsSection() {
    return (
        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 32px' }}>
            <SectionHeader
                title="今週のおすすめ"
                subtitle="マナースコアの高いユーザーには追加割引が適用されています"
                action={
                    <Button variant="ghost" size="sm" rightIcon={<ChevronRight size={15} />}
                        style={{ color: 'var(--brand-dark)' }}>
                        すべて見る
                    </Button>
                }
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
                {LISTINGS.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
        </section>
    );
}

function ListingCard({ listing }: { listing: typeof LISTINGS[0] }) {
    const [liked, setLiked] = useState(false);
    return (
        <Link to={`/listing/${listing.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <Card hoverable padding={0} style={{ overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ position: 'relative' }}>
                    <img src={listing.img} alt={listing.title} style={{ width: '100%', height: 208, objectFit: 'cover', display: 'block' }} />
                    <div style={{ position: 'absolute', top: 12, left: 12 }}>
                        <Badge variant={listing.tagVariant} size="sm">{listing.tag}</Badge>
                    </div>
                    <button
                        type="button"
                        aria-label={liked ? 'お気に入り解除' : 'お気に入りに追加'}
                        onClick={e => { e.preventDefault(); setLiked(!liked); }}
                        style={{
                            position: 'absolute', top: 10, right: 10,
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'rgba(255,255,255,0.9)', border: 'none',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
                            transition: 'transform 0.15s, background 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                        onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                    >
                        <Heart size={18} color={liked ? 'var(--brand)' : 'var(--text-secondary)'} fill={liked ? 'var(--brand)' : 'none'} />
                    </button>
                    {listing.discount > 0 && (
                        <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
                            <Badge variant="success" size="sm">{listing.discount}%OFF</Badge>
                        </div>
                    )}
                </div>
                <div style={{ padding: '16px 18px 18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6, gap: 8 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', flex: 1, lineHeight: 1.4 }}>{listing.title}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
                            <Star size={13} fill="var(--accent)" color="var(--accent)" />
                            <span style={{ fontSize: 13, fontWeight: 700 }}>{listing.rating}</span>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({listing.reviews})</span>
                        </div>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={12} />{listing.location}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>{listing.dates}</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>¥{listing.price.toLocaleString()}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>/ 泊</span>
                        {listing.discount > 0 && (
                            <span style={{ fontSize: 12, color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: 4 }}>¥{listing.originalPrice.toLocaleString()}</span>
                        )}
                    </div>
                </div>
            </Card>
        </Link>
    );
}

/* ============================
   ランキング
============================ */
function RankingSection() {
    return (
        <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '72px 32px' }}>
            <div style={{ maxWidth: 920, margin: '0 auto' }}>
                <SectionHeader
                    icon={<TrendingUp size={24} />}
                    title="マナースコア ランキング"
                    subtitle="スコアが高いほど大きな割引が適用されます。あなたのランクは？"
                />
                <Card padding={0} style={{ overflow: 'hidden' }}>
                    {RANKINGS.map((user, i) => (
                        <div key={user.rank} style={{
                            display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px',
                            borderBottom: i < RANKINGS.length - 1 ? '1px solid var(--border)' : 'none',
                            background: user.rank === 1 ? 'linear-gradient(90deg, var(--brand-soft) 0%, transparent 60%)' : 'transparent',
                            transition: 'background 0.15s',
                        }}>
                            <div style={{ flexShrink: 0 }}>
                                <RankBadge rank={user.rank} />
                            </div>
                            <Avatar src={user.avatar} alt={user.name} size="md" />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{user.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                                    <RankBadge rank={user.badge} />
                                </div>
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>
                                    {user.score.toLocaleString()}
                                    <span style={{ fontSize: 11, fontWeight: 600, marginLeft: 2, color: 'var(--text-muted)' }}>pt</span>
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--success)', fontWeight: 700 }}>{user.discount}</div>
                            </div>
                        </div>
                    ))}
                </Card>
            </div>
        </section>
    );
}

/* ============================
   レビュー
============================ */
function ReviewsSection() {
    return (
        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 32px' }}>
            <SectionHeader
                align="center"
                title="ユーザーの声"
                subtitle="実際にCompassを利用したユーザーのレビュー"
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                {REVIEWS.map(r => (
                    <Card key={r.name} hoverable padding={28} style={{ position: 'relative' }}>
                        <Quote size={28} style={{ position: 'absolute', top: 20, right: 20, color: 'var(--brand-soft)' }} fill="var(--brand-soft)" />
                        <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                            {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={15} color="var(--accent)" fill="var(--accent)" />)}
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.75, marginBottom: 20 }}>
                            {r.text}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <Avatar src={r.avatar} alt={r.name} size="md" />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{r.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.date}</div>
                            </div>
                        </div>
                        <div style={{ marginTop: 14 }}>
                            <Badge variant="brand" size="sm">{r.discount}</Badge>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}

/* ============================
   CTA
============================ */
function CtaSection() {
    return (
        <section style={{
            background: 'linear-gradient(135deg, #EC4899 0%, #F59E0B 100%)',
            color: 'white', padding: '80px 32px', textAlign: 'center',
        }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
                <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.8px' }}>
                    あなたの青春を、記録しよう。
                </h2>
                <p style={{ fontSize: 18, opacity: 0.95, marginBottom: 36, lineHeight: 1.6 }}>
                    今すぐ登録して、マナースコアの積み上げを始めよう。
                </p>
                <button
                    style={{
                        background: 'white', color: 'var(--brand-dark)', border: 'none',
                        borderRadius: 'var(--radius-md)', padding: '18px 44px',
                        fontSize: 16, fontWeight: 800, cursor: 'pointer',
                        boxShadow: '0 10px 30px rgba(17,24,39,0.18)',
                        transition: 'transform 0.15s, box-shadow 0.15s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(17,24,39,0.22)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(17,24,39,0.18)'; }}
                >
                    無料で始める
                </button>
            </div>
        </section>
    );
}
