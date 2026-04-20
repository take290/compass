import { useNavigate } from 'react-router-dom';
import { useState, ReactNode } from 'react';
import { ShieldCheck, Star, Award, Camera, CheckCircle, Wallet, ArrowRight, Users, Gem, Trophy, Medal, ChevronDown, Sparkles } from 'lucide-react';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import SectionHeader from '../components/SectionHeader';

type FlowActor = { actor: string; color: string; bgColor: string; steps: { icon: ReactNode; title: string; desc: string }[] };

const FLOWS: FlowActor[] = [
    {
        actor: '幹事',
        color: 'var(--info)',
        bgColor: 'var(--info-soft)',
        steps: [
            { icon: <Users size={20} />, title: '予約作成', desc: 'Compassで施設を検索・予約申請。グループ人数を登録します。' },
            { icon: <ShieldCheck size={20} />, title: '招待リンク発行', desc: '幹事がメンバー全員に固有の招待URLを送信。LINEやSlackで共有OK。' },
            { icon: <CheckCircle size={20} />, title: '全員確認完了で予約確定', desc: '全メンバーの本人確認が完了した瞬間、予約が自動確定されます。' },
        ],
    },
    {
        actor: 'メンバー',
        color: 'var(--brand-dark)',
        bgColor: 'var(--brand-soft)',
        steps: [
            { icon: <ShieldCheck size={20} />, title: '招待リンクを開く', desc: 'スマホで受け取ったURLをタップ。アプリインストール不要。' },
            { icon: <Camera size={20} />, title: '学生証をスキャン', desc: 'スマホカメラで学生証または身分証を撮影してアップロード。30秒で完了。' },
            { icon: <Star size={20} />, title: 'マナースコア付与', desc: '本人確認完了でスコアが付与され、割引が適用された状態で参加できます。' },
        ],
    },
    {
        actor: 'チェックアウト後',
        color: 'var(--success)',
        bgColor: 'var(--success-soft)',
        steps: [
            { icon: <Camera size={20} />, title: 'クエスト写真を撮影', desc: 'ゴミまとめ・消灯・施錠の3タスクを証拠写真付きで報告。' },
            { icon: <CheckCircle size={20} />, title: 'オーナーが承認', desc: 'ホストが写真を確認し、問題なければ承認。通常数時間以内。' },
            { icon: <Wallet size={20} />, title: '報酬＆スコア加点', desc: 'Stripeで即時キャッシュバック。マナースコアも加算され次回の割引率が上がります。' },
        ],
    },
];

const SCORE_RANKS = [
    { rank: 'ブロンズ', pt: '0〜499pt', discount: '0〜4%', color: '#B45309', bg: '#FFEDD5', border: '#FED7AA', icon: <Award size={28} /> },
    { rank: 'シルバー', pt: '500〜999pt', discount: '5〜9%', color: '#475569', bg: '#F1F5F9', border: '#CBD5E1', icon: <Medal size={28} /> },
    { rank: 'ゴールド', pt: '1000〜1999pt', discount: '10〜19%', color: '#B45309', bg: '#FEF3C7', border: '#FDE68A', icon: <Trophy size={28} /> },
    { rank: 'プラチナ', pt: '2000pt以上', discount: '20%〜', color: '#6D28D9', bg: '#EDE9FE', border: '#DDD6FE', icon: <Gem size={28} /> },
];

const FAQS = [
    { q: '本人確認の情報はどこに保存されますか？', a: '送信された画像は本人確認の目的のみに使用します。確認完了後、一定期間内に削除されます。外部への提供は一切行いません。' },
    { q: 'クエストの承認にどれくらいかかりますか？', a: 'ホストが24時間以内に確認・承認するため、通常は数時間以内に報酬が振り込まれます。' },
    { q: 'マナースコアはリセットされますか？', a: 'スコアはリセットされません。宿泊のたびに積み上がる資産です。ただし施設の破損などの問題行為があった場合は減点されることがあります。' },
    { q: 'グループ全員がスマホを持っていない場合は？', a: '代表者による書面での本人確認も受け付けています。ホストまでご相談ください。' },
];

