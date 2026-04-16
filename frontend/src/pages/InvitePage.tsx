import { useState, useRef } from 'react';
import { Camera, CheckCircle, ShieldCheck, Upload, ArrowLeft } from 'lucide-react';
import { useParams, useNavigate, Link } from 'react-router-dom';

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
            await new Promise(resolve => setTimeout(resolve, 1800)); // Mock upload
            setDone(true);
        } catch {
            setError('確認に失敗しました。もう一度お試しください。');
        } finally {
            setIsUploading(false);
        }
    };

    if (done) {
        return (
            <div style={{ minHeight: '100vh', background: '#F7FFF7', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <div style={{ textAlign: 'center', maxWidth: 400 }}>
                    <div style={{ width: 80, height: 80, background: '#00A699', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                        <CheckCircle size={40} color="white" />
                    </div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>確認完了！</h1>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 32 }}>
                        本人確認が完了しました。グループへの参加が承認されました。
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        style={{ background: 'var(--brand)', color: 'white', border: 'none', borderRadius: 12, padding: '16px 32px', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
                    >
                        ホームへ戻る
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
                <span style={{ fontSize: 17, fontWeight: 700 }}>身分証明書の提出</span>
            </header>

            <div style={{ maxWidth: 480, margin: '40px auto', padding: '0 24px' }}>

                {/* ステップ表示 */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
                    {['本人確認', '書類写真', '確認完了'].map((step, i) => (
                        <div key={step} style={{ flex: 1, textAlign: 'center' }}>
                            <div style={{
                                height: 4, borderRadius: 2, marginBottom: 8,
                                background: i <= (photo ? 1 : 0) ? 'var(--brand)' : 'var(--border)',
                            }} />
                            <span style={{ fontSize: 11, color: i <= (photo ? 1 : 0) ? 'var(--brand)' : 'var(--text-light)', fontWeight: 600 }}>{step}</span>
                        </div>
                    ))}
                </div>

                {/* メインカード */}
                <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid var(--border)' }}>
                        <div style={{ width: 48, height: 48, background: '#fff0f3', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <ShieldCheck size={24} color="var(--brand)" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>グループ本人確認</div>
                            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>マナースコアの付与と団体割引の適用に必要です</div>
                        </div>
                    </div>

                    {error && (
                        <div style={{ background: '#fff0f3', border: '1px solid #f5c6cb', borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#c62828' }}>
                            {error}
                        </div>
                    )}

                    {!photo ? (
                        <>
                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 24 }}>
                                学生証もしくは身分証の写真を撮影してください。情報は安全に管理され、確認目的のみに使用されます。
                            </p>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                style={{
                                    border: '2px dashed var(--border)', borderRadius: 16,
                                    padding: '48px 24px', textAlign: 'center', cursor: 'pointer',
                                    transition: 'border-color 0.15s, background 0.15s',
                                }}
                                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--brand)'; (e.currentTarget as HTMLDivElement).style.background = '#fff8f9'; }}
                                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLDivElement).style.background = 'transparent'; }}
                            >
                                <div style={{ width: 56, height: 56, background: 'var(--bg-soft)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    <Camera size={28} color="var(--text-secondary)" />
                                </div>
                                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8, color: 'var(--text-primary)' }}>写真を撮影・アップロード</div>
                                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>JPEG・PNG・最大5MB</div>
                                <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} ref={fileInputRef} onChange={handleCapture} />
                            </div>
                        </>
                    ) : (
                        <>
                            <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', marginBottom: 24, border: '1px solid var(--border)' }}>
                                <img src={photo} alt="ID" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
                                <button
                                    onClick={() => setPhoto(null)}
                                    style={{ position: 'absolute', top: 12, right: 12, background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600 }}
                                >
                                    <Upload size={12} /> 撮り直す
                                </button>
                            </div>
                            <div style={{ background: '#f0faf9', border: '1px solid #b2dfdb', borderRadius: 10, padding: '12px 16px', marginBottom: 24, fontSize: 13, color: '#00695c', display: 'flex', alignItems: 'center', gap: 8 }}>
                                <CheckCircle size={14} />
                                写真が正常に読み込まれました。送信してください。
                            </div>
                            <button
                                onClick={handleSubmit}
                                disabled={isUploading}
                                style={{
                                    width: '100%', background: 'var(--brand)', color: 'white', border: 'none',
                                    borderRadius: 12, padding: '18px', fontSize: 16, fontWeight: 700, cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    opacity: isUploading ? 0.7 : 1,
                                    boxShadow: '0 4px 12px rgba(255,56,92,0.3)',
                                }}
                            >
                                {isUploading
                                    ? <><div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />確認送信中...</>
                                    : <><ShieldCheck size={18} />本人確認を送信する</>
                                }
                            </button>
                            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                        </>
                    )}
                </div>

                {/* 安全性説明 */}
                <div style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: 'var(--text-light)', lineHeight: 1.6 }}>
                    🔒 SSL暗号化で安全に送信されます。個人情報は本人確認目的のみに使用されます。
                </div>
            </div>
        </div>
    );
}
