import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, ShieldCheck, Wifi, ParkingCircle, Flame, Dog, CheckCircle, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

/* ダミーデータ（本番はAPIから取得） */
const LISTING_DETAIL = {
    1: {
        id: 1,
        title: '海が見える開放的な一棟貸し',
        location: '神奈川県 葉山町',
        fullLocation: '神奈川県三浦郡葉山町一色  ※正確な住所はご予約後にお知らせします',
        host: { name: '山田 けい', avatar: 'https://i.pravatar.cc/60?img=11', score: 2840, since: '2022年' },
        price: 12800,
        originalPrice: 15200,
        rating: 4.97,
        reviewCount: 128,
        discount: 16,
        images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80',
            'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
            'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=400&q=80',
        ],
        description: '葉山の海を一望できる開放的な一棟貸しです。サーフポイントまで徒歩3分、地元の新鮮な魚介が楽しめるレストランも多数。\n\n広いウッドデッキからは相模湾が一望でき、夕陽の絶景が楽しめます。キッチン・バーベキュー設備も完備しており、グループ旅行に最適です。',
        amenities: [
            { icon: <Wifi size={18} />, label: 'Wi-Fi' },
            { icon: <ParkingCircle size={18} />, label: '駐車場2台' },
            { icon: <Flame size={18} />, label: 'BBQ設備' },
            { icon: <Dog size={18} />, label: 'ペット可' },
        ],
        capacity: { guests: 8, bedrooms: 4, beds: 5, baths: 2 },
        reviews: [
            { user: '佐藤 あおい', avatar: 'https://i.pravatar.cc/40?img=5', rating: 5, text: 'ロケーションが最高でした！デッキから見える夕陽は一生忘れません。グループ8人でも十分広く、BBQも楽しめました。', date: '2026年2月' },
            { user: '田中 はると', avatar: 'https://i.pravatar.cc/40?img=12', rating: 5, text: 'ホストの山田さんの対応が丁寧で安心しました。海まで徒歩3分は本当で、朝のサーフィンも気持ちよかったです。', date: '2026年1月' },
            { user: '鈴木 みなみ', avatar: 'https://i.pravatar.cc/40?img=25', rating: 5, text: 'キッチンが充実していて自炊もできました。次回はもっと長く泊まりたいです！', date: '2025年12月' },
        ],
        mannerInfo: { required: true, quests: ['ゴミまとめ', '全消灯', '施錠確認'], cashback: 500 },
    },
};

