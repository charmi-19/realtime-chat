import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Message } from '@shared/types/message.types';

interface MessagesState {
  items: Message[];
  status: 'idle' | 'loading' | 'error';
}

const initialState: MessagesState = {
  items: [],
  status: 'idle',
};

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessage(state, action: PayloadAction<Message>) {
      state.items.push(action.payload);
    },
    setMessages(state, action: PayloadAction<Message[]>) {
      state.items = action.payload;
    },
    setStatus(state, action: PayloadAction<MessagesState['status']>) {
      state.status = action.payload;
    },
  },
});

export const { addMessage, setMessages, setStatus } = messagesSlice.actions;
export default messagesSlice.reducer;
