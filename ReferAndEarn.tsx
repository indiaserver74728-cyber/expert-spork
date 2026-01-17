
import React from 'react';
import { User, ReferralLog, AppConfig } from '../types';
import { Copy, Users, Gamepad2, Trophy, UserCheck } from 'lucide-react';

interface ReferAndEarnProps {
  user: User;
  referralLogs: ReferralLog[];
  appConfig: AppConfig;
}

const ReferAndEarn: React.FC<ReferAndEarnProps> = ({ user, referralLogs, appConfig }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(user.referralCode);
    alert('Referral code copied!');
  };

  const userReferrals = (referralLogs || [])
    .filter(log => log.referrerId === user.id && log.status !== 'Rejected')
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="p-4 space-y-8 flex flex-col items-center">
      <h2 className="text-2xl font-black uppercase">REFER & EARN</h2>
      
      <div className="w-full rounded-2xl overflow-hidden aspect-[1.2/1] bg-gray-800 shadow-2xl relative">
        <img src={appConfig.referralImageUrl || "https://picsum.photos/seed/refer/800/600"} className="w-full h-full object-cover" />
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-xl font-black uppercase">Refer More to Earn More! ✌️</h3>
        <p className="text-xs font-bold text-gray-400 px-4">
          {appConfig.referralText || "Invite your friends on App using your Referral Code to Earn Coins as Referral reward when they join first paid match. Your referred Friends also get some coins as reward."}
        </p>
      </div>

      <div className="w-full space-y-2">
        <p className="text-center text-[10px] font-black uppercase tracking-widest">Your Referral Code</p>
        <button 
          onClick={handleCopy}
          className="w-full py-6 bg-yellow-500 rounded-2xl border-2 border-dashed border-black flex items-center justify-center gap-4 text-2xl font-black text-black shadow-lg"
        >
          {user.referralCode} <Copy size={24} />
        </button>
      </div>

      {userReferrals.length > 0 && (
          <div className="w-full space-y-4">
              <h4 className="text-center text-sm font-black uppercase flex items-center justify-center gap-3">
                  <UserCheck size={16} className="text-green-400"/> Your Referrals
              </h4>
              <div className="glass rounded-2xl p-4 space-y-2 max-h-48 overflow-y-auto custom-scroll">
                  {userReferrals.map(log => (
                      <div key={log.id} className="bg-white/5 p-3 rounded-lg flex justify-between items-center text-sm font-bold text-white uppercase">
                          <span>{log.newUserName}</span>
                          <span className={`text-[9px] px-2 py-1 rounded-full ${
                              log.status === 'Approved' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                              {log.status}
                          </span>
                      </div>
                  ))}
              </div>
          </div>
      )}

      <div className="w-full space-y-6">
        <h4 className="text-center text-sm font-black uppercase flex items-center justify-center gap-3">
          <span className="text-blue-400">💎 💎 💎</span> HOW DOES REFER WORKS? <span className="text-blue-400">💎 💎 💎</span>
        </h4>
        <div className="flex items-center justify-around">
           <Step icon={<Users />} />
           <Chevron />
           <Step icon={<Gamepad2 />} />
           <Chevron />
           <Step icon={<Trophy />} />
        </div>
      </div>
    </div>
  );
};

const Step = ({ icon }: { icon: React.ReactNode }) => (
  <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 shadow-xl border border-gray-700">
    {/* FIX: Cast icon to React.ReactElement<any> to allow adding props like 'size' via cloneElement. */}
    {React.cloneElement(icon as React.ReactElement<any>, { size: 28 })}
  </div>
);

const Chevron = () => <div className="text-[var(--primary)] font-black text-xl">›</div>;

export default ReferAndEarn;