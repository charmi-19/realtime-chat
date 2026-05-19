import React from 'react';
import { useChat } from '../../hooks/useChat';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { useSelector } from 'react-redux';
import { selectMessagesStatus } from '../../store/selectors/messagesSelectors';

const ChatWindow: React.FC = () => {
  const { messages, sendMessage, currentUser } = useChat();
  const status = useSelector(selectMessagesStatus);

  if (status === 'loading') {
    return (
      <div className="flex-1 flex items-center justify-center bg-dark-950">
        <div className="text-dark-400 font-mono text-sm animate-pulse">
          Loading messages...
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-dark-950">
      <MessageList
        messages={messages}
        currentUserId={currentUser?.userId ?? null}
      />
      <MessageInput
        onSend={sendMessage}
        disabled={!currentUser}
      />
    </div>
  );
};

export default React.memo(ChatWindow);
