import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../db';
import { quests, mannerLogs, users } from '../db/schema';
import { eq } from 'drizzle-orm';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
    apiVersion: '2023-10-16',
});

export const questRouter = router({
    reportQuest: publicProcedure
        .input(
            z.object({
                bookingId: z.string().uuid(),
                taskType: z.enum(['trash', 'lights', 'lock']),
                photoUrl: z.string().url(),
            })
        )
        .mutation(async ({ input }) => {
            const qId = crypto.randomUUID();
            await db.insert(quests).values({
                id: qId,
                bookingId: input.bookingId,
                taskType: input.taskType,
                photoUrl: input.photoUrl,
                status: 'reported',
            });
            return { success: true, questId: qId };
        }),

    approveQuest: publicProcedure
        .input(
            z.object({
                questId: z.string().uuid(),
                userId: z.string().uuid(), // The user who did the quest
                hostStripeAccountId: z.string(), // Owner's Stripe Connect ID
            })
        )
        .mutation(async ({ input }) => {
            const targetQuest = await db.query.quests.findFirst({
                where: eq(quests.id, input.questId),
            });

            if (!targetQuest || targetQuest.status !== 'reported') {
                throw new Error('Quest not found or not in reported state');
            }

            await db.transaction(async (tx) => {
                // 1. Mark quest as approved
                await tx.update(quests).set({ status: 'approved' }).where(eq(quests.id, input.questId));

                // 2. Add Manner Score (+10 points per L1 quest)
                await tx.insert(mannerLogs).values({
                    id: crypto.randomUUID(),
                    userId: input.userId,
                    pointChange: 10,
                    reason: `クエスト承認: ${targetQuest.taskType}`,
                });

                const userRecord = await tx.query.users.findFirst({
                    where: eq(users.id, input.userId)
                });

                if (userRecord) {
                    const newScore = userRecord.mannerScore + 10;
                    let newRank = userRecord.rank;
                    if (newScore > 50) newRank = 'Bronze';
                    if (newScore > 200) newRank = 'Silver';
                    if (newScore > 500) newRank = 'Gold';

                    await tx.update(users).set({
                        mannerScore: newScore,
                        rank: newRank,
                        walletBalance: userRecord.walletBalance + 500 // Mock 500 JPY reward
                    }).where(eq(users.id, input.userId));
                }
            });

            // 3. Initiate Stripe Payout from Host's Connect Account to User's linked account (mocking logic)
            // *Note: In a true production app, we would use Transfers or Payouts depending on the exact Stripe Connect topology (Custom/Express/Standard).
            try {
                /*
                await stripe.transfers.create({
                  amount: 500,
                  currency: 'jpy',
                  destination: 'acct_MOCK_USER_STRIPE', // The user who did the quest
                  transfer_group: input.questId,
                }, {
                  stripeAccount: input.hostStripeAccountId // Authenticate as the host
                });
                */
                console.log(`[Stripe Mock] Transferring 500 JPY for quest ${input.questId}`);
            } catch (e) {
                console.error('Stripe transfer failed', e);
                // Fallback compensation logic...
            }

            return { success: true, message: 'Quest approved, points awarded, and payout initiated.' };
        }),
});
