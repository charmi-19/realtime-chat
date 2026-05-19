export interface Message {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
  type: 'user' | 'system';
}
