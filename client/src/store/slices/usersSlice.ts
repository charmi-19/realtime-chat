import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@shared/types/rpc.types';

interface UsersState {
  currentUser: User | null;
  onlineUsers: User[];
}

const initialState: UsersState = {
  currentUser: null,
  onlineUsers: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setCurrentUser(state, action: PayloadAction<User>) {
      state.currentUser = action.payload;
    },
    setOnlineUsers(state, action: PayloadAction<User[]>) {
      state.onlineUsers = action.payload;
    },
    addUser(state, action: PayloadAction<User>) {
      const exists = state.onlineUsers.some(u => u.userId === action.payload.userId);
      if (!exists) {
        state.onlineUsers.push(action.payload);
      }
    },
    removeUser(state, action: PayloadAction<string>) {
      state.onlineUsers = state.onlineUsers.filter(u => u.userId !== action.payload);
    },
  },
});

export const { setCurrentUser, setOnlineUsers, addUser, removeUser } = usersSlice.actions;
export default usersSlice.reducer;
