import { useState } from 'react';
import { Camera, CheckCircle, Trash2, Lightbulb, Lock, Upload, ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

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
        return (
            <div style={{ minHeight: '100vh', background: '#f0faf9', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <div style={{ textAlign: 'center', maxWidth: 400 }}>
                    <div style={{ width: 80, height: 80, background: '#00A699', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                        <CheckCircle size={40} color="white" />
                    </div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>報告完了！</h1>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>
                        オーナーが内容を確認次第、報酬が振り込まれます。
                    </p>
                    <p style={{ color: '#00A699', fontWeight: 700, fontSize: 18, marginBottom: 32 }}>
                        +{quests.find(q => q.id === activeTask)?.reward} マナースコア +10pt
                    </p>
                    <button
                        onClick={() => { setDone(false); setPhoto(null); }}
                        style={{ background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 12, padding: '16px 32px', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
                    >
                        別のクエストを報告する
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-soft)', fontFamily: 'inherit' }}>
            {/* ヘッダー */}
            <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <Link to="/" style={{ color: 'var(--text-primary)', display: 'flex' }}>
                    <ArrowLeft size={22} />
                </Link>
                <span style={{ fontSize: 17, fontWeight: 700 }}>L1マナークエスト</span>
                <div style={{ marginLeft: 'auto', background: '#fff0f3', color: 'var(--brand)', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                    承認で即時報酬
                </div>
            </header>

            <div style={{ maxWidth: 640, margin: '32px auto', padding: '0 24px' }}>

                {/* クエスト選択 */}
                <div style={{ marginBottom: 24 }}>
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>タスクを選んで報告</h2>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>完了したタスクを選び、証拠写真を撮影してください</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {quests.map(q => (
                            <button
                                key={q.id}
                                onClick={() => { setActiveTask(q.id); setPhoto(null); }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 16,
                                    padding: '20px 24px',
                                    background: activeTask === q.id ? 'white' : 'white',
                                    border: activeTask === q.id ? '2px solid var(--brand)' : '1px solid var(--border)',
                                    borderRadius: 16, cursor: 'pointer', textAlign: 'left',
                                    boxShadow: activeTask === q.id ? '0 0 0 1px var(--brand)' : 'var(--shadow-sm)',
                                    transition: 'all 0.15s',
                                }}
                            >
                                <div style={{
                                    width: 48, height: 48, borderRadius: 12,
                                    background: activeTask === q.id ? '#fff0f3' : 'var(--bg-soft)',
                                    color: activeTask === q.id ? 'var(--brand)' : 'var(--text-secondary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0,
                                    transition: 'all 0.15s',
                                }}>
                                    {q.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)', marginBottom: 4 }}>{q.label}</div>
                                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{q.desc}</div>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <div style={{ color: '#00A699', fontWeight: 700, fontSize: 15 }}>{q.reward}</div>
                                    <ChevronRight size={16} color="var(--text-light)" />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* 写真アップロードカード */}
                <div style={{ background: 'white', borderRadius: 20, padding: 28, border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>
                        「{quests.find(q => q.id === activeTask)?.label}」の証拠写真
                    </h3>

                    {error && (
                        <div style={{ background: '#fff0f3', border: '1px solid #f5c6cb', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#c62828' }}>
                            {error}
                        </div>
                    )}

                    {!photo ? (
                        <label style={{
                            display: 'block', border: '2px dashed var(--border)', borderRadius: 14, padding: '40px 24px',
                            textAlign: 'center', cursor: 'pointer', transition: 'all 0.15s',
                        }}
                            onMouseEnter={e => { (e.currentTarget as HTMLLabelElement).style.borderColor = 'var(--brand)'; (e.currentTarget as HTMLLabelElement).style.background = '#fff8f9'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLLabelElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLLabelElement).style.background = 'transparent'; }}
                        >
                            <div style={{ width: 52, height: 52, background: 'var(--bg-soft)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                                <Camera size={24} color="var(--text-secondary)" />
                            </div>
                            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 6 }}>写真を撮影・選択</div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>スマホカメラで直接撮影できます</div>
                            <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleCapture} />
                        </label>
                    ) : (
                        <div>
                            <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', marginBottom: 16, border: '1px solid var(--border)' }}>
                                <img src={photo} alt="Quest proof" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} />
                                <button
                                    onClick={() => setPhoto(null)}
                                    style={{ position: 'absolute', top: 10, right: 10, background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, boxShadow: 'var(--shadow-sm)' }}
                                >
                                    <Upload size={12} />撮り直す
                                </button>
                            </div>

                            <button
                                onClick={handleSubmit}
                                disabled={isUploading}
                                style={{
                                    width: '100%', background: isUploading ? '#ccc' : 'var(--brand)', color: 'white',
                                    border: 'none', borderRadius: 12, padding: '18px', fontSize: 16, fontWeight: 700,
                                    cursor: isUploading ? 'not-allowed' : 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                                    boxShadow: isUploading ? 'none' : '0 4px 12px rgba(255,56,92,0.3)',
                                    transition: 'all 0.15s',
                                }}
                            >
                                {isUploading
                                    ? <><div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />送信中...</>
                                    : <><CheckCircle size={18} />報告して報酬を申請する</>
                                }
                            </button>
                            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                        </div>
                    )}
                </div>

                {/* 注意書き */}
                <div style={{ marginTop: 20, padding: '16px 20px', background: 'white', borderRadius: 12, border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>L1マナークエストとは？</strong><br />
                    プロの清掃を求めるものではありません。宿泊者としての最低限の「整理整頓・施錠」を証明する機能です。オーナー承認後、Stripeで即時報酬とマナースコア加点が行われます。
                </div>
            </div>
        </div>
    );
}
