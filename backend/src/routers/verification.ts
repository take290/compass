import { z } from 'zod';
import { publicProcedure, router } from '../trpc';
import { db } from '../db';
import { groupMembers, users, bookings } from '../db/schema';
import { eq, and } from 'drizzle-orm';

export const verificationRouter = router({
    verifyMember: publicProcedure
        .input(
            z.object({
                inviteToken: z.string(),
                userId: z.string().uuid(),
                studentIdPhotoUrl: z.string().url(), // Mock OCR/S3 URL for this MVP
            })
        )
        .mutation(async ({ input }) => {
            // 1. Validate Invite Token
            const invite = await db.query.groupMembers.findFirst({
                where: eq(groupMembers.inviteToken, input.inviteToken),
            });

            if (!invite) {
                throw new Error('Invalid or expired invitation link');
            }

            if (invite.verificationStatus === 'verified') {
                throw new Error('This invitation has already been used');
            }

            // 2. Transact: Update Member Status + User Status + Check Group Completion
            await db.transaction(async (tx) => {
                // Update the member slot with the specific user who verified
                await tx
                    .update(groupMembers)
                    .set({
                        userId: input.userId,
                        verificationStatus: 'verified'
                    })
                    .where(eq(groupMembers.id, invite.id));

                // Update the user's global verification status (Manner ecosystem)
                await tx
                    .update(users)
                    .set({ isVerified: 1 })
                    .where(eq(users.id, input.userId));

                // 3. Check if all members in the group are verified
                const allMembers = await tx.query.groupMembers.findMany({
                    where: eq(groupMembers.bookingId, invite.bookingId),
                });

                const allVerified = allMembers.every((m) => m.verificationStatus === 'verified');

                // If all verified, we can confirm the booking discount flag
                if (allVerified) {
                    await tx
                        .update(bookings)
                        .set({ status: 'confirmed' })
                        .where(eq(bookings.id, invite.bookingId));
                }
            });

            return { success: true, message: 'Verification successful' };
        }),
});
