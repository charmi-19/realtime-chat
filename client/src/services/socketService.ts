import { io, Socket } from 'socket.io-client';
import { JsonRpcRequest, JsonRpcResponse } from '@shared/types/rpc.types';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';

class SocketService {
  private socket: Socket | null = null;
  private pendingRequests: Map<string, {
    resolve: (value: unknown) => void;
    reject: (reason: unknown) => void;
  }> = new Map();
  private requestId = 0;

  connect(): Socket {
    if (this.socket?.connected) return this.socket;

    this.socket = io(SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
    });

    this.socket.on('rpc:response', (response: JsonRpcResponse) => {
      const pending = this.pendingRequests.get(response.id);
      if (!pending) return;

      this.pendingRequests.delete(response.id);

      if ('error' in response) {
        pending.reject(response.error);
      } else {
        pending.resolve(response.result);
      }
    });

    return this.socket;
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
    this.pendingRequests.clear();
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  on(event: string, callback: (...args: unknown[]) => void): void {
    this.socket?.on(event, callback);
  }

  off(event: string, callback?: (...args: unknown[]) => void): void {
    this.socket?.off(event, callback);
  }

  async rpcCall<T = unknown>(method: string, params?: Record<string, unknown>): Promise<T> {
    if (!this.socket?.connected) {
      throw new Error('Socket not connected');
    }

    const id = `req_${Date.now()}_${++this.requestId}`;

    const request: JsonRpcRequest = {
      jsonrpc: '2.0',
      method,
      params,
      id,
    };

    return new Promise<T>((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pendingRequests.delete(id);
        reject(new Error(`RPC call "${method}" timed out`));
      }, 10000);

      this.pendingRequests.set(id, {
        resolve: (value) => {
          clearTimeout(timeout);
          resolve(value as T);
        },
        reject: (reason) => {
          clearTimeout(timeout);
          reject(reason);
        },
      });

      this.socket!.emit('rpc', request);
    });
  }
}

export const socketService = new SocketService();
