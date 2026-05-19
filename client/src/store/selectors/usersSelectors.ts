import { RootState } from '../index';

export const selectCurrentUser = (state: RootState) => state.users.currentUser;
export const selectOnlineUsers = (state: RootState) => state.users.onlineUsers;
export const selectOnlineCount = (state: RootState) => state.users.onlineUsers.length;
