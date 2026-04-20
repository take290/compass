import { useState } from 'react';
import { Camera, CheckCircle, Trash2, Lightbulb, Lock, Upload, ChevronRight, Sparkles } from 'lucide-react';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';

type QuestType = 'trash' | 'lights' | 'lock';

export default function QuestPage() {
    const [photo, setPhoto] = useState<string | null>(null);
    const [activeTask, setActiveTask] = useState<QuestType>('trash');
    const [isUploading, setIsUploading] = useState(false);
    const [done, setDone] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSubmit = async () => {
        if (!photo) return;
        setIsUploading(true);
        setError(null);
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setDone(true);
        } catch {
            setError('報告に失敗しました。もう一度お試しください。');
        } finally {
            setIsUploading(false);
        }
    };

    const quests: { id: QuestType; label: string; icon: React.ReactNode; desc: string; reward: string }[] = [
        { id: 'trash', label: 'ゴミまとめ', icon: <Trash2 size={22} />, desc: '指定のゴミ袋にまとめ、玄関横に配置する', reward: '¥200' },
        { id: 'lights', label: '全消灯', icon: <Lightbulb size={22} />, desc: '退室前にすべての照明が消えた状態を撮影する', reward: '¥150' },
        { id: 'lock', label: '施錠確認', icon: <Lock size={22} />, desc: '鍵を返却し、ドアが施錠された状態を撮影する', reward: '¥150' },
    ];

    if (done) {
        const current = quests.find(q => q.id === activeTask);
        return (
            <PageShell variant="minimal" hideFooter>
                <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                    <div style={{ textAlign: 'center', maxWidth: 440, animation: 'fadeIn 0.4s ease-out' }}>
                        <div style={{
                            width: 88, height: 88, background: 'var(--success-soft)', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                        }}>
                            <CheckCircle size={44} color="var(--success)" />
                        </div>
                        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.5px' }}>報告完了！</h1>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
                            オーナーが内容を確認次第、報酬が振り込まれます。
                        </p>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 10,
                            background: 'var(--success-soft)', color: 'var(--success)',
                            padding: '12px 20px', borderRadius: 'var(--radius-pill)',
                            fontWeight: 800, fontSize: 16, marginBottom: 32,
                        }}>
                            <Sparkles size={18} />
                            +{current?.reward} / マナースコア +10pt
                        </div>
                        <div>
                            <Button size="lg" onClick={() => { setDone(false); setPhoto(null); }}>
                                別のクエストを報告する
                            </Button>
                        </div>
                    </div>
                </div>
            </PageShell>
        );
    }

    return (
        <PageShell
            variant="minimal" backHref="/" backLabel="戻る" hideFooter
            rightSlot={<Badge variant="brand">承認で即時報酬</Badge>}
        >
            <div style={{ maxWidth: 680, margin: '32px auto', padding: '0 24px' }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 6px', letterSpacing: '-0.5px' }}>
                    L1 マナークエスト
                </h1>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '0 0 28px', lineHeight: 1.6 }}>
                    完了したタスクを選び、証拠写真を撮影してください
                </p>

                {/* クエスト選択 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                    {quests.map(q => {
                        const active = activeTask === q.id;
                        return (
                            <button
                                key={q.id}
                                type="button"
                                onClick={() => { setActiveTask(q.id); setPhoto(null); }}
                                aria-pressed={active}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 16,
                                    padding: '18px 22px', fontFamily: 'inherit',
                                    background: 'var(--bg)',
                                    border: `1px solid ${active ? 'var(--brand)' : 'var(--border)'}`,
                                    borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left',
                                    boxShadow: active ? '0 0 0 3px var(--brand-soft)' : 'var(--shadow-xs)',
                                    transition: 'border-color 0.15s, box-shadow 0.15s',
                                }}
                            >
                                <div style={{
                                    width: 48, height: 48, borderRadius: 12,
                                    background: active ? 'var(--brand-soft)' : 'var(--surface-muted)',
                                    color: active ? 'var(--brand-dark)' : 'var(--text-secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0, transition: 'background 0.15s, color 0.15s',
                                }}>
                                    {q.icon}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 2 }}>{q.label}</div>
                                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{q.desc}</div>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ color: 'var(--success)', fontWeight: 700, fontSize: 15 }}>{q.reward}</div>
                                    <ChevronRight size={16} color="var(--text-muted)" />
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* 写真アップロード */}
                <Card padding={28}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px' }}>
                        「{quests.find(q => q.id === activeTask)?.label}」の証拠写真
                    </h3>

                    {error && (
                        <div role="alert" style={{
                            background: 'var(--danger-soft)', border: '1px solid var(--danger)',
                            borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 16,
                            fontSize: 13, color: 'var(--danger)',
                        }}>
                            {error}
                        </div>
                    )}

                    {!photo ? (
                        <label
                            style={{
                                display: 'block', border: '2px dashed var(--border-strong)',
                                borderRadius: 'var(--radius-lg)', padding: '40px 24px',
                                textAlign: 'center', cursor: 'pointer',
                                background: 'var(--surface)',
                                transition: 'border-color 0.15s, background 0.15s',
                            }}
                            onMouseEnter={e => { (e.currentTarget as HTMLLabelElement).style.borderColor = 'var(--brand)'; (e.currentTarget as HTMLLabelElement).style.background = 'var(--brand-soft)'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLLabelElement).style.borderColor = 'var(--border-strong)'; (e.currentTarget as HTMLLabelElement).style.background = 'var(--surface)'; }}
                        >
                            <div style={{
                                width: 52, height: 52, background: 'var(--bg)', border: '1px solid var(--border)',
                                borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 12px',
                            }}>
                                <Camera size={22} color="var(--brand)" />
                            </div>
                            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>写真を撮影・選択</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>スマホカメラで直接撮影できます</div>
                            <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleCapture} />
                        </label>
                    ) : (
                        <div>
                            <div style={{
                                position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden',
                                marginBottom: 16, border: '1px solid var(--border)',
                            }}>
                                <img src={photo} alt="クエスト証拠写真" style={{ width: '100%', height: 240, objectFit: 'cover', display: 'block' }} />
                                <button
                                    type="button"
                                    onClick={() => setPhoto(null)}
                                    style={{
                                        position: 'absolute', top: 10, right: 10,
                                        background: 'var(--bg)', border: '1px solid var(--border-strong)',
                                        borderRadius: 'var(--radius-pill)', padding: '6px 12px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: 4,
                                        fontSize: 12, fontWeight: 600, color: 'var(--text-primary)',
                                        boxShadow: 'var(--shadow-sm)',
                                    }}
                                >
                                    <Upload size={12} />撮り直す
                                </button>
                            </div>
                            <Button fullWidth size="lg" loading={isUploading} onClick={handleSubmit} leftIcon={<CheckCircle size={18} />}>
                                {isUploading ? '送信中...' : '報告して報酬を申請する'}
                            </Button>
                        </div>
                    )}
                </Card>

                <Card padding="16px 20px" tone="muted" style={{ marginTop: 20 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                        <strong style={{ color: 'var(--text-primary)' }}>L1マナークエストとは？</strong><br />
                        プロの清掃を求めるものではありません。宿泊者としての最低限の「整理整頓・施錠」を証明する機能です。オーナー承認後、Stripeで即時報酬とマナースコア加点が行われます。
                    </div>
                </Card>
            </div>
        </PageShell>
    );
}
