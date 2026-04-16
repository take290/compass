import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../db';
import { bookings, users, groupMembers } from '../db/schema';
import { eq } from 'drizzle-orm';

export const bookingRouter = router({
    createBooking: publicProcedure
        .input(
            z.object({
                organizerId: z.string().uuid(),
                basePrice: z.number().positive(),
                targetCount: z.number().min(1),
            })
        )
        .mutation(async ({ input }) => {
            const organizer = await db.query.users.findFirst({
                where: eq(users.id, input.organizerId),
            });

            if (!organizer) {
                throw new Error('Organizer not found');
            }

            // 割引ロジックの簡易実装 (MVP用)
            // スコア100につき1%割引（最大30%）
            const discountRate = Math.min((organizer.mannerScore / 100) * 0.01, 0.3);

            const bookingId = crypto.randomUUID();

            await db.insert(bookings).values({
                id: bookingId,
                organizerId: organizer.id,
                basePrice: input.basePrice,
                discountRate: discountRate,
                status: 'pending', // Pending until all group members are verified
                paymentStatus: 'unpaid',
            });

            // 幹事自身の参加枠を自動生成 (Verified)
            await db.insert(groupMembers).values({
                id: crypto.randomUUID(),
                bookingId: bookingId,
                userId: organizer.id,
                inviteToken: crypto.randomBytes(32).toString('hex'),
                verificationStatus: 'verified', // 幹事は予約時に確認済みとする
            });

            return {
                success: true,
                bookingId,
                applicableDiscount: discountRate * 100 + '%',
            };
        }),
});
