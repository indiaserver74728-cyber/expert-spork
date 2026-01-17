
import React from 'react';
import { User } from '../types';
import { Trophy, Share2 } from 'lucide-react';

interface LeaderboardViewProps {
  users: User[];
}

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ users }) => {
  // Sort real users by totalWinnings descending
  const sortedUsers = [...users].sort((a, b) => (b.totalWinnings || 0) - (a.totalWinnings || 0)).slice(0, 20);

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black uppercase flex items-center gap-3">
          <Trophy size={28} className="text-yellow-500" /> Winning Kings
        </h2>
        <button className="p-2 text-white"><Share2 size={24} /></button>
      </div>

      <div className="bg-[#121212] rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="bg-yellow-500 text-black px-4 py-3 grid grid-cols-6 text-[10px] font-black uppercase tracking-widest">
           <div className="col-span-1">Rank</div>
           <div className="col-span-3">Agent</div>
           <div className="col-span-2 text-right">Total Win 💎</div>
        </div>
        <div className="divide-y divide-gray-800">
           {sortedUsers.map((player, index) => (
             <div key={player.id} className="grid grid-cols-6 items-center px-4 py-5 hover:bg-gray-900 transition-colors">
                <div className="col-span-1">
                  {index < 3 ? (
                    <span className="text-xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </span>
                  ) : (
                    <span className="font-black text-[var(--primary)] text-sm">#{index + 1}</span>
                  )}
                </div>
                <div className="col-span-3 font-bold text-sm tracking-wide uppercase truncate pr-2">{player.name}</div>
                <div className="col-span-2 text-right font-black text-sm flex items-center justify-end gap-1">
                  {player.totalWinnings || 0} <span className="text-blue-400 text-xs">💎</span>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default LeaderboardView;
