import React from 'react';

interface BadgeProps {
  count: number;
}

const Badge: React.FC<BadgeProps> = ({ count }) => {
  if (count === 0) return null;

  return (
    <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-mono font-medium bg-accent/20 text-accent rounded-full">
      {count}
    </span>
  );
};

export default React.memo(Badge);
