import React from 'react';
import { Message } from '@shared/types/message.types';
import { formatTime } from '../../utils/formatTime';

interface MessageItemProps {
  message: Message;
  isOwn: boolean;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, isOwn }) => {
  if (message.type === 'system') {
    return (
      <div className="flex justify-center py-1">
        <span className="text-xs text-dark-400 font-mono italic">
          {message.text}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} group`}>
      <div
        className={`max-w-[70%] rounded-lg px-4 py-2 ${
          isOwn
            ? 'bg-accent/15 border border-accent/20'
            : 'bg-dark-700 border border-dark-600'
        }`}
      >
        {!isOwn && (
          <div className="text-xs font-mono font-semibold text-accent mb-1">
            {message.username}
          </div>
        )}
        <div className="text-sm text-dark-50 break-words whitespace-pre-wrap">
          {message.text}
        </div>
        <div className={`text-xs font-mono mt-1 ${isOwn ? 'text-accent/50' : 'text-dark-400'}`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default React.memo(MessageItem);
