import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../db';
import { groupMembers, bookings } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import crypto from 'crypto';

export const inviteRouter = router({
    createGroupInvite: publicProcedure
        .input(
            z.object({
                bookingId: z.string().uuid(),
                targetCount: z.number().min(1).max(50),
                organizerId: z.string().uuid(),
            })
        )
        .mutation(async ({ input }) => {
            // 1. 予約と幹事の検証 (TiDB)
            const targetBooking = await db.query.bookings.findFirst({
                where: and(
                    eq(bookings.id, input.bookingId),
                    eq(bookings.organizerId, input.organizerId)
                ),
            });

            if (!targetBooking) {
                throw new Error('Booking not found or you are not the organizer');
            }

            // 2. 指定数分の招待枠とトークンを生成
            const invitesToCreate = Array.from({ length: input.targetCount }).map(() => ({
                id: crypto.randomUUID(),
                bookingId: input.bookingId,
                inviteToken: crypto.randomBytes(32).toString('hex'), // セキュアトークン
                verificationStatus: 'pending' as const,
            }));

            // 3. TiDBへプレースホルダーレコード群を一括挿入
            await db.insert(groupMembers).values(invitesToCreate);

            // 4. トークンを含む招待URLリストを生成して返却
            const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
            const inviteUrls = invitesToCreate.map(
                (invite) => `${baseUrl}/invite/${invite.inviteToken}`
            );

            return {
                success: true,
                inviteUrls,
                createdCount: invitesToCreate.length,
            };
        }),
});
