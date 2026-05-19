import React from 'react';
import { User } from '@shared/types/rpc.types';

interface UserListProps {
  users: User[];
  currentUserId: string | null;
}

const UserList: React.FC<UserListProps> = ({ users, currentUserId }) => {
  return (
    <ul className="space-y-1">
      {users.map((user) => (
        <li
          key={user.userId}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-dark-700/50 transition-colors"
        >
          <div className="w-2 h-2 rounded-full bg-success flex-shrink-0" />
          <span className="text-sm text-dark-100 truncate font-mono">
            {user.username}
            {user.userId === currentUserId && (
              <span className="text-dark-400 ml-1">(you)</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default React.memo(UserList);
