import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { MapPin, Star, Search, Menu, User, ChevronRight, TrendingUp } from 'lucide-react';
import InvitePage from './pages/InvitePage';
import QuestPage from './pages/QuestPage';
import ListingDetailPage from './pages/ListingDetailPage';
import ProfilePage from './pages/ProfilePage';
import HostPage from './pages/HostPage';
import HowItWorksPage from './pages/HowItWorksPage';

/* ============================
   ダミーデータ
============================ */
const LISTINGS = [
    {
        id: 1,
        title: '海が見える開放的な一棟貸し',
        location: '神奈川県 葉山町',
        price: 12800,
        originalPrice: 15200,
        rating: 4.97,
        reviews: 128,
        img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
        tag: 'スーパーホスト',
        tagColor: '#3B82F6',
        dates: '3/15 〜 3/20',
        discount: 16,
    },
    {
        id: 2,
        title: '古民家リノベ・囲炉裏付き丸ごと貸切',
        location: '長野県 松本市',
        price: 8500,
        originalPrice: 9800,
        rating: 4.91,
        reviews: 87,
        img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80',
        tag: 'マナー★5',
        tagColor: '#8B5CF6',
        dates: '3/21 〜 3/25',
        discount: 13,
    },
    {
        id: 3,
        title: 'サウナ付きログハウス・ペット可',
        location: '山梨県 富士河口湖町',
        price: 9200,
        originalPrice: 11000,
        rating: 4.88,
        reviews: 64,
        img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600&q=80',
        tag: '新着',
        tagColor: '#10B981',
        dates: '3/28 〜 4/1',
        discount: 16,
    },
    {
        id: 4,
        title: '駅徒歩1分・デザイナーズ一軒家',
        location: '東京都 世田谷区',
        price: 18500,
        originalPrice: 18500,
        rating: 5.0,
        reviews: 203,
        img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
        tag: 'スーパーホスト',
        tagColor: '#3B82F6',
        dates: '4/5 〜 4/8',
        discount: 0,
    },
];

const RANKINGS = [
    { rank: 1, name: '佐藤 あおい', score: 2840, badge: 'プラチナ', avatar: 'https://i.pravatar.cc/40?img=5', discount: '28%OFF' },
    { rank: 2, name: '田中 はると', score: 2310, badge: 'ゴールド', avatar: 'https://i.pravatar.cc/40?img=12', discount: '23%OFF' },
    { rank: 3, name: '鈴木 みなみ', score: 1950, badge: 'ゴールド', avatar: 'https://i.pravatar.cc/40?img=25', discount: '19%OFF' },
    { rank: 4, name: '高橋 れん', score: 1420, badge: 'シルバー', avatar: 'https://i.pravatar.cc/40?img=33', discount: '14%OFF' },
    { rank: 5, name: '伊藤 ひかる', score: 980, badge: 'シルバー', avatar: 'https://i.pravatar.cc/40?img=47', discount: '9%OFF' },
];

