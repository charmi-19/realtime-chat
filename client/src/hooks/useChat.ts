import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { socketService } from '../services/socketService';
import { addMessage } from '../store/slices/messagesSlice';
import { selectCurrentUser } from '../store/selectors/usersSelectors';
import { selectMessages } from '../store/selectors/messagesSelectors';
import { Message } from '@shared/types/message.types';

export function useChat() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const messages = useSelector(selectMessages);

  const sendMessage = useCallback(async (text: string) => {
    if (!currentUser || !text.trim()) return;

    try {
      const { messageId, timestamp } = await socketService.rpcCall<{
        messageId: string;
        timestamp: number;
      }>('sendMessage', {
        text,
        userId: currentUser.userId,
      });

      const message: Message = {
        id: messageId,
        userId: currentUser.userId,
        username: currentUser.username,
        text: text.trim(),
        timestamp,
        type: 'user',
      };

      dispatch(addMessage(message));
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  }, [currentUser, dispatch]);

  return { messages, sendMessage, currentUser };
}
