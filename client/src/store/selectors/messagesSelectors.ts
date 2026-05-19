import { RootState } from '../index';

export const selectMessages = (state: RootState) => state.messages.items;
export const selectMessagesStatus = (state: RootState) => state.messages.status;
export const selectMessageCount = (state: RootState) => state.messages.items.length;
