import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
// *Note: Using sqlite-core for the initial setup example. TiDB Serverless is MySQL compatible.
// For production with TiDB, you would import from 'drizzle-orm/mysql-core' and use mysqlTable.
// I will use mysql-core to map properly to TiDB Serverless later.

import { mysqlTable, varchar, int, timestamp, float, mysqlEnum } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
    id: varchar('id', { length: 36 }).primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    isVerified: int('is_verified').default(0).notNull(), // 0: false, 1: true
    mannerScore: int('manner_score').default(0).notNull(),
    rank: varchar('rank', { length: 50 }).default('Novice').notNull(),
    walletBalance: int('wallet_balance').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const bookings = mysqlTable('bookings', {
    id: varchar('id', { length: 36 }).primaryKey(),
    organizerId: varchar('organizer_id', { length: 36 }).notNull().references(() => users.id),
    status: mysqlEnum('status', ['pending', 'confirmed', 'cancelled']).default('pending').notNull(),
    paymentStatus: mysqlEnum('payment_status', ['unpaid', 'paid']).default('unpaid').notNull(),
    basePrice: int('base_price').notNull(),
    discountRate: float('discount_rate').default(0).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const groupMembers = mysqlTable('group_members', {
    id: varchar('id', { length: 36 }).primaryKey(),
    bookingId: varchar('booking_id', { length: 36 }).notNull().references(() => bookings.id),
    userId: varchar('user_id', { length: 36 }), // Can be null initially if invited but not registered
    inviteToken: varchar('invite_token', { length: 128 }).notNull().unique(),
    verificationStatus: mysqlEnum('verification_status', ['pending', 'uploaded', 'verified']).default('pending').notNull(),
});

export const quests = mysqlTable('quests', {
    id: varchar('id', { length: 36 }).primaryKey(),
    bookingId: varchar('booking_id', { length: 36 }).notNull().references(() => bookings.id),
    taskType: mysqlEnum('task_type', ['trash', 'lights', 'lock']).notNull(),
    photoUrl: varchar('photo_url', { length: 1024 }),
    status: mysqlEnum('status', ['pending', 'reported', 'approved']).default('pending').notNull(),
});

export const mannerLogs = mysqlTable('manner_logs', {
    id: varchar('id', { length: 36 }).primaryKey(),
    userId: varchar('user_id', { length: 36 }).notNull().references(() => users.id),
    pointChange: int('point_change').notNull(),
    reason: varchar('reason', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
