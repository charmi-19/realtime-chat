import { JsonRpcRequest, JsonRpcResponse, RPC_ERRORS } from '@shared/types/rpc.types';
import { sendMessage } from './methods/sendMessage';
import { getHistory } from './methods/getHistory';
import { logger } from '../utils/logger';
import { Server, Socket } from 'socket.io';
import { chatStore } from '../store/chatStore';
import { Message } from '@shared/types/message.types';

type RpcHandler = (params: Record<string, unknown>, socket: Socket) => unknown;

const methods: Record<string, RpcHandler> = {
  sendMessage: (params, socket) => {
    const { result, message } = sendMessage(params as { text: string; userId: string });
    socket.broadcast.emit('message:new', message);
    return result;
  },
  getHistory: (params) => {
    return getHistory(params as { limit?: number });
  },
  setUsername: (params, socket) => {
    const { username } = params as { username: string };
    if (!username || typeof username !== 'string' || username.trim().length === 0) {
      throw { code: -32602, message: 'Invalid params: username is required' };
    }

    const userId = socket.id;
    const trimmed = username.trim();

    if (chatStore.isUsernameTaken(trimmed)) {
      throw { code: -32602, message: 'Username is already taken' };
    }

    const user = { userId, username: trimmed, joinedAt: Date.now() };

    chatStore.addUser(user);
    logger.info(`User joined: ${trimmed} (${userId})`);

    const systemMessage: Message = {
      id: `sys_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      userId: 'system',
      username: 'System',
      text: `${trimmed} joined the chat`,
      timestamp: Date.now(),
      type: 'system',
    };
    chatStore.addMessage(systemMessage);

    socket.broadcast.emit('message:new', systemMessage);
    socket.broadcast.emit('user:joined', user);

    return { userId, username: trimmed };
  },
};

export function handleRpcRequest(
  request: JsonRpcRequest,
  socket: Socket,
): JsonRpcResponse {
  if (request.jsonrpc !== '2.0' || !request.method || !request.id) {
    return {
      jsonrpc: '2.0',
      error: RPC_ERRORS.INVALID_REQUEST,
      id: request.id || 'unknown',
    };
  }

  const handler = methods[request.method];
  if (!handler) {
    return {
      jsonrpc: '2.0',
      error: RPC_ERRORS.METHOD_NOT_FOUND,
      id: request.id,
    };
  }

  try {
    const result = handler(request.params || {}, socket);
    return {
      jsonrpc: '2.0',
      result,
      id: request.id,
    };
  } catch (err: unknown) {
    const rpcErr = err as { code?: number; message?: string };
    return {
      jsonrpc: '2.0',
      error: {
        code: rpcErr.code ?? RPC_ERRORS.INTERNAL_ERROR.code,
        message: rpcErr.message ?? RPC_ERRORS.INTERNAL_ERROR.message,
      },
      id: request.id,
    };
  }
}

export function setupSocketHandlers(io: Server): void {
  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id}`);

    socket.emit('users:online', chatStore.getOnlineUsers());

    socket.on('rpc', (request: JsonRpcRequest) => {
      const response = handleRpcRequest(request, socket);
      socket.emit('rpc:response', response);
    });

    socket.on('disconnect', () => {
      const user = chatStore.removeUser(socket.id);
      if (user) {
        logger.info(`User left: ${user.username} (${socket.id})`);

        const systemMessage: Message = {
          id: `sys_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          userId: 'system',
          username: 'System',
          text: `${user.username} left the chat`,
          timestamp: Date.now(),
          type: 'system',
        };
        chatStore.addMessage(systemMessage);

        socket.broadcast.emit('message:new', systemMessage);
        socket.broadcast.emit('user:left', { userId: socket.id });
      }
    });
  });
}