const REVIEWS = [
    {
        name: '中村 そら',
        avatar: 'https://i.pravatar.cc/40?img=9',
        rating: 5,
        text: 'マナークエストのおかげで前回より¥2,400も安くなりました！ゴミ出しと施錠の2つをクリアしただけでこんなに変わるとは。次回が今から楽しみです。',
        date: '2026年2月',
        discount: '¥2,400割引達成',
    },
    {
        name: '小林 ゆい',
        avatar: 'https://i.pravatar.cc/40?img=20',
        rating: 5,
        text: 'グループ旅行の幹事として使いましたが、本人確認がスムーズすぎて感動！全員のクエストが終わった瞬間に予約確定の通知が来るのが最高でした。',
        date: '2026年1月',
        discount: '5人グループ全員確認完了',
    },
    {
        name: '渡辺 こうき',
        avatar: 'https://i.pravatar.cc/40?img=60',
        rating: 5,
        text: 'スコアがどんどん上がっていくのがゲームみたいでモチベになります。今はプラチナまであと500pt。宿泊するたびにスコアが増えるのが本当に楽しい。',
        date: '2026年3月',
        discount: 'マナースコア累計2,100pt',
    },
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
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text-primary)' }}>

            {/* ナビゲーション */}
            <nav style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'rgba(15, 20, 25, 0.95)',
                borderBottom: '1px solid var(--border)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
            }}>
                <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
                    {/* ロゴ */}
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                        <div style={{ width: 32, height: 32, background: 'var(--brand)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MapPin size={18} color="white" />
                        </div>
                        <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--brand)' }}>compass</span>
                    </Link>

                    {/* 検索バー */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 0,
                        border: '1px solid var(--border)', borderRadius: 40,
                        boxShadow: 'var(--shadow-sm)', overflow: 'hidden', flex: 1, maxWidth: 520,
                        transition: 'box-shadow 0.2s', background: 'var(--bg-soft)',
                    }}
                        onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
                        onMouseLeave={e => (e.currentTarget.style.boxShadow = 'var(--shadow-sm)')}
                    >
                        <input
                            placeholder="行き先を検索"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, background: 'transparent', padding: '12px 20px', flex: 1, color: 'var(--text-primary)' }}
                        />
                        <div style={{ width: 1, height: 24, background: 'var(--border)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, padding: '0 16px', whiteSpace: 'nowrap' }}>いつでも</span>
                        <div style={{ width: 1, height: 24, background: 'var(--border)', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, padding: '0 16px', whiteSpace: 'nowrap' }}>ゲスト</span>
                        <button style={{ margin: '6px', width: 36, height: 36, background: 'var(--brand)', borderRadius: 50, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                            <Search size={15} color="white" />
                        </button>
                    </div>

                    {/* 右メニュー */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                        <Link to="/quest" style={{ textDecoration: 'none' }}>
                            <NavBtn label="クエスト" />
                        </Link>
                        <Link to="/host" style={{ textDecoration: 'none' }}>
                            <NavBtn label="ホスト管理" />
                        </Link>
                        <Link to="/profile" style={{ textDecoration: 'none' }}>
                            <button style={{ marginLeft: 8, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 40, border: '1px solid var(--border)', background: 'var(--bg-soft)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', transition: 'box-shadow 0.15s' }}
                                onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
                                onMouseLeave={e => (e.currentTarget.style.boxShadow = 'var(--shadow-sm)')}
                            >
                                <Menu size={15} color="var(--text-primary)" />
                                <div style={{ width: 28, height: 28, background: '#6B7280', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <User size={15} color="white" />
                                </div>
                            </button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ヒーロー */}
            <section style={{ background: 'linear-gradient(160deg, #1a202c 0%, #0F1419 55%, #2D1B4E 100%)', padding: '88px 32px 80px', textAlign: 'center' }}>
                <div style={{ maxWidth: 680, margin: '0 auto' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--border)', borderRadius: 40, padding: '8px 20px', marginBottom: 32, boxShadow: 'var(--shadow-sm)', fontSize: 13, fontWeight: 700, color: 'var(--brand)' }}>
                        <Star size={13} fill="currentColor" />
                        <span>マナーが資産になる、次世代予約プラットフォーム</span>
                    </div>
                    <h1 style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.12, margin: '0 0 24px', letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                        誠実な宿泊が、<br />
                        <span style={{ background: 'linear-gradient(135deg, #A78BFA, #06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>青春の記録になる。</span>
                    </h1>
                    <p style={{ fontSize: 19, color: 'var(--text-secondary)', lineHeight: 1.65, margin: '0 0 48px' }}>
                        仲間との旅をもっとスマートに。<br />分散型本人確認 × マナースコアで、信頼をお金に変える。
                    </p>
                    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <PrimaryBtn>宿泊場所を探す</PrimaryBtn>
                        <Link to="/how-it-works" style={{ textDecoration: 'none' }}>
                            <OutlineBtn>仕組みを見る</OutlineBtn>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 統計バー */}
            <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-soft)', padding: '28px 32px' }}>
                <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 20 }}>
                    {[
                        { value: '15,800+', label: '登録ユーザー', icon: '👥' },
                        { value: '98.4%', label: 'マナークエスト達成率', icon: '✅' },
                        { value: '¥3,200', label: '平均キャッシュバック/泊', icon: '💰' },
                        { value: '4.96 ★', label: '平均ホスト評価', icon: '⭐' },
                        { value: '2,300+', label: '掲載物件数', icon: '🏠' },
                    ].map(s => (
                        <div key={s.label} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--brand)', marginBottom: 4 }}>{s.icon} {s.value}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 物件リスト */}
            <section style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 32px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36 }}>
                    <div>
                        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>今週のおすすめ</h2>
                        <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>マナースコアの高いユーザーには追加割引が適用されています</p>
                    </div>
                    <button style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 700, color: 'var(--brand)', background: 'none', border: 'none', cursor: 'pointer' }}>
                        すべて見る <ChevronRight size={16} />
                    </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 28 }}>
                    {LISTINGS.map(l => <ListingCard key={l.id} listing={l} />)}
                </div>
            </section>

            {/* マナーランキング */}
            <section style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '72px 32px' }}>
                <div style={{ maxWidth: 900, margin: '0 auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                        <TrendingUp size={24} color="var(--brand)" />
                        <h2 style={{ fontSize: 28, fontWeight: 800 }}>マナースコア　ランキング</h2>
                    </div>
                    <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 36 }}>スコアが高いほど大きな割引が適用されます。あなたのランクは？</p>
                    <div style={{ background: 'var(--bg-soft)', borderRadius: 20, border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                        {RANKINGS.map((user, i) => (
                            <div key={user.rank} style={{
                                display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px',
                                borderBottom: i < RANKINGS.length - 1 ? '1px solid var(--border)' : 'none',
                                background: user.rank === 1 ? 'linear-gradient(90deg, #2D1B4E, var(--bg-soft))' : 'var(--bg-soft)',
                                transition: 'background 0.15s',
                            }}>
                                <div style={{ width: 32, textAlign: 'center', fontSize: 14, fontWeight: 800, color: user.rank <= 3 ? 'var(--brand)' : 'var(--text-light)', flexShrink: 0 }}>
                                    {user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : user.rank}
                                </div>
                                <img src={user.avatar} alt={user.name} style={{ width: 40, height: 40, borderRadius: '50%', border: '2px solid var(--border)', flexShrink: 0 }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: 15 }}>{user.name}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{user.badge} バッジ</div>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--brand)' }}>{user.score.toLocaleString()}<span style={{ fontSize: 11, fontWeight: 500, marginLeft: 2 }}>pt</span></div>
                                    <div style={{ fontSize: 12, color: '#10B981', fontWeight: 700 }}>{user.discount}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* レビュー */}
            <section style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 32px' }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, textAlign: 'center' }}>ユーザーの声</h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 48 }}>実際にCompassを利用したユーザーのレビュー</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    {REVIEWS.map(r => (
                        <div key={r.name} style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: 20, padding: 28, boxShadow: 'var(--shadow-sm)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                        >
                            <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} color="#FBBF24" fill="#FBBF24" />)}
                            </div>
                            <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.75, marginBottom: 20 }}>「{r.text}」</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <img src={r.avatar} alt={r.name} style={{ width: 40, height: 40, borderRadius: '50%' }} />
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.date}</div>
                                </div>
                                <div style={{ marginLeft: 'auto', background: '#2D1B4E', color: 'var(--brand)', padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                                    {r.discount}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', color: 'white', padding: '80px 32px', textAlign: 'center' }}>
                <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>あなたの青春を、記録しよう。</h2>
                <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 40, lineHeight: 1.6 }}>
                    今すぐ登録して、マナースコアを積み上げを始めよう。
                </p>
                <button style={{ background: 'white', color: '#7C3AED', border: 'none', borderRadius: 12, padding: '18px 48px', fontSize: 16, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.4)', transition: 'transform 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                >
                    無料で始める
                </button>
            </section>

            {/* フッター */}
            <footer style={{ borderTop: '1px solid var(--border)', padding: '40px 32px', background: 'var(--bg-soft)' }}>
                <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 24, height: 24, background: 'var(--brand)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MapPin size={13} color="white" />
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--brand)' }}>compass</span>
                        <span style={{ fontSize: 13, color: 'var(--text-light)', marginLeft: 8 }}>© 2026 Compass, Inc.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 24 }}>
                        {['プライバシー', '利用規約', 'ヘルプ', 'お問い合わせ'].map(l => (
                            <a key={l} href="#" style={{ fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s' }}
                                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                            >{l}</a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}

/* ============================
   物件カード
============================ */
function ListingCard({ listing }: { listing: typeof LISTINGS[0] }) {
    const [liked, setLiked] = useState(false);
    return (
        <div style={{ borderRadius: 16, overflow: 'hidden', background: 'var(--bg-soft)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
        >
            <div style={{ position: 'relative' }}>
                <img src={listing.img} alt={listing.title} style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                    <span style={{ background: listing.tagColor, color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>{listing.tag}</span>
                </div>
                <button
                    onClick={() => setLiked(!liked)}
                    style={{ position: 'absolute', top: 10, right: 12, background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, lineHeight: 1 }}
                >
                    {liked ? '❤️' : '🤍'}
                </button>
                {listing.discount > 0 && (
                    <div style={{ position: 'absolute', bottom: 12, right: 12, background: '#10B981', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>
                        {listing.discount}%OFF
                    </div>
                )}
            </div>
            <div style={{ padding: '16px 18px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', flex: 1, paddingRight: 8 }}>{listing.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                        <Star size={13} fill="#FBBF24" color="#FBBF24" />
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{listing.rating}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-light)' }}>({listing.reviews})</span>
                    </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={11} />{listing.location}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14 }}>{listing.dates}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>¥{listing.price.toLocaleString()}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>/ 泊</span>
                    {listing.discount > 0 && (
                        <span style={{ fontSize: 12, color: 'var(--text-light)', textDecoration: 'line-through', marginLeft: 4 }}>¥{listing.originalPrice.toLocaleString()}</span>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ============================
   共通UIパーツ
============================ */
function NavBtn({ label }: { label: string }) {
    return (
        <button style={{ padding: '10px 14px', borderRadius: 40, border: 'none', background: 'transparent', fontWeight: 600, fontSize: 14, cursor: 'pointer', color: 'var(--text-primary)', transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-soft)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
            {label}
        </button>
    );
}

function PrimaryBtn({ children }: { children: React.ReactNode }) {
    return (
        <button style={{ background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 12, padding: '18px 40px', fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 20px rgba(167,139,250,0.35)', transition: 'transform 0.15s, box-shadow 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(167,139,250,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(167,139,250,0.35)'; }}
        >
            {children}
        </button>
    );
}

function OutlineBtn({ children }: { children: React.ReactNode }) {
    return (
        <button style={{ background: 'transparent', color: 'var(--text-primary)', border: '2px solid var(--border)', borderRadius: 12, padding: '18px 40px', fontSize: 16, fontWeight: 700, cursor: 'pointer', transition: 'border-color 0.15s, transform 0.15s, background 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(167, 139, 250, 0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = 'transparent'; }}
        >
            {children}
        </button>
    );
}
