
import React from 'react';
import { X, Bell } from 'lucide-react';
import { AppNotification } from '../types';

interface NotificationPanelProps {
  notifications: AppNotification[];
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications, onClose }) => {
  const sortedNotifications = [...notifications].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="fixed inset-0 bg-black/80 z-[200] flex flex-col items-center justify-center p-4 backdrop-blur-md page-enter">
      <div className="w-full max-w-md h-[80vh] bg-[#121212] rounded-[2.5rem] border border-white/10 shadow-2xl flex flex-col">
        <header className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-[var(--primary)]" />
            <h2 className="text-xl font-black uppercase text-white tracking-tighter">Notifications</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-white transition-colors rounded-full"><X size={24} /></button>
        </header>
        <div className="flex-1 overflow-y-auto custom-scroll p-6 space-y-4">
          {sortedNotifications.length === 0 ? (
            <div className="text-center text-gray-500 py-20">No notifications yet.</div>
          ) : (
            sortedNotifications.map(notif => (
              <div key={notif.id} className="bg-white/5 p-5 rounded-2xl border-l-4 border-[var(--primary)]">
                <p className="text-sm font-bold text-white mb-1">{notif.title}</p>
                <p className="text-xs text-gray-300 mb-3">{notif.message}</p>
                <p className="text-[10px] text-gray-500 font-semibold">{new Date(notif.timestamp).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
