import { useParams } from 'react-router-dom';
import { MapPin, Star, ShieldCheck, Wifi, ParkingCircle, Flame, Dog, CheckCircle, Sparkles, Minus, Plus, Share2, Heart } from 'lucide-react';
import { useState } from 'react';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Avatar from '../components/Avatar';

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
    const listing = LISTING_DETAIL[Number(id) as keyof typeof LISTING_DETAIL] ?? LISTING_DETAIL[1];
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);
    const [saved, setSaved] = useState(false);

    const nights = 3;
    const total = listing.price * nights;
    const savings = (listing.originalPrice - listing.price) * nights;
    const serviceFee = Math.round(total * 0.08);

    return (
        <PageShell
            variant="minimal" backHref="/" backLabel="戻る"
            rightSlot={
                <div style={{ display: 'flex', gap: 8 }}>
                    <Button variant="ghost" size="sm" leftIcon={<Share2 size={14} />}>共有</Button>
                    <Button
                        variant="ghost" size="sm"
                        leftIcon={<Heart size={14} fill={saved ? 'var(--brand)' : 'none'} color={saved ? 'var(--brand)' : undefined} />}
                        onClick={() => setSaved(s => !s)}
                    >
                        保存
                    </Button>
                </div>
            }
        >
            <div style={{ maxWidth: 1120, margin: '0 auto', padding: '32px 32px 80px' }}>
                <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, margin: '0 0 10px', letterSpacing: '-0.8px' }}>{listing.title}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Star size={14} fill="var(--accent)" color="var(--accent)" />
                        <strong>{listing.rating}</strong>
                        <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>· レビュー{listing.reviewCount}件</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)', fontSize: 14 }}>
                        <MapPin size={13} />{listing.location}
                    </div>
                </div>

                {/* 画像グリッド */}
                <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '280px 280px',
                    gap: 10, borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 48,
                }}>
                    <div style={{ gridRow: '1 / 3' }}>
                        <img src={listing.images[0]} alt={listing.title} style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer', display: 'block' }} />
                    </div>
                    {listing.images.slice(1, 4).map((img, i) => (
                        <img key={i} src={img} alt={`${listing.title} - ${i + 2}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer', display: 'block', transition: 'opacity 0.2s' }}
                            onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
                            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                        />
                    ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 380px', gap: 56 }}>
                    {/* 左：詳細 */}
                    <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 28, borderBottom: '1px solid var(--border)', marginBottom: 32, gap: 16 }}>
                            <div>
                                <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 6px', letterSpacing: '-0.3px' }}>
                                    {listing.host.name} さんがホスト
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 14, margin: 0 }}>
                                    {listing.host.since} 〜 · ゲスト{listing.capacity.guests}名まで · 寝室{listing.capacity.bedrooms}
                                </p>
                            </div>
                            <Avatar src={listing.host.avatar} alt={listing.host.name} size="lg" ring />
                        </div>

                        <div style={{ paddingBottom: 32, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 18px' }}>設備・アメニティ</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
                                {listing.amenities.map(a => (
                                    <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-primary)', fontSize: 15 }}>
                                        <span style={{ color: 'var(--brand)', display: 'inline-flex' }}>{a.icon}</span>{a.label}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ paddingBottom: 32, borderBottom: '1px solid var(--border)', marginBottom: 32 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 14px' }}>宿泊施設について</h3>
                            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.85, whiteSpace: 'pre-line', margin: 0 }}>
                                {listing.description}
                            </p>
                        </div>

                        <Card tone="brand" padding={24} style={{ marginBottom: 32, borderColor: 'transparent' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                <ShieldCheck size={22} color="var(--brand-dark)" />
                                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--brand-dark)', margin: 0 }}>マナークエスト対応施設</h3>
                            </div>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '0 0 14px', lineHeight: 1.7 }}>
                                この施設ではL1マナークエストが利用できます。チェックアウト時にクエストをクリアすると、即座に報酬がStripeで振り込まれます。
                            </p>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                                {listing.mannerInfo.quests.map(q => (
                                    <Badge key={q} variant="brand" size="sm" leftIcon={<CheckCircle size={11} />}>{q}</Badge>
                                ))}
                            </div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: 'var(--success)' }}>
                                <Sparkles size={16} />
                                クエスト完了で最大 ¥{listing.mannerInfo.cashback} キャッシュバック
                            </div>
                        </Card>

                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
                                <Star size={20} fill="var(--accent)" color="var(--accent)" />
                                <span style={{ fontSize: 20, fontWeight: 800 }}>{listing.rating}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: 15 }}>· レビュー{listing.reviewCount}件</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
                                {listing.reviews.map(r => (
                                    <div key={r.user}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                            <Avatar src={r.avatar} alt={r.user} size="sm" />
                                            <div>
                                                <div style={{ fontWeight: 700, fontSize: 14 }}>{r.user}</div>
                                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.date}</div>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75, margin: 0 }}>{r.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 右：予約ウィジェット */}
                    <aside>
                        <Card padding={26} style={{ position: 'sticky', top: 88, boxShadow: 'var(--shadow-lg)' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                                <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.5px' }}>¥{listing.price.toLocaleString()}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>/ 泊</span>
                                {listing.discount > 0 && (
                                    <span style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'line-through' }}>¥{listing.originalPrice.toLocaleString()}</span>
                                )}
                            </div>

                            <div style={{ border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 12 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--border)' }}>
                                    <label style={{ padding: '12px 14px', borderRight: '1px solid var(--border)', cursor: 'pointer' }}>
                                        <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>チェックイン</div>
                                        <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                                            style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, width: '100%', background: 'transparent', fontFamily: 'inherit', color: 'var(--text-primary)' }} />
                                    </label>
                                    <label style={{ padding: '12px 14px', cursor: 'pointer' }}>
                                        <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>チェックアウト</div>
                                        <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                                            style={{ border: 'none', outline: 'none', fontSize: 14, fontWeight: 500, width: '100%', background: 'transparent', fontFamily: 'inherit', color: 'var(--text-primary)' }} />
                                    </label>
                                </div>
                                <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: 'var(--text-secondary)' }}>ゲスト</div>
                                        <div style={{ fontSize: 14, fontWeight: 600 }}>{guests}名</div>
                                    </div>
                                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                        <button
                                            type="button" aria-label="ゲストを減らす"
                                            onClick={() => setGuests(g => Math.max(1, g - 1))}
                                            disabled={guests <= 1}
                                            style={{
                                                width: 32, height: 32, borderRadius: '50%',
                                                border: '1px solid var(--border-strong)', background: 'var(--bg)',
                                                cursor: guests <= 1 ? 'not-allowed' : 'pointer',
                                                opacity: guests <= 1 ? 0.4 : 1,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: 'var(--text-primary)',
                                            }}
                                        ><Minus size={14} /></button>
                                        <button
                                            type="button" aria-label="ゲストを増やす"
                                            onClick={() => setGuests(g => Math.min(8, g + 1))}
                                            disabled={guests >= 8}
                                            style={{
                                                width: 32, height: 32, borderRadius: '50%',
                                                border: '1px solid var(--border-strong)', background: 'var(--bg)',
                                                cursor: guests >= 8 ? 'not-allowed' : 'pointer',
                                                opacity: guests >= 8 ? 0.4 : 1,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: 'var(--text-primary)',
                                            }}
                                        ><Plus size={14} /></button>
                                    </div>
                                </div>
                            </div>

                            <Button fullWidth size="lg" style={{ marginBottom: 12 }}>予約する</Button>

                            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>
                                予約確定まで請求は発生しません
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)' }}>
                                    <span style={{ textDecoration: 'underline' }}>¥{listing.price.toLocaleString()} × {nights}泊</span>
                                    <span>¥{total.toLocaleString()}</span>
                                </div>
                                {listing.discount > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--success)', fontWeight: 600 }}>
                                        <span>マナースコア割引 ({listing.discount}%)</span>
                                        <span>−¥{savings.toLocaleString()}</span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-secondary)' }}>
                                    <span>Compass サービス料</span>
                                    <span>¥{serviceFee.toLocaleString()}</span>
                                </div>
                                <div style={{
                                    borderTop: '1px solid var(--border)', paddingTop: 14, marginTop: 4,
                                    display: 'flex', justifyContent: 'space-between',
                                    fontSize: 16, fontWeight: 800, color: 'var(--text-primary)',
                                }}>
                                    <span>合計</span>
                                    <span>¥{(total + serviceFee).toLocaleString()}</span>
                                </div>
                            </div>
                        </Card>
                    </aside>
                </div>
            </div>
        </PageShell>
    );
}
