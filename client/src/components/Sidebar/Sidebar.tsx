import React from 'react';
import { useSelector } from 'react-redux';
import UserList from './UserList';
import Badge from '../UI/Badge';
import { selectOnlineUsers } from '../../store/selectors/usersSelectors';
import { selectCurrentUser } from '../../store/selectors/usersSelectors';

const Sidebar: React.FC = () => {
  const onlineUsers = useSelector(selectOnlineUsers);
  const currentUser = useSelector(selectCurrentUser);

  return (
    <aside className="w-64 bg-dark-900 border-r border-dark-700 flex flex-col">
      <div className="p-4 border-b border-dark-700">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-dark-200 uppercase tracking-wider">
            Online
          </h2>
          <Badge count={onlineUsers.length} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        <UserList
          users={onlineUsers}
          currentUserId={currentUser?.userId ?? null}
        />
      </div>
    </aside>
  );
};

export default React.memo(Sidebar);
