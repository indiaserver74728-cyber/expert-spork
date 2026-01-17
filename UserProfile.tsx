
import React, { useRef, useState } from 'react';
import { User, AppConfig } from '../types';
import { ChevronRight, Youtube, Headphones, Info, Shield, FileText, Share2, Globe, Power, User as UserIcon, Settings, Wallet, Camera, X, Check, Lock, Smartphone, UserCircle, MessageSquare, Bell } from 'lucide-react';

interface UserProfileProps {
  user: User;
  appConfig: AppConfig;
  onAdminToggle: () => void;
  onLogout: () => void;
  onUpdateAvatar: (userId: string, avatarUrl: string) => void;
  onUpdateProfile: (userId: string, updates: Partial<User>) => void;
  onTabChange: (tab: string) => void;
  notify: (message: string, type?: 'success' | 'error') => void;
  onShowNotifications: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, appConfig, onAdminToggle, onLogout, onUpdateAvatar, onUpdateProfile, onTabChange, notify, onShowNotifications }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [editData, setEditData] = useState({
    name: user.name,
    password: user.password || ''
  });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        notify('Image too large. Please select a file smaller than 1MB.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateAvatar(user.id, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    if (editData.password && editData.password.length < 8) return notify('Password must be at least 8 characters.', 'error');
    onUpdateProfile(user.id, {
      password: editData.password
    });
    setShowEditModal(false);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Join SJ Battle Elite!',
      text: appConfig.shareAppText || 'Join me on SJ Battle Elite, the ultimate mobile gaming tournament platform, and win amazing prizes!',
      url: appConfig.shareAppUrl || window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        notify('Share link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      notify('Could not share at this time.', 'error');
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      <div className="p-8 flex flex-col items-center gap-4 border-b border-white/5 bg-gradient-to-b from-[#121212] to-black">
        <div className="relative group">
          <button 
            onClick={handleAvatarClick}
            className="w-28 h-28 rounded-full bg-gradient-to-br from-[var(--primary)] to-red-600 p-1 relative overflow-hidden transition-transform active:scale-95 shadow-2xl"
          >
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden border-2 border-black">
               {user.avatarUrl ? (
                 <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
               ) : (
                 <UserIcon size={56} className="text-[var(--primary)]" />
               )}
            </div>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <Camera size={24} className="text-white" />
            </div>
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={onFileChange} 
          />

          {user.isAdmin && (
            <button 
              onClick={onAdminToggle}
              className="absolute -bottom-1 -right-1 bg-yellow-500 text-black p-2.5 rounded-2xl shadow-xl hover:scale-110 active:scale-90 transition-all border-2 border-black z-10"
            >
              <Settings size={18} />
            </button>
          )}
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black uppercase tracking-tighter text-white">{user.name}</h2>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{user.phone}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 p-4">
        <StatBox label="Total Winnings" value={user.totalWinnings || 0} icon="🏆" />
        <StatBox label="Kills" value={user.kills} icon="🎯" />
        <StatBox label="Matches" value={user.matchesPlayed} icon="🎮" />
      </div>

      <div className="p-4 space-y-1">
        <MenuItem 
          icon={<UserCircle size={18} className="text-blue-500" />} 
          label="Account Settings" 
          onClick={() => setShowEditModal(true)}
        />
        <MenuItem icon={<Wallet size={18} className="text-green-500" />} label="My Wallet" onClick={() => onTabChange('wallet')} />
        <MenuItem icon={<Globe size={18} className="text-indigo-500" />} label="Visit our Website" href={appConfig.websiteUrl} />
        <MenuItem icon={<Bell size={18} className="text-[var(--primary)]" />} label="Notifications" onClick={onShowNotifications} />
        <MenuItem icon={<Youtube size={18} className="text-red-500" />} label="SJB YouTube" href={appConfig.sjbYouTubeUrl} />
        <MenuItem icon={<Headphones size={18} className="text-blue-400" />} label="Elite Support" href={appConfig.eliteSupportUrl} />
        <MenuItem icon={<Info size={18} className="text-yellow-500" />} label="About Battle" onClick={() => setShowAboutModal(true)} />
        <MenuItem icon={<Shield size={18} className="text-purple-500" />} label="Privacy Policy" onClick={() => setShowPrivacyModal(true)} />
        <MenuItem icon={<FileText size={18} className="text-gray-400" />} label="Rules & Terms" onClick={() => setShowRulesModal(true)} />
        <MenuItem icon={<Share2 size={18} className="text-pink-500" />} label="Share Elite App" onClick={handleShare} />
        
        <button onClick={onLogout} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-red-500/5 group transition-all mt-4 border border-transparent hover:border-red-500/20">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-colors">
                <Power size={20} className="text-red-500 group-hover:text-white" />
              </div>
              <span className="font-black text-xs uppercase tracking-widest text-red-500">Sign Out</span>
           </div>
           <ChevronRight size={18} className="text-gray-700" />
        </button>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3rem] p-8 space-y-8 animate-in zoom-in-95 shadow-2xl border border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">Edit Account</h3>
                <button onClick={() => setShowEditModal(false)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase text-gray-500 ml-4 flex items-center gap-2"><UserCircle size={10}/> Public Username</label>
                   <input 
                      type="text" 
                      value={editData.name} 
                      disabled
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-[var(--primary)] opacity-50"
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase text-gray-500 ml-4 flex items-center gap-2"><Lock size={10}/> Secret Key (min 8 chars)</label>
                   <input 
                      type="password" 
                      value={editData.password} 
                      onChange={e => setEditData({...editData, password: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-[var(--primary)]"
                   />
                </div>
                <div className="p-4 bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-2xl">
                   <p className="text-[8px] font-black text-[var(--primary)] uppercase tracking-widest">Permanent Data</p>
                   <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase">Email and Phone (Reg No) cannot be changed for security reasons.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                 <button onClick={() => setShowEditModal(false)} className="py-4 glass text-white font-black uppercase text-[10px] rounded-2xl">Cancel</button>
                 <button onClick={handleSaveProfile} className="py-4 bg-[var(--primary)] text-white font-black uppercase text-[10px] rounded-2xl shadow-xl flex items-center justify-center gap-2">
                   <Check size={14}/> Save Changes
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* About Us Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-in zoom-in-95 shadow-2xl border border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">About Us</h3>
                <button onClick={() => setShowAboutModal(false)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed max-h-[50vh] overflow-y-auto custom-scroll pr-2">{appConfig.aboutText}</p>
              <button onClick={() => setShowAboutModal(false)} className="w-full mt-4 py-4 bg-[var(--primary)] text-white font-black uppercase text-[10px] rounded-2xl">Close</button>
           </div>
        </div>
      )}

      {showRulesModal && (
        <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-in zoom-in-95 shadow-2xl border border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">Rules & Terms</h3>
                <button onClick={() => setShowRulesModal(false)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed max-h-[50vh] overflow-y-auto custom-scroll pr-2 whitespace-pre-wrap">{appConfig.rulesText}</p>
              <button onClick={() => setShowRulesModal(false)} className="w-full mt-4 py-4 bg-[var(--primary)] text-white font-black uppercase text-[10px] rounded-2xl">Close</button>
           </div>
        </div>
      )}

      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3rem] p-8 space-y-6 animate-in zoom-in-95 shadow-2xl border border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">Privacy Policy</h3>
                <button onClick={() => setShowPrivacyModal(false)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed max-h-[50vh] overflow-y-auto custom-scroll pr-2 whitespace-pre-wrap">{appConfig.privacyPolicyText}</p>
              <button onClick={() => setShowPrivacyModal(false)} className="w-full mt-4 py-4 bg-[var(--primary)] text-white font-black uppercase text-[10px] rounded-2xl">Close</button>
           </div>
        </div>
      )}
    </div>
  );
};

const StatBox = ({ label, value, icon }: { label: string, value: number, icon: string }) => (
  <div className="glass rounded-[2rem] p-5 flex flex-col items-center text-center border border-white/5 shadow-xl transition-all hover:border-[var(--primary)]/20">
    <p className="text-2xl font-black mb-1 text-white tracking-tighter">{value}</p>
    <p className="text-[8px] font-black text-gray-600 uppercase flex items-center gap-1 tracking-widest">
       <span className="text-xs">{icon}</span> {label}
    </p>
  </div>
);

const MenuItem = ({ icon, label, onClick, href }: { icon: React.ReactNode, label: string, onClick?: () => void, href?: string }) => {
  const commonClasses = "w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 group transition-all border border-transparent hover:border-white/5";
  
  const content = (
    <>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-all group-hover:scale-110">
          {icon}
        </div>
        <span className="font-black text-xs tracking-widest uppercase text-gray-300 group-hover:text-white transition-colors">{label}</span>
      </div>
      <ChevronRight size={16} className="text-gray-700 transition-transform group-hover:translate-x-1" />
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={commonClasses}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={commonClasses}>
      {content}
    </button>
  );
};

export default UserProfile;