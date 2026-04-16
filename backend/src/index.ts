import express from 'express';
import cors from 'cors';
import * as trpcExpress from '@trpc/server/adapters/express';
import { router } from './trpc';
import { inviteRouter } from './routers/invite';
import { verificationRouter } from './routers/verification';
import { bookingRouter } from './routers/booking';
import { questRouter } from './routers/quest';

// Merge all routers
export const appRouter = router({
    invite: inviteRouter,
    verification: verificationRouter,
    booking: bookingRouter,
    quest: questRouter,
});

export type AppRouter = typeof appRouter;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

// tRPC API Endpoint
app.use(
    '/trpc',
    trpcExpress.createExpressMiddleware({
        router: appRouter,
        createContext: () => ({}) // Provide DB or Request Context here
    })
);

app.get('/', (req, res) => {
    res.send('Compass API Running. tRPC at /trpc');
});

app.listen(PORT, () => {
    console.log(`🚀 Compass Backend server listening at http://localhost:${PORT}`);
});
