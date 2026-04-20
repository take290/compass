import { Trophy, Medal, Award, Gem } from 'lucide-react';
import { ReactNode } from 'react';

type Rank = 'platinum' | 'gold' | 'silver' | 'bronze' | number;

type Props = {
    rank: Rank;
    size?: number;
};

function getRankConfig(rank: Rank): { label: string; bg: string; color: string; icon: ReactNode; border: string } {
    if (rank === 'platinum') return { label: 'プラチナ', bg: '#EDE9FE', color: '#6D28D9', border: '#DDD6FE', icon: <Gem size={14} /> };
    if (rank === 'gold' || rank === 1) return { label: rank === 1 ? '1' : 'ゴールド', bg: '#FEF3C7', color: '#B45309', border: '#FDE68A', icon: <Trophy size={14} /> };
    if (rank === 'silver' || rank === 2) return { label: rank === 2 ? '2' : 'シルバー', bg: '#F3F4F6', color: '#4B5563', border: '#E5E7EB', icon: <Medal size={14} /> };
    if (rank === 'bronze' || rank === 3) return { label: rank === 3 ? '3' : 'ブロンズ', bg: '#FFEDD5', color: '#9A3412', border: '#FED7AA', icon: <Award size={14} /> };
    return { label: String(rank), bg: 'var(--surface-muted)', color: 'var(--text-secondary)', border: 'var(--border)', icon: null };
}

export default function RankBadge({ rank, size = 14 }: Props) {
    const config = getRankConfig(rank);
    const isNumericOnly = typeof rank === 'number' && rank > 3;

    if (isNumericOnly) {
        return (
            <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'var(--surface-muted)', color: 'var(--text-muted)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 800,
            }}>
                {rank}
            </div>
        );
    }

    return (
        <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: config.bg, color: config.color,
            border: `1px solid ${config.border}`,
            padding: '4px 10px', borderRadius: 'var(--radius-pill)',
            fontSize: 12, fontWeight: 700,
        }}>
            <span style={{ display: 'inline-flex', width: size, height: size }}>{config.icon}</span>
            <span>{config.label}</span>
        </div>
    );
}
