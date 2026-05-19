import React, { useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useSocket } from './hooks/useSocket';
import ChatWindow from './components/Chat/ChatWindow';
import Sidebar from './components/Sidebar/Sidebar';
import AnimatedIcon from './components/ThreeIcon/AnimatedIcon';
import StatusDot from './components/UI/StatusDot';
import { selectCurrentUser } from './store/selectors/usersSelectors';
import { RootState } from './store';

const App: React.FC = () => {
  const { joinChat } = useSocket();
  const currentUser = useSelector(selectCurrentUser);
  const connectionStatus = useSelector((state: RootState) => state.connection.status);
  const [usernameInput, setUsernameInput] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoin = useCallback(async () => {
    if (!usernameInput.trim() || isJoining) return;

    setIsJoining(true);
    setError(null);
    try {
      await joinChat(usernameInput.trim());
    } catch (err: unknown) {
      const rpcErr = err as { message?: string };
      setError(rpcErr.message || 'Failed to join. Please try again.');
    } finally {
      setIsJoining(false);
    }
  }, [usernameInput, isJoining, joinChat]);

  // Username entry screen
  if (!currentUser) {
    return (
      <div className="h-screen flex items-center justify-center bg-dark-950">
        <div className="w-full max-w-sm mx-4">
          <div className="bg-dark-900 border border-dark-700 rounded-xl p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16">
                <AnimatedIcon />
              </div>
            </div>
            <h1 className="text-xl font-semibold text-dark-50 text-center mb-1 font-mono">
              realtime-chat
            </h1>
            <p className="text-dark-400 text-center text-sm mb-6">
              Enter a username to join
            </p>

            <div className="flex items-center gap-2 mb-3">
              <StatusDot status={connectionStatus} />
            </div>

            {error && (
              <div className="text-danger text-xs font-mono mb-3 p-2 bg-danger/10 rounded border border-danger/20">
                {error}
              </div>
            )}

            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
              placeholder="Username"
              maxLength={20}
              disabled={connectionStatus !== 'connected' || isJoining}
              autoFocus
              className="w-full bg-dark-800 border border-dark-600 rounded-lg px-4 py-2.5 text-sm text-dark-50 placeholder-dark-400 font-mono focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-colors disabled:opacity-50 mb-3"
            />

            <button
              onClick={handleJoin}
              disabled={!usernameInput.trim() || connectionStatus !== 'connected' || isJoining}
              className="w-full py-2.5 bg-accent/20 text-accent border border-accent/30 rounded-lg font-mono text-sm font-medium hover:bg-accent/30 focus:outline-none focus:ring-1 focus:ring-accent/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {isJoining ? 'Joining...' : 'Join Chat'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Chat screen
  return (
    <div className="h-screen flex flex-col bg-dark-950">
      {/* Header */}
      <header className="h-14 bg-dark-900 border-b border-dark-700 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <AnimatedIcon />
          <h1 className="text-sm font-semibold text-dark-100 font-mono">realtime-chat</h1>
        </div>
        <div className="flex items-center gap-4">
          <StatusDot status={connectionStatus} />
          <span className="text-xs text-dark-400 font-mono">
            {currentUser.username}
          </span>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <ChatWindow />
      </div>
    </div>
  );
};

export default App;
