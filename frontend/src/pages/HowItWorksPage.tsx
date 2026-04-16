import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Star, Award, Camera, CheckCircle, Wallet, ArrowRight, Users } from 'lucide-react';

/* ============================
   タイムライン・ステップデータ
============================ */
const FLOWS = [
    {
        actor: '幹事',
        color: '#3B82F6',
        bgColor: '#EFF6FF',
        steps: [
            { icon: <Users size={20} />, title: '予約作成', desc: 'Compassで施設を検索・予約申請。グループ人数を登録します。' },
            { icon: <ShieldCheck size={20} />, title: '招待リンク発行', desc: '幹事がメンバー全員に固有の招待URLを送信。LINEやSlackで共有OK。' },
            { icon: <CheckCircle size={20} />, title: '全員確認完了で予約確定', desc: '全メンバーの本人確認が完了した瞬間、予約が自動確定されます。' },
        ],
    },
    {
        actor: 'メンバー',
        color: '#8B5CF6',
        bgColor: '#F5F3FF',
        steps: [
            { icon: <ShieldCheck size={20} />, title: '招待リンクを開く', desc: 'スマホで受け取ったURLをタップ。アプリインストール不要。' },
            { icon: <Camera size={20} />, title: '学生証をスキャン', desc: 'スマホカメラで学生証または身分証を撮影してアップロード。30秒で完了。' },
            { icon: <Star size={20} />, title: 'マナースコア付与', desc: '本人確認完了でスコアが付与され、割引が適用された状態で参加できます。' },
        ],
    },
    {
        actor: 'チェックアウト後',
        color: '#10B981',
        bgColor: '#ECFDF5',
        steps: [
            { icon: <Camera size={20} />, title: 'クエスト写真を撮影', desc: 'ゴミまとめ・消灯・施錠の3タスクを証拠写真付きで報告。' },
            { icon: <CheckCircle size={20} />, title: 'オーナーが承認', desc: 'ホストが写真を確認し、問題なければ承認。通常数時間以内。' },
            { icon: <Wallet size={20} />, title: '報酬＆スコア加点', desc: 'Stripeで即時キャッシュバック。マナースコアも加算され次回の割引率が上がります。' },
        ],
    },
];

const SCORE_RANKS = [
    { rank: 'ブロンズ', pt: '0〜499pt', discount: '0〜4%', color: '#CD7F32', bg: '#FFF8F0' },
    { rank: 'シルバー', pt: '500〜999pt', discount: '5〜9%', color: '#94A3B8', bg: '#F8FAFC' },
    { rank: 'ゴールド', pt: '1000〜1999pt', discount: '10〜19%', color: '#FBBF24', bg: '#FFFBEB' },
    { rank: 'プラチナ', pt: '2000pt以上', discount: '20%〜', color: '#818CF8', bg: '#F5F3FF' },
];

const FAQS = [
    { q: '本人確認の情報はどこに保存されますか？', a: '送信された画像は本人確認の目的のみに使用します。確認完了後、一定期間内に削除されます。外部への提供は一切行いません。' },
    { q: 'クエストの承認にどれくらいかかりますか？', a: 'ホストが24時間以内に確認・承認するため、通常は数時間以内に報酬が振り込まれます。' },
    { q: 'マナースコアはリセットされますか？', a: 'スコアはリセットされません。宿泊のたびに積み上がる資産です。ただし施設の破損などの問題行為があった場合は減点されることがあります。' },
    { q: 'グループ全員がスマホを持っていない場合は？', a: '代表者による書面での本人確認も受け付けています。ホストまでご相談ください。' },
];

