import { configureStore } from '@reduxjs/toolkit';
import messagesReducer from './slices/messagesSlice';
import usersReducer from './slices/usersSlice';
import connectionReducer from './slices/connectionSlice';

export const store = configureStore({
  reducer: {
    messages: messagesReducer,
    users: usersReducer,
    connection: connectionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
