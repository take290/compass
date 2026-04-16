import { initTRPC } from '@trpc/server';
import { z } from 'zod';
import { db } from './db';

// You can pass Context in generic here if needed
const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;