export default function HowItWorksPage() {
    const navigate = useNavigate();

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text-primary)' }}>

            {/* ヘッダー */}
            <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(12px)' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 600, fontSize: 14 }}>
                    <ChevronLeft size={20} />戻る
                </button>
                <span style={{ fontSize: 18, fontWeight: 700 }}>Compassの仕組み</span>
            </header>

            {/* ヒーロー */}
            <section style={{ background: 'linear-gradient(160deg, #EFF6FF 0%, #fff 60%, #F5F3FF 100%)', padding: '72px 32px 64px', textAlign: 'center' }}>
                <div style={{ maxWidth: 640, margin: '0 auto' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--border)', borderRadius: 40, padding: '8px 20px', marginBottom: 28, fontSize: 13, fontWeight: 700, color: 'var(--brand)', boxShadow: 'var(--shadow-sm)' }}>
                        <Award size={14} />信頼を可視化する仕組み
                    </div>
                    <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.15, marginBottom: 20, letterSpacing: '-1px' }}>
                        誠実さが、<br />
                        <span style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>お金になる。</span>
                    </h1>
                    <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 0 }}>
                        Compassは「マナースコア」という独自の信用評価で、<br />ゲストとホスト双方が得をするプラットフォームです。
                    </p>
                </div>
            </section>

            {/* 3つの柱 */}
            <section style={{ maxWidth: 1100, margin: '0 auto', padding: '72px 32px' }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>3つのコア機能</h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 56 }}>すべてがつながって、はじめて価値が生まれます</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
                    {[
                        { icon: <ShieldCheck size={32} color="#3B82F6" />, bg: '#EFF6FF', num: '01', title: '分散型本人確認', desc: '幹事が招待リンクを送るだけ。メンバー各自がスマホで学生証をスキャンし、30秒で本人確認完了。全員揃ったら予約が自動確定します。', tag: '幹事の手間ゼロ' },
                        { icon: <Star size={32} color="#8B5CF6" />, bg: '#F5F3FF', num: '02', title: 'マナースコア制度', desc: '宿泊のたびに誠実な行動がポイントに変換。スコアが上がるほど宿泊料金の割引率が増加し、信頼の蓄積が経済的な価値になります。', tag: '積み上げ型資産' },
                        { icon: <Award size={32} color="#10B981" />, bg: '#ECFDF5', num: '03', title: 'L1マナークエスト', desc: 'ゴミ出し・消灯・施錠の写真をアップ。オーナーが承認するとStripeで即時報酬キャッシュバック。クリアするたびスコアも加算。', tag: '報酬あり' },
                    ].map(c => (
                        <div key={c.num} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 20, padding: '32px 28px', boxShadow: 'var(--shadow-sm)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                <div style={{ width: 60, height: 60, background: c.bg, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.icon}</div>
                                <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-light)', letterSpacing: 2 }}>{c.num}</span>
                            </div>
                            <span style={{ background: c.bg, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20, color: 'var(--text-secondary)', display: 'inline-block', marginBottom: 12 }}>{c.tag}</span>
                            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{c.title}</h3>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{c.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* フロー詳細 */}
            <section style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)', padding: '72px 32px' }}>
                <div style={{ maxWidth: 900, margin: '0 auto' }}>
                    <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>ステップバイステップ</h2>
                    <p style={{ fontSize: 15, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 56 }}>実際の流れを確認してみましょう</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
                        {FLOWS.map((flow) => (
                            <div key={flow.actor}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: flow.bgColor, color: flow.color, padding: '8px 18px', borderRadius: 40, fontWeight: 700, fontSize: 14, marginBottom: 24, border: `1px solid ${flow.color}30` }}>
                                    {flow.actor}のステップ
                                </div>
                                <div style={{ display: 'flex', gap: 0 }}>
                                    {flow.steps.map((step, i) => (
                                        <div key={step.title} style={{ display: 'flex', flex: 1, alignItems: 'flex-start', gap: 0 }}>
                                            <div style={{ flex: 1, background: 'white', border: `1px solid ${flow.color}40`, borderRadius: 16, padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                                                <div style={{ width: 40, height: 40, background: flow.bgColor, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, color: flow.color }}>{step.icon}</div>
                                                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: 'var(--text-primary)' }}>{step.title}</div>
                                                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{step.desc}</div>
                                            </div>
                                            {i < flow.steps.length - 1 && (
                                                <div style={{ display: 'flex', alignItems: 'center', padding: '0 8px', marginTop: 28, color: flow.color, flexShrink: 0 }}>
                                                    <ArrowRight size={20} />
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

            {/* スコアランク表 */}
            <section style={{ maxWidth: 900, margin: '0 auto', padding: '72px 32px' }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 8 }}>マナースコアのランク表</h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 48 }}>宿泊のたびにスコアが積み上がり、割引率が自動で上がります</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
                    {SCORE_RANKS.map(r => (
                        <div key={r.rank} style={{ background: r.bg, border: `1px solid ${r.color}40`, borderRadius: 20, padding: '28px 24px', textAlign: 'center', transition: 'transform 0.15s' }}
                            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
                            onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                        >
                            <div style={{ fontSize: 36, marginBottom: 10 }}>
                                {r.rank === 'ブロンズ' ? '🥉' : r.rank === 'シルバー' ? '🥈' : r.rank === 'ゴールド' ? '🥇' : '💎'}
                            </div>
                            <div style={{ fontSize: 20, fontWeight: 800, color: r.color, marginBottom: 4 }}>{r.rank}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>{r.pt}</div>
                            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>{r.discount}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>宿泊料金割引</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--border)', padding: '72px 32px' }}>
                <div style={{ maxWidth: 720, margin: '0 auto' }}>
                    <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 48 }}>よくある質問</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {FAQS.map(faq => (
                            <div key={faq.q} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '24px 28px', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10, color: 'var(--text-primary)', display: 'flex', gap: 10 }}>
                                    <span style={{ color: 'var(--brand)', flexShrink: 0 }}>Q.</span>{faq.q}
                                </div>
                                <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75, paddingLeft: 24 }}>
                                    {faq.a}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg, var(--brand), #8B5CF6)', color: 'white', padding: '72px 32px', textAlign: 'center' }}>
                <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16 }}>まずは宿泊場所を探してみる</h2>
                <p style={{ fontSize: 17, opacity: 0.9, marginBottom: 36, lineHeight: 1.6 }}>
                    マナースコア割引が適用された物件が今すぐ見つかります。
                </p>
                <button
                    onClick={() => navigate('/')}
                    style={{ background: 'white', color: 'var(--brand)', border: 'none', borderRadius: 12, padding: '18px 48px', fontSize: 16, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', transition: 'transform 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                >
                    物件を探す →
                </button>
            </section>

        </div>
    );
}
