import { chatStore } from '../../store/chatStore';
import { Message } from '@shared/types/message.types';
import { logger } from '../../utils/logger';

interface SendMessageParams {
  text: string;
  userId: string;
}

interface SendMessageResult {
  messageId: string;
  timestamp: number;
}

export function sendMessage(params: SendMessageParams): { result: SendMessageResult; message: Message } {
  const { text, userId } = params;

  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    throw { code: -32602, message: 'Invalid params: text is required' };
  }
  if (!userId || typeof userId !== 'string') {
    throw { code: -32602, message: 'Invalid params: userId is required' };
  }

  const user = chatStore.getUser(userId);
  if (!user) {
    throw { code: -32602, message: 'Invalid params: user not found' };
  }

  const timestamp = Date.now();
  const messageId = `msg_${timestamp}_${Math.random().toString(36).slice(2, 8)}`;

  const message: Message = {
    id: messageId,
    userId,
    username: user.username,
    text: text.trim(),
    timestamp,
    type: 'user',
  };

  chatStore.addMessage(message);
  logger.info(`Message sent by ${user.username}: ${text.trim().slice(0, 50)}`);

  return {
    result: { messageId, timestamp },
    message,
  };
}
