import React from 'react';
import { Bell, Check, UserPlus, Star } from 'lucide-react';

export const NotificationsView: React.FC = () => {
  const notifications = [
    {
      id: 1,
      type: 'match',
      title: 'New Match Found!',
      message: 'You have a 95% match with Sarah Chen for React development.',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      type: 'message',
      title: 'New Message',
      message: 'Alex Rivera sent you a proposal for a skill swap.',
      time: '5 hours ago',
      read: false,
    },
    {
      id: 3,
      type: 'system',
      title: 'Profile Verified',
      message: 'Your portfolio has been verified by the community.',
      time: '1 day ago',
      read: true,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="text-indigo-600" /> Notifications
        </h2>
        <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div 
            key={notification.id} 
            className={`edu-card p-6 flex gap-4 ${!notification.read ? 'border-l-4 border-l-indigo-500 bg-indigo-50/30' : 'opacity-75'}`}
          >
            <div className={`p-3 rounded-xl h-fit ${
              notification.type === 'match' ? 'bg-purple-100 text-purple-600' :
              notification.type === 'message' ? 'bg-blue-100 text-blue-600' :
              'bg-green-100 text-green-600'
            }`}>
              {notification.type === 'match' ? <UserPlus size={20} /> :
               notification.type === 'message' ? <Bell size={20} /> :
               <Check size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-slate-900">{notification.title}</h3>
                <span className="text-xs font-medium text-slate-400">{notification.time}</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{notification.message}</p>
            </div>
            {!notification.read && (
              <div className="w-3 h-3 bg-indigo-500 rounded-full mt-2"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
