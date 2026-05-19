import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import { setupSocketHandlers } from './rpc/rpcServer';
import { logger } from './utils/logger';

const PORT = process.env.PORT || 3001;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:4173'],
    methods: ['GET', 'POST'],
  },
});

setupSocketHandlers(io);

server.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