export default function ListingDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const listing = LISTING_DETAIL[Number(id) as keyof typeof LISTING_DETAIL] ?? LISTING_DETAIL[1];
    const [activeImg, setActiveImg] = useState(0);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);

    const nights = 3; // デモ用固定
    const total = listing.price * nights;
    const savings = (listing.originalPrice - listing.price) * nights;

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            {/* ヘッダー */}
            <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 600, fontSize: 14 }}>
                    <ChevronLeft size={20} />戻る
                </button>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
                    <button style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>共有</button>
                    <button style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>保存</button>
                </div>
            </header>

            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 32px 80px' }}>
                <h1 style={{ fontSize: 30, fontWeight: 800, marginBottom: 12 }}>{listing.title}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Star size={14} fill="#FBBF24" color="#FBBF24" />
                        <strong>{listing.rating}</strong>
                        <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}> · レビュー{listing.reviewCount}件</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)', fontSize: 14 }}>
                        <MapPin size={13} />{listing.location}
                    </div>
                </div>

                {/* 画像グリッド */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '260px 260px', gap: 8, borderRadius: 20, overflow: 'hidden', marginBottom: 40 }}>
                    <div style={{ gridRow: '1 / 3' }}>
                        <img src={listing.images[0]} alt="main" style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }} />
                    </div>
                    {listing.images.slice(1, 4).map((img, i) => (
                        <img key={i} src={img} alt={`view-${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer', opacity: activeImg === i + 1 ? 0.85 : 1, transition: 'opacity 0.15s' }}
                            onMouseEnter={() => setActiveImg(i + 1)} onMouseLeave={() => setActiveImg(0)}
                        />
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 56 }}>
                    {/* 左：詳細 */}
                    <div>
                        {/* ホスト */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 32, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
                            <div>
                                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
                                    {listing.host.name} さんがホスト
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                                    {listing.host.since} 〜 · ゲスト8名まで · 寝室 {listing.capacity.bedrooms}
                                </p>
                            </div>
                            <img src={listing.host.avatar} alt="host" style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid var(--brand)', objectFit: 'cover' }} />
                        </div>

                        {/* 設備 */}
                        <div style={{ paddingBottom: 32, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
                            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>設備・アメニティ</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                                {listing.amenities.map(a => (
                                    <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-primary)', fontSize: 15 }}>
                                        <span style={{ color: 'var(--brand)' }}>{a.icon}</span>{a.label}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 説明 */}
                        <div style={{ paddingBottom: 32, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
                            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>宿泊施設について</h3>
                            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{listing.description}</p>
                        </div>

                        {/* マナークエスト情報 */}
                        <div style={{ background: 'var(--brand-light, #EFF6FF)', border: '1px solid #BFDBFE', borderRadius: 16, padding: 24, marginBottom: 32 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                                <ShieldCheck size={22} color="var(--brand)" />
                                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--brand)', margin: 0 }}>マナークエスト対応施設</h3>
                            </div>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
                                この施設ではL1マナークエストが利用できます。チェックアウト時にクエストをクリアすると、即座に報酬がStripeで振り込まれます。
                            </p>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                                {listing.mannerInfo.quests.map(q => (
                                    <span key={q} style={{ background: 'white', border: '1px solid #BFDBFE', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: 'var(--brand)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <CheckCircle size={12} /> {q}
                                    </span>
                                ))}
                            </div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: '#10B981' }}>💰 クエスト完了で最大 ¥{listing.mannerInfo.cashback} キャッシュバック</div>
                        </div>

                        {/* レビュー */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                                <Star size={20} fill="#FBBF24" color="#FBBF24" />
                                <span style={{ fontSize: 22, fontWeight: 800 }}>{listing.rating}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: 16 }}>· レビュー{listing.reviewCount}件</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                                {listing.reviews.map(r => (
                                    <div key={r.user}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                            <img src={r.avatar} alt={r.user} style={{ width: 36, height: 36, borderRadius: '50%' }} />
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: 14 }}>{r.user}</div>
                                                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.date}</div>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{r.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 右：予約ボックス */}
                    <div>
                        <div style={{ position: 'sticky', top: 100, background: 'white', border: '1px solid var(--border)', borderRadius: 20, padding: 28, boxShadow: 'var(--shadow-lg)' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 24 }}>
                                <span style={{ fontSize: 26, fontWeight: 800 }}>¥{listing.price.toLocaleString()}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>/ 泊</span>
                                {listing.discount > 0 && (
                                    <span style={{ fontSize: 13, color: 'var(--text-light)', textDecoration: 'line-through' }}>¥{listing.originalPrice.toLocaleString()}</span>
                                )}
                            </div>

                            {/* 日付 */}
                            <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 12 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--border)' }}>
                                    <div style={{ padding: '12px 14px', borderRight: '1px solid var(--border)' }}>
                                        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>チェックイン</div>
                                        <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, width: '100%', cursor: 'pointer' }} />
                                    </div>
                                    <div style={{ padding: '12px 14px' }}>
                                        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>チェックアウト</div>
                                        <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, width: '100%', cursor: 'pointer' }} />
                                    </div>
                                </div>
                                <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>ゲスト</div>
                                        <div style={{ fontSize: 14, fontWeight: 500 }}>{guests}名</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                        <button onClick={() => setGuests(g => Math.max(1, g - 1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', cursor: 'pointer', fontSize: 16 }}>−</button>
                                        <button onClick={() => setGuests(g => Math.min(8, g + 1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'white', cursor: 'pointer', fontSize: 16 }}>+</button>
                                    </div>
                                </div>
                            </div>

                            <button style={{ width: '100%', background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 12, padding: '16px', fontSize: 16, fontWeight: 700, cursor: 'pointer', marginBottom: 16, boxShadow: '0 4px 12px rgba(59,130,246,0.3)' }}>
                                予約する
                            </button>

                            <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>予約確定まで請求は発生しません</div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                                    <span style={{ textDecoration: 'underline', color: 'var(--text-secondary)' }}>¥{listing.price.toLocaleString()} × {nights}泊</span>
                                    <span>¥{total.toLocaleString()}</span>
                                </div>
                                {listing.discount > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#10B981' }}>
                                        <span>マナースコア割引 ({listing.discount}%)</span>
                                        <span>−¥{savings.toLocaleString()}</span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)' }}>
                                    <span>Compassサービス料</span>
                                    <span>¥{Math.round(total * 0.08).toLocaleString()}</span>
                                </div>
                                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800 }}>
                                    <span>合計</span>
                                    <span>¥{(total + Math.round(total * 0.08)).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