const CORE_FEATURES = [
    { icon: <ShieldCheck size={28} />, color: 'var(--info)', bg: 'var(--info-soft)', num: '01', title: '分散型本人確認', desc: '幹事が招待リンクを送るだけ。メンバー各自がスマホで学生証をスキャンし、30秒で本人確認完了。全員揃ったら予約が自動確定します。', tag: '幹事の手間ゼロ' },
    { icon: <Star size={28} />, color: 'var(--brand-dark)', bg: 'var(--brand-soft)', num: '02', title: 'マナースコア制度', desc: '宿泊のたびに誠実な行動がポイントに変換。スコアが上がるほど宿泊料金の割引率が増加し、信頼の蓄積が経済的な価値になります。', tag: '積み上げ型資産' },
    { icon: <Award size={28} />, color: 'var(--success)', bg: 'var(--success-soft)', num: '03', title: 'L1マナークエスト', desc: 'ゴミ出し・消灯・施錠の写真をアップ。オーナーが承認するとStripeで即時報酬キャッシュバック。クリアするたびスコアも加算。', tag: '報酬あり' },
];

export default function HowItWorksPage() {
    const navigate = useNavigate();
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <PageShell variant="minimal" backHref="/" backLabel="戻る">
            {/* ヒーロー */}
            <section style={{
                background: 'linear-gradient(160deg, #FFF7ED 0%, #FFFFFF 55%, #FCE7F3 100%)',
                padding: '72px 32px 64px', textAlign: 'center',
            }}>
                <div style={{ maxWidth: 680, margin: '0 auto' }}>
                    <Badge variant="brand" leftIcon={<Sparkles size={13} />} style={{ marginBottom: 24, padding: '6px 16px' }}>
                        信頼を可視化する仕組み
                    </Badge>
                    <h1 style={{ fontSize: 'clamp(32px, 5vw, 46px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 20, letterSpacing: '-1px' }}>
                        誠実さが、<br />
                        <span style={{
                            background: 'linear-gradient(135deg, #EC4899 0%, #F59E0B 100%)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>お金になる。</span>
                    </h1>
                    <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.75, margin: 0 }}>
                        Compassは「マナースコア」という独自の信用評価で、<br />ゲストとホスト双方が得をするプラットフォームです。
                    </p>
                </div>
            </section>

            {/* 3つのコア機能 */}
            <section style={{ maxWidth: 1120, margin: '0 auto', padding: '72px 32px' }}>
                <SectionHeader
                    align="center"
                    title="3つのコア機能"
                    subtitle="すべてがつながって、はじめて価値が生まれます"
                />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    {CORE_FEATURES.map(c => (
                        <Card key={c.num} hoverable padding={30}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                <div style={{
                                    width: 60, height: 60, background: c.bg, borderRadius: 14,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: c.color,
                                }}>
                                    {c.icon}
                                </div>
                                <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', letterSpacing: 2 }}>{c.num}</span>
                            </div>
                            <div style={{ marginBottom: 12 }}>
                                <Badge variant="neutral" size="sm">{c.tag}</Badge>
                            </div>
                            <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 10px', color: 'var(--text-primary)' }}>{c.title}</h3>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>{c.desc}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* フロー */}
            <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '72px 32px' }}>
                <div style={{ maxWidth: 960, margin: '0 auto' }}>
                    <SectionHeader
                        align="center"
                        title="ステップバイステップ"
                        subtitle="実際の流れを確認してみましょう"
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
                        {FLOWS.map(flow => (
                            <div key={flow.actor}>
                                <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    background: flow.bgColor, color: flow.color,
                                    padding: '8px 16px', borderRadius: 'var(--radius-pill)',
                                    fontWeight: 700, fontSize: 13, marginBottom: 20,
                                }}>
                                    {flow.actor}のステップ
                                </div>
                                <div style={{ display: 'flex', gap: 8, alignItems: 'stretch', flexWrap: 'wrap' }}>
                                    {flow.steps.map((step, i) => (
                                        <div key={step.title} style={{ display: 'flex', flex: '1 1 240px', alignItems: 'stretch', gap: 0 }}>
                                            <Card padding={20} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                                <div style={{
                                                    width: 40, height: 40, background: flow.bgColor, color: flow.color,
                                                    borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    marginBottom: 12,
                                                }}>
                                                    {step.icon}
                                                </div>
                                                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: 'var(--text-primary)' }}>{step.title}</div>
                                                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{step.desc}</div>
                                            </Card>
                                            {i < flow.steps.length - 1 && (
                                                <div style={{ display: 'flex', alignItems: 'center', padding: '0 4px', color: flow.color, flexShrink: 0 }}>
                                                    <ArrowRight size={18} />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ランク表 */}
            <section style={{ maxWidth: 960, margin: '0 auto', padding: '72px 32px' }}>
                <SectionHeader
                    align="center"
                    title="マナースコアのランク表"
                    subtitle="宿泊のたびにスコアが積み上がり、割引率が自動で上がります"
                />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                    {SCORE_RANKS.map(r => (
                        <div key={r.rank} style={{
                            background: r.bg, border: `1px solid ${r.border}`,
                            borderRadius: 'var(--radius-lg)', padding: '26px 22px', textAlign: 'center',
                            transition: 'transform 0.15s, box-shadow 0.15s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{
                                width: 56, height: 56, borderRadius: '50%', background: 'var(--bg)',
                                color: r.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 12, boxShadow: 'var(--shadow-xs)',
                            }}>
                                {r.icon}
                            </div>
                            <div style={{ fontSize: 18, fontWeight: 800, color: r.color, marginBottom: 4 }}>{r.rank}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>{r.pt}</div>
                            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>{r.discount}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 4 }}>宿泊料金割引</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '72px 32px' }}>
                <div style={{ maxWidth: 760, margin: '0 auto' }}>
                    <SectionHeader align="center" title="よくある質問" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {FAQS.map((faq, i) => {
                            const open = openFaq === i;
                            return (
                                <Card key={faq.q} padding={0}>
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        onClick={() => setOpenFaq(open ? null : i)}
                                        style={{
                                            width: '100%', padding: '20px 24px', background: 'transparent',
                                            border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        <span style={{ display: 'flex', gap: 10, fontSize: 15, fontWeight: 700 }}>
                                            <span style={{ color: 'var(--brand)', flexShrink: 0 }}>Q.</span>
                                            {faq.q}
                                        </span>
                                        <ChevronDown size={18} color="var(--text-secondary)"
                                            style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
                                    </button>
                                    {open && (
                                        <div style={{
                                            padding: '0 24px 22px 48px', fontSize: 14,
                                            color: 'var(--text-secondary)', lineHeight: 1.8,
                                            animation: 'fadeIn 0.2s ease-out',
                                        }}>
                                            {faq.a}
                                        </div>
                                    )}
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{
                background: 'linear-gradient(135deg, #EC4899 0%, #F59E0B 100%)',
                color: 'white', padding: '72px 32px', textAlign: 'center',
            }}>
                <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, marginBottom: 14, letterSpacing: '-0.5px' }}>
                    まずは宿泊場所を探してみる
                </h2>
                <p style={{ fontSize: 16, opacity: 0.95, marginBottom: 32, lineHeight: 1.6 }}>
                    マナースコア割引が適用された物件が今すぐ見つかります。
                </p>
                <Button
                    size="lg"
                    onClick={() => navigate('/')}
                    rightIcon={<ArrowRight size={16} />}
                    style={{
                        background: 'white', color: 'var(--brand-dark)', borderColor: 'white',
                    }}
                >
                    物件を探す
                </Button>
            </section>
        </PageShell>
    );
}
