import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConnectionState {
  status: 'connected' | 'disconnected' | 'connecting';
  error: string | null;
}

const initialState: ConnectionState = {
  status: 'disconnected',
  error: null,
};

const connectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<ConnectionState['status']>) {
      state.status = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setStatus, setError } = connectionSlice.actions;
export default connectionSlice.reducer;
