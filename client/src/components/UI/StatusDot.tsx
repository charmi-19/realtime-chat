import React from 'react';

interface StatusDotProps {
  status: 'connected' | 'disconnected' | 'connecting';
}

const statusColors: Record<StatusDotProps['status'], string> = {
  connected: 'bg-success',
  disconnected: 'bg-danger',
  connecting: 'bg-warning animate-pulse',
};

const statusLabels: Record<StatusDotProps['status'], string> = {
  connected: 'Connected',
  disconnected: 'Disconnected',
  connecting: 'Connecting...',
};

const StatusDot: React.FC<StatusDotProps> = ({ status }) => {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
      <span className="text-xs text-dark-300 font-mono">{statusLabels[status]}</span>
    </div>
  );
};

export default React.memo(StatusDot);
