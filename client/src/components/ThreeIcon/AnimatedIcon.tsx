import React, { useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useThreeIcon } from '../../hooks/useThreeIcon';
import { selectMessageCount } from '../../store/selectors/messagesSelectors';

const AnimatedIcon: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { triggerAnimation } = useThreeIcon(containerRef);
  const messageCount = useSelector(selectMessageCount);
  const prevCount = useRef(messageCount);

  useEffect(() => {
    if (messageCount > prevCount.current) {
      triggerAnimation();
    }
    prevCount.current = messageCount;
  }, [messageCount, triggerAnimation]);

  return (
    <div
      ref={containerRef}
      className="w-12 h-12 cursor-pointer"
      title="3D Chat Icon"
    />
  );
};

export default React.memo(AnimatedIcon);
