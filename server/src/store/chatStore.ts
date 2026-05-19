import { Message } from '@shared/types/message.types';
import { User } from '@shared/types/rpc.types';

const MAX_HISTORY = 50;

class ChatStore {
  private messages: Message[] = [];
  private users: Map<string, User> = new Map();

  addMessage(message: Message): void {
    this.messages.push(message);
    if (this.messages.length > MAX_HISTORY * 2) {
      this.messages = this.messages.slice(-MAX_HISTORY);
    }
  }

  getMessages(limit: number = MAX_HISTORY): Message[] {
    return this.messages.slice(-limit);
  }

  addUser(user: User): void {
    this.users.set(user.userId, user);
  }

  removeUser(userId: string): User | undefined {
    const user = this.users.get(userId);
    this.users.delete(userId);
    return user;
  }

  getUser(userId: string): User | undefined {
    return this.users.get(userId);
  }

  isUsernameTaken(username: string): boolean {
    const lower = username.toLowerCase();
    return Array.from(this.users.values()).some(u => u.username.toLowerCase() === lower);
  }

  getOnlineUsers(): User[] {
    return Array.from(this.users.values());
  }
}

export const chatStore = new ChatStore();
