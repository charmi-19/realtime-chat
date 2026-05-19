import { chatStore } from '../../store/chatStore';
import { Message } from '@shared/types/message.types';

interface GetHistoryParams {
  limit?: number;
}

export function getHistory(params: GetHistoryParams): Message[] {
  const limit = params.limit ?? 50;
  return chatStore.getMessages(limit);
}
