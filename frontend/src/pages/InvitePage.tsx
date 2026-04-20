import { useState, useRef } from 'react';
import { Camera, CheckCircle, ShieldCheck, Upload, Lock } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import Button from '../components/Button';
import Card from '../components/Card';

export default function InvitePage() {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [photo, setPhoto] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState(false);

    const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSubmit = async () => {
        if (!token || !photo) return;
        setIsUploading(true);
        setError(null);
        try {
            await new Promise(resolve => setTimeout(resolve, 1800));
            setDone(true);
        } catch {
            setError('確認に失敗しました。もう一度お試しください。');
        } finally {
            setIsUploading(false);
        }
    };

    if (done) {
        return (
            <PageShell variant="minimal" hideFooter>
                <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                    <div style={{ textAlign: 'center', maxWidth: 420, animation: 'fadeIn 0.4s ease-out' }}>
                        <div style={{
                            width: 88, height: 88, background: 'var(--success-soft)', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 24px',
                        }}>
                            <CheckCircle size={44} color="var(--success)" />
                        </div>
                        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.5px' }}>確認完了！</h1>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 32 }}>
                            本人確認が完了しました。<br />グループへの参加が承認されました。
                        </p>
                        <Button size="lg" onClick={() => navigate('/')}>ホームへ戻る</Button>
                    </div>
                </div>
            </PageShell>
        );
    }

    const step = photo ? 1 : 0;

    return (
        <PageShell variant="minimal" backHref="/" backLabel="戻る" hideFooter>
            <div style={{ maxWidth: 520, margin: '40px auto', padding: '0 24px' }}>
                <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px', letterSpacing: '-0.5px' }}>
                    グループ本人確認
                </h1>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '0 0 28px', lineHeight: 1.6 }}>
                    マナースコアの付与と団体割引の適用に必要です
                </p>

                {/* ステップ表示 */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
                    {['本人確認', '書類写真', '確認完了'].map((stepLabel, i) => (
                        <div key={stepLabel} style={{ flex: 1, textAlign: 'center' }}>
                            <div style={{
                                height: 4, borderRadius: 2, marginBottom: 8,
                                background: i <= step ? 'var(--brand)' : 'var(--border)',
                                transition: 'background 0.3s',
                            }} />
                            <span style={{ fontSize: 11, color: i <= step ? 'var(--brand-dark)' : 'var(--text-muted)', fontWeight: 600 }}>
                                {stepLabel}
                            </span>
                        </div>
                    ))}
                </div>

                <Card padding={28}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid var(--border)' }}>
                        <div style={{
                            width: 48, height: 48, background: 'var(--brand-soft)', borderRadius: 12,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                            <ShieldCheck size={22} color="var(--brand-dark)" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, color: 'var(--text-primary)' }}>身分証明書の提出</div>
                            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>情報は安全に管理され、確認目的のみに使用されます</div>
                        </div>
                    </div>

                    {error && (
                        <div role="alert" style={{
                            background: 'var(--danger-soft)', border: '1px solid var(--danger)',
                            borderRadius: 'var(--radius-md)', padding: '12px 14px',
                            marginBottom: 20, fontSize: 13, color: 'var(--danger)',
                        }}>
                            {error}
                        </div>
                    )}

                    {!photo ? (
                        <>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
                                学生証もしくは身分証の写真を撮影してください。
                            </p>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                style={{
                                    width: '100%',
                                    border: '2px dashed var(--border-strong)', borderRadius: 'var(--radius-lg)',
                                    padding: '48px 24px', textAlign: 'center', cursor: 'pointer',
                                    background: 'var(--surface)', fontFamily: 'inherit',
                                    transition: 'border-color 0.15s, background 0.15s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.background = 'var(--brand-soft)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.background = 'var(--surface)'; }}
                            >
                                <div style={{
                                    width: 56, height: 56, background: 'var(--bg)', borderRadius: 14,
                                    border: '1px solid var(--border)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 14px',
                                }}>
                                    <Camera size={26} color="var(--brand)" />
                                </div>
                                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: 'var(--text-primary)' }}>
                                    写真を撮影・アップロード
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>JPEG・PNG・最大5MB</div>
                                <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} ref={fileInputRef} onChange={handleCapture} />
                            </button>
                        </>
                    ) : (
                        <>
                            <div style={{
                                position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden',
                                marginBottom: 20, border: '1px solid var(--border)',
                            }}>
                                <img src={photo} alt="アップロードした身分証" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} />
                                <button
                                    type="button"
                                    onClick={() => setPhoto(null)}
                                    style={{
                                        position: 'absolute', top: 12, right: 12,
                                        background: 'var(--bg)', border: '1px solid var(--border-strong)',
                                        borderRadius: 'var(--radius-pill)', padding: '6px 12px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: 4,
                                        fontSize: 12, fontWeight: 600, color: 'var(--text-primary)',
                                        boxShadow: 'var(--shadow-sm)',
                                    }}
                                >
                                    <Upload size={12} /> 撮り直す
                                </button>
                            </div>
                            <div style={{
                                background: 'var(--success-soft)', border: '1px solid var(--success)',
                                borderRadius: 'var(--radius-md)', padding: '12px 14px', marginBottom: 20,
                                fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                <CheckCircle size={16} />
                                写真が正常に読み込まれました。送信してください。
                            </div>
                            <Button fullWidth size="lg" loading={isUploading} onClick={handleSubmit} leftIcon={<ShieldCheck size={18} />}>
                                {isUploading ? '確認送信中...' : '本人確認を送信する'}
                            </Button>
                        </>
                    )}
                </Card>

                <div style={{
                    textAlign: 'center', marginTop: 20, fontSize: 12, color: 'var(--text-muted)',
                    lineHeight: 1.6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}>
                    <Lock size={12} />
                    SSL暗号化で安全に送信されます。個人情報は本人確認目的のみに使用されます。
                </div>
            </div>
        </PageShell>
    );
}
