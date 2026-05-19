import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { socketService } from '../services/socketService';
import { addMessage, setMessages, setStatus as setMsgStatus } from '../store/slices/messagesSlice';
import { setOnlineUsers, addUser, removeUser, setCurrentUser } from '../store/slices/usersSlice';
import { setStatus, setError } from '../store/slices/connectionSlice';
import { Message } from '@shared/types/message.types';
import { User } from '@shared/types/rpc.types';

export function useSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setStatus('connecting'));
    const socket = socketService.connect();

    socket.on('connect', () => {
      dispatch(setStatus('connected'));
      dispatch(setError(null));
    });

    socket.on('disconnect', () => {
      dispatch(setStatus('disconnected'));
    });

    socket.on('connect_error', (err: Error) => {
      dispatch(setStatus('disconnected'));
      dispatch(setError(err.message));
    });

    socket.on('message:new', (message: Message) => {
      dispatch(addMessage(message));
    });

    socket.on('users:online', (users: User[]) => {
      dispatch(setOnlineUsers(users));
    });

    socket.on('user:joined', (user: User) => {
      dispatch(addUser(user));
    });

    socket.on('user:left', (data: { userId: string }) => {
      dispatch(removeUser(data.userId));
    });

    return () => {
      socketService.disconnect();
    };
  }, [dispatch]);

  const joinChat = async (username: string) => {
    dispatch(setMsgStatus('loading'));
    try {
      const result = await socketService.rpcCall<{ userId: string; username: string }>(
        'setUsername',
        { username },
      );
      dispatch(setCurrentUser({ ...result, joinedAt: Date.now() }));

      const history = await socketService.rpcCall<Message[]>('getHistory', { limit: 50 });
      dispatch(setMessages(history));
      dispatch(setMsgStatus('idle'));

      // Add self to online users
      dispatch(addUser({ ...result, joinedAt: Date.now() }));
    } catch (err) {
      dispatch(setMsgStatus('error'));
      throw err;
    }
  };

  return { joinChat };
}
