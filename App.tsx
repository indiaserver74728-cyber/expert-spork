
// Fix: Corrected the import for React, useState, and useEffect.
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Home, Wallet, Trophy, Users, User as UserIcon, Bell, Power, ShieldCheck, AlertTriangle, ShieldAlert, CheckCircle2, XCircle, Lock, ShieldX } from 'lucide-react';
import { User, Match, Transaction, MatchStatus, VoucherCode, AppConfig, VoucherLog, PlayerRegistration, PromoSlide, TournamentCategoryConfig, ReferralLog, AppNotification } from './types';
import { MOCK_MATCHES, INITIAL_USERS, INITIAL_CATEGORIES } from './constants';
import UserProfile from './components/UserProfile';
import MatchList from './components/MatchList';
import WalletView from './components/WalletView';
import LeaderboardView from './components/LeaderboardView';
import ReferAndEarn from './components/ReferAndEarn';
import HomeDashboard from './components/HomeDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import UserAuth from './components/UserAuth';
import AdminAuth from './components/AdminAuth';
import NotificationPanel from './components/NotificationPanel';

const App: React.FC = () => {
  const STORAGE_KEY_PREFIX = 'sjb_battle_vfinal_23';

  const getStored = (key: string, fallback: any) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch { return fallback; }
  };

  const defaultSlides: PromoSlide[] = [
    { id: '1', imageUrl: 'https://picsum.photos/seed/sjb1/800/400', title: 'Season 10 Battle Pass', linkUrl: '#' },
    { id: '2', imageUrl: 'https://picsum.photos/seed/sjb2/800/400', title: 'Weekly Cash Tourney', linkUrl: '#' },
    { id: '3', imageUrl: 'https://picsum.photos/seed/sjb3/800/400', title: 'Join Official WhatsApp', linkUrl: '#' },
  ];

  const [users, setUsers] = useState<User[]>(() => getStored(`${STORAGE_KEY_PREFIX}_users`, INITIAL_USERS));
  const [matches, setMatches] = useState<Match[]>(() => getStored(`${STORAGE_KEY_PREFIX}_matches`, MOCK_MATCHES));
  const [transactions, setTransactions] = useState<Transaction[]>(() => getStored(`${STORAGE_KEY_PREFIX}_tx`, []));
  const [categories, setCategories] = useState<TournamentCategoryConfig[]>(() => getStored(`${STORAGE_KEY_PREFIX}_categories`, INITIAL_CATEGORIES));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => getStored(`${STORAGE_KEY_PREFIX}_notifications`, [
    { id: '1', title: 'Welcome to SJ Battle!', message: 'The new season has started. Join now to win big prizes and show your skills!', timestamp: new Date().toISOString() }
  ]));
  const [vouchers, setVouchers] = useState<VoucherCode[]>(() => getStored(`${STORAGE_KEY_PREFIX}_vouchers`, [
    { code: 'SJFREE100', amount: 100, expiry: '2026-12-31', maxUses: 500, usedCount: 0, createdBy: 'Admin' }
  ]));
  const [voucherLogs, setVoucherLogs] = useState<VoucherLog[]>(() => getStored(`${STORAGE_KEY_PREFIX}_vlogs`, []));
  const [referralLogs, setReferralLogs] = useState<ReferralLog[]>(() => getStored(`${STORAGE_KEY_PREFIX}_referrals`, []));
  const [appConfig, setAppConfig] = useState<AppConfig>(() => getStored(`${STORAGE_KEY_PREFIX}_config`, {
    appName: 'SJ BATTLE',
    appLogoUrl: '',
    isMaintenance: false,
    maintenanceMessage: "Systems are being upgraded for 120 FPS gaming!",
    announcement: "🔥 ELITE TOURNAMENTS LIVE NOW! WIN DIAMONDS EVERY HOUR.",
    promoSlides: defaultSlides,
    sjbYouTubeUrl: "https://www.youtube.com",
    eliteSupportUrl: "https://wa.me/923184775411",
    websiteUrl: "https://www.google.com",
    aboutText: "Welcome to SJ Battle, the ultimate e-sports platform for competitive mobile gaming. Join daily tournaments, win prizes, and prove you're the best!",
    rulesText: "1. No hacking or cheating. \n2. Be respectful to other players. \n3. Follow admin instructions.",
    privacyPolicyText: "Your data is safe with us. We do not share your personal information with third parties.",
    shareAppUrl: "https://yourapp.com",
    shareAppText: "Join me on SJ Battle Elite, the ultimate mobile gaming tournament platform, and win amazing prizes!",
    referralConfig: {
      isEnabled: true,
      newUserReward: 50,
      referrerReward: 100,
    },
    referralImageUrl: "https://picsum.photos/seed/refer/800/600",
    referralText: "Invite your friends on App using your Referral Code to Earn Coins as Referral reward when they join first paid match. Your referred Friends also get some coins as reward.",
    oneAccountPerDevice: false,
    paymentMethods: [
      { id: 'easypaisa', name: 'EasyPaisa', isEnabled: true },
      { id: 'jazzcash', name: 'JazzCash', isEnabled: true },
      { id: 'sadapay', name: 'SadaPay', isEnabled: false },
      { id: 'nayapay', name: 'NayaPay', isEnabled: false },
    ],
    themeColor: '#f97316',
    promoSliderSpeed: 4000,
  }));
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'user' | 'admin'>('user');
  const [activeTab, setActiveTab] = useState('home');
  const [notification, setNotification] = useState<{ id: number; message: string; type: 'success' | 'error' } | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const prevNotificationsCount = useRef(notifications.length);

  const notify = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ id: Date.now(), message, type });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--primary', appConfig.themeColor);
  }, [appConfig.themeColor]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_users`, JSON.stringify(users));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_matches`, JSON.stringify(matches));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_tx`, JSON.stringify(transactions));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_categories`, JSON.stringify(categories));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_notifications`, JSON.stringify(notifications));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_vouchers`, JSON.stringify(vouchers));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_vlogs`, JSON.stringify(voucherLogs));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_referrals`, JSON.stringify(referralLogs));
    localStorage.setItem(`${STORAGE_KEY_PREFIX}_config`, JSON.stringify(appConfig));

    if (currentUser) {
      const updatedProfile = users.find(u => u.id === currentUser.id);
      if (updatedProfile) setCurrentUser(updatedProfile);
    }
  }, [users, matches, transactions, categories, notifications, vouchers, voucherLogs, referralLogs, appConfig, currentUser]);
  
  useEffect(() => {
    if (notifications.length > prevNotificationsCount.current && currentUser && !isAdminView) {
      notify('New notification arrived!');
    }
    prevNotificationsCount.current = notifications.length;
  }, [notifications, currentUser, isAdminView, notify]);

  const handleLogin = (email: string, pass: string, isAdmin: boolean) => {
    if (pass.length < 8) {
      return notify('Password must be at least 8 characters.', 'error');
    }
    const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (user) {
      if (pass !== (user.password || '12345678')) return notify('Incorrect Password !', 'error');
      if (isAdmin && !user.isAdmin) return notify('Restricted: Admin access required', 'error');
      setCurrentUser(user);
      setIsAdminView(isAdmin);
      notify(`Welcome back, ${user.name}!`);
    } else {
      notify('Account not found.', 'error');
    }
  };

  const handleSignup = (userData: Partial<User>, referralCode?: string) => {
    if (appConfig.oneAccountPerDevice) {
        const hasSignedUp = localStorage.getItem(`${STORAGE_KEY_PREFIX}_account_created`);
        if (hasSignedUp) {
            return notify('Only one account can be created per device.', 'error');
        }
    }
    if (userData.password && userData.password.length < 8) {
        return notify('Password must be at least 8 characters.', 'error');
    }
    if (users.some(u => u.email.toLowerCase() === userData.email?.toLowerCase())) {
        return notify('Email already exists', 'error');
    }

    let referredBy: string | undefined = undefined;
    let referrer: User | undefined = undefined;

    if (appConfig.referralConfig.isEnabled && referralCode && referralCode.trim() !== '') {
        referrer = users.find(u => u.referralCode.toUpperCase() === referralCode.trim().toUpperCase());
        if (referrer) {
            referredBy = referrer.id;
        } else {
            notify('Invalid referral code, but account created.', 'error');
        }
    }

    const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name || 'Soldier',
        email: userData.email || '',
        phone: userData.phone || '',
        password: userData.password || '12345678',
        depositBalance: 0,
        winningBalance: 0,
        totalWinnings: 0,
        kills: 0,
        matchesPlayed: 0,
        referralCode: Math.random().toString(36).substr(2, 5).toUpperCase(),
        joinedMatchIds: [],
        usedVoucherCodes: [],
        isAdmin: false,
        isBlocked: false,
        banReason: '',
        referredBy: referredBy,
        lastReadNotificationTimestamp: new Date(0).toISOString(),
    };

    let updatedUsers = [...users, newUser];

    if (referrer) {
        const { newUserReward, referrerReward } = appConfig.referralConfig;
        
        const newLog: ReferralLog = {
            id: `log_${newUser.id}`,
            referrerId: referrer.id, referrerName: referrer.name,
            newUserId: newUser.id, newUserName: newUser.name,
            timestamp: new Date().toISOString(),
            newUserReward, referrerReward,
            status: 'Pending',
            referralCodeUsed: referrer.referralCode,
        };
        setReferralLogs(prev => [newLog, ...prev]);
        notify(`Account created! Referral reward is pending approval.`);
    } else {
        notify('Account created successfully!');
    }

    setUsers(updatedUsers);
    
    if (appConfig.oneAccountPerDevice) {
        localStorage.setItem(`${STORAGE_KEY_PREFIX}_account_created`, 'true');
    }

    setCurrentUser(updatedUsers.find(u => u.id === newUser.id)!);
};


  const handleReferralApproval = (logId: string, approve: boolean) => {
      const logIndex = referralLogs.findIndex(l => l.id === logId);
      if (logIndex === -1 || referralLogs[logIndex].status !== 'Pending') {
          return notify('Referral log not found or already processed.', 'error');
      }

      if (!approve) {
          setReferralLogs(prev => prev.map((l, i) => i === logIndex ? { ...l, status: 'Rejected' } : l));
          return notify('Referral rejected successfully.');
      }
      
      const log = referralLogs[logIndex];
      const { newUserReward, referrerReward, newUserId, referrerId } = log;

      const newTransactions: Transaction[] = [];
      const updatedUsers = users.map(u => {
          if (u.id === newUserId && newUserReward > 0) {
              newTransactions.push({
                  id: `ref_new_${newUserId}`, userId: newUserId, userName: u.name,
                  userEmail: u.email, userPhone: u.phone,
                  type: 'Deposit', amount: newUserReward, status: 'Success',
                  date: new Date().toISOString(), details: `Referral Bonus`
              });
              return { ...u, depositBalance: u.depositBalance + newUserReward };
          }
          if (u.id === referrerId && referrerReward > 0) {
              newTransactions.push({
                  id: `ref_old_${referrerId}`, userId: referrerId, userName: u.name,
                  userEmail: u.email, userPhone: u.phone,
                  type: 'Deposit', amount: referrerReward, status: 'Success',
                  date: new Date().toISOString(), details: `Referral Reward for ${log.newUserName}`
              });
              return { ...u, depositBalance: u.depositBalance + referrerReward };
          }
          return u;
      });

      setUsers(updatedUsers);
      setTransactions(prev => [...newTransactions, ...prev]);
      setReferralLogs(prev => prev.map((l, i) => i === logIndex ? { ...l, status: 'Approved' } : l));
      notify('Referral approved! Rewards have been sent.');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdminView(false);
    setAuthMode('user');
    setActiveTab('home');
  };

  const handleRedeemVoucher = (amount: number, code: string) => {
    if (!currentUser) return;
    const cleanCode = code.trim().toUpperCase();
    if (currentUser.usedVoucherCodes?.includes(cleanCode)) return notify('Code already used.', 'error');
    const vIdx = vouchers.findIndex(v => v.code === cleanCode);
    if (vIdx === -1) return notify('Invalid Voucher Code', 'error');
    const v = vouchers[vIdx];
    if (new Date(v.expiry) < new Date()) return notify('Code has expired.', 'error');
    if (v.usedCount >= v.maxUses) return notify('Code fully claimed.', 'error');
    setVouchers(prev => prev.map((item, i) => i === vIdx ? { ...item, usedCount: item.usedCount + 1 } : item));
    setVoucherLogs(prev => [{
      userId: currentUser.id, userName: currentUser.name, userEmail: currentUser.email, userPhone: currentUser.phone,
      code: v.code, amount: v.amount, timestamp: new Date().toISOString()
    }, ...prev]);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { 
      ...u, depositBalance: u.depositBalance + v.amount, usedVoucherCodes: [...(u.usedVoucherCodes || []), cleanCode]
    } : u));
    setTransactions(prev => [{
      id: Math.random().toString(36).substr(2, 9), userId: currentUser.id, userName: currentUser.name,
      userEmail: currentUser.email, userPhone: currentUser.phone, type: 'Deposit', amount: v.amount,
      status: 'Success', date: new Date().toISOString(), details: `Voucher: ${cleanCode}`
    }, ...prev]);
    notify(`✅ Claimed! 💎 ${v.amount} added.`);
  };

  const handleWithdrawal = (amount: number, method: string, accountNum: string, accountName: string) => {
    if (!method || !accountNum || !accountName) {
        return notify('All withdrawal fields are required.', 'error');
    }
    if (!currentUser || amount > currentUser.winningBalance) return notify('Insufficient Balance', 'error');
    if (amount < 100) return notify('Min withdrawal: 100', 'error');
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, winningBalance: u.winningBalance - amount } : u));
    setTransactions(prev => [{
      id: Math.random().toString(36).substr(2, 9), userId: currentUser.id, userName: currentUser.name,
      userEmail: currentUser.email, userPhone: currentUser.phone, type: 'Withdraw', amount, status: 'Pending',
      date: new Date().toISOString(), paymentMethod: method, accountNumber: accountNum, accountName: accountName,
      details: `Withdraw via ${method}`
    }, ...prev]);
    notify('✅ Cashout requested!');
  };

  const handleShareBalance = (amount: number, email: string) => {
    if (!currentUser || amount > currentUser.winningBalance) return notify('Insufficient Winnings', 'error');
    const target = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!target || target.id === currentUser.id) return notify('Recipient not found', 'error');
    setUsers(prev => prev.map(u => {
      if (u.id === currentUser.id) return { ...u, winningBalance: u.winningBalance - amount };
      if (u.id === target.id) return { ...u, depositBalance: u.depositBalance + amount };
      return u;
    }));
    setTransactions(prev => [
      { id: Math.random().toString(36).substr(2, 9), userId: currentUser.id, userName: currentUser.name, userEmail: currentUser.email, userPhone: currentUser.phone, type: 'Share', amount, status: 'Success', date: new Date().toISOString(), details: `Sent to: ${target.name}` },
      { id: Math.random().toString(36).substr(2, 9), userId: target.id, userName: target.name, userEmail: target.email, userPhone: target.phone, type: 'Deposit', amount, status: 'Success', date: new Date().toISOString(), details: `Received from: ${currentUser.name}` },
      ...prev
    ]);
    notify(`✅ Shared with ${target.name}!`);
  };

  const handleJoinMatch = (matchId: string, reg: { whatsapp: string, ignName: string, ignUid: string, slot: number }) => {
    if (!currentUser) return;
    const match = matches.find(m => m.id === matchId);
    if (!match) return notify('Match missing', 'error');
    if (match.filledSlots >= match.totalSlots) return notify('Slots full!', 'error');
    if (currentUser.depositBalance < match.entryFee) return notify('Insufficient Balance', 'error');
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { 
      ...u, depositBalance: u.depositBalance - match.entryFee, matchesPlayed: u.matchesPlayed + 1,
      joinedMatchIds: [...u.joinedMatchIds, matchId]
    } : u));
    setMatches(prev => prev.map(m => m.id === matchId ? { 
      ...m, filledSlots: m.filledSlots + 1, registrations: [...(m.registrations || []), {
        userId: currentUser.id, userName: currentUser.name, email: currentUser.email, phone: currentUser.phone,
        whatsappNumber: reg.whatsapp, ignName: reg.ignName, ignUid: reg.ignUid, slotNumber: reg.slot,
        timestamp: new Date().toISOString()
      }] 
    } : m));
    setTransactions(prev => [{
      id: Math.random().toString(36).substr(2, 9), userId: currentUser.id, userName: currentUser.name, userEmail: currentUser.email, userPhone: currentUser.phone,
      type: 'Withdraw', amount: match.entryFee, status: 'Success', date: new Date().toISOString(), details: `Joined: ${match.title}`
    }, ...prev]);
    notify(`Joined ${match.title}!`);
  };

  const handleUpdateAvatar = (userId: string, avatarUrl: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, avatarUrl } : u));
    notify('Avatar updated!');
  };

  const handleUpdateProfile = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u));
    notify('Profile updated!');
  };

  const handleOpenNotifications = () => {
    if (!currentUser) return;
    setShowNotifications(true);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, lastReadNotificationTimestamp: new Date().toISOString() } : u));
  };

  if (!currentUser) {
    return authMode === 'user' ? (
      <UserAuth onLogin={handleLogin} onSignup={handleSignup} onSwitchToAdmin={() => setAuthMode('admin')} />
    ) : (
      <AdminAuth onLogin={handleLogin} onSwitchToUser={() => setAuthMode('user')} />
    );
  }

  if (currentUser.isBlocked && !isAdminView) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto page-enter">
        <div className="w-24 h-24 bg-red-600/10 text-red-500 rounded-full flex items-center justify-center mb-8 border-4 border-red-500/20 animate-pulse">
           <ShieldX size={48} />
        </div>
        <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">Account Blocked</h1>
        <p className="text-red-500 font-bold text-xs uppercase tracking-widest mb-8">Access Revoked</p>
        <div className="glass p-8 rounded-[2.5rem] w-full border border-red-500/20 bg-red-500/5 mb-8">
           <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Reason for Ban</p>
           <p className="text-white font-bold text-sm leading-relaxed">{currentUser.banReason || "Rule Violation."}</p>
        </div>
        <div className="space-y-4 w-full">
           <a href="https://wa.me/923184775411" className="block w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase shadow-xl">Contact Support</a>
           <button onClick={handleLogout} className="block w-full py-5 glass text-gray-500 rounded-[2rem] font-black uppercase">Logout</button>
        </div>
      </div>
    );
  }

  if (appConfig.isMaintenance && (!currentUser || !currentUser.isAdmin)) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto page-enter">
        <AlertTriangle size={64} className="text-red-500 animate-pulse mb-6" />
        <h1 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">Maintenance</h1>
        <p className="text-gray-400 font-bold mb-8 text-sm">{appConfig.maintenanceMessage}</p>
        <div className="glass p-6 rounded-3xl w-full text-[var(--primary)] font-black text-lg mb-8">+92 318 4775411</div>
      </div>
    );
  }

  const userJoinedMatches = matches.filter(m => currentUser.joinedMatchIds.includes(m.id) && m.status !== MatchStatus.RESULTS);
  const unreadCount = notifications.filter(n => new Date(n.timestamp) > new Date(currentUser.lastReadNotificationTimestamp || 0)).length;

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white max-w-md mx-auto relative overflow-hidden ring-1 ring-white/5 shadow-2xl">
      {notification && (
        <div key={notification.id} className="fixed top-12 left-1/2 -translate-x-1/2 z-[200] w-[85%] max-w-[320px] animate-in slide-in-from-top-6 duration-300">
           <div className={`p-4 rounded-2xl glass border-2 flex items-center gap-3 shadow-2xl ${notification.type === 'success' ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10'}`}>
              {notification.type === 'success' ? <CheckCircle2 className="text-green-500" size={24} /> : <XCircle className="text-red-500" size={24} />}
              <p className="text-xs font-black uppercase tracking-tight text-white">{notification.message}</p>
           </div>
        </div>
      )}
      
      {showNotifications && (
        <NotificationPanel 
            notifications={notifications} 
            onClose={() => setShowNotifications(false)} 
        />
      )}

      {isAdminView ? (
        <AdminDashboard
          currentUser={currentUser}
          matches={matches} setMatches={setMatches} transactions={transactions} setTransactions={setTransactions} 
          users={users} setUsers={setUsers} vouchers={vouchers} setVouchers={setVouchers} voucherLogs={voucherLogs}
          appConfig={appConfig} setAppConfig={setAppConfig} onBack={() => setIsAdminView(false)} 
          notify={notify}
          categories={categories} setCategories={setCategories}
          referralLogs={referralLogs} setReferralLogs={setReferralLogs}
          onReferralAction={handleReferralApproval}
          notifications={notifications} setNotifications={setNotifications}
        />
      ) : (
        <>
          <header className="sticky top-0 z-50 bg-[#121212]/90 backdrop-blur-xl px-4 py-3 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2">
              {appConfig.appLogoUrl ? (
                <img src={appConfig.appLogoUrl} alt="logo" className="w-9 h-9 rounded-lg object-cover shadow-lg" />
              ) : (
                <div className="w-9 h-9 bg-[var(--primary)] rounded-lg flex items-center justify-center shadow-lg"><ShieldCheck size={20} /></div>
              )}
              <h1 className="text-lg font-black tracking-tighter uppercase gradient-text">{appConfig.appName}</h1>
            </div>
            <div className="flex items-center gap-2">
              {currentUser.isAdmin && (
                <button onClick={() => setIsAdminView(true)} className="bg-yellow-500/20 text-yellow-400 p-2 rounded-lg border border-yellow-500/30 btn-active"><ShieldAlert size={18} /></button>
              )}
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-white">💎 {currentUser.depositBalance + currentUser.winningBalance}</span>
              </div>
              <button onClick={handleOpenNotifications} className="relative text-gray-400 p-2 hover:bg-white/10 rounded-lg transition-all btn-active">
                <Bell size={18} />
                {unreadCount > 0 && (
                    <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#121212]">
                        {unreadCount}
                    </div>
                )}
              </button>
              <button onClick={handleLogout} className="text-red-500 p-2 hover:bg-red-500/10 rounded-full transition-all btn-active"><Power size={20} /></button>
            </div>
          </header>

          <main className="flex-1 pb-24 overflow-y-auto custom-scroll">
            <div className="page-enter" key={activeTab}>
              {activeTab === 'home' && (
                <HomeDashboard 
                  announcement={appConfig.announcement} 
                  joinedMatches={userJoinedMatches}
                  promoSlides={appConfig.promoSlides}
                  categories={categories}
                  sliderSpeed={appConfig.promoSliderSpeed}
                  onCategorySelect={(catId) => setActiveTab(`matches-${catId}`)} 
                  onMatchSelect={(match) => setActiveTab(`matches-${match.category}`)}
                />
              )}
              {activeTab === 'wallet' && (
                <WalletView user={currentUser} users={users} transactions={transactions} onDeposit={handleRedeemVoucher} onWithdraw={handleWithdrawal} onConvert={() => {}} onShare={handleShareBalance} notify={notify} appConfig={appConfig} />
              )}
              {activeTab === 'leaderboard' && <LeaderboardView users={users} />}
              {activeTab === 'refer' && <ReferAndEarn user={currentUser} referralLogs={referralLogs} appConfig={appConfig} />}
              {activeTab === 'profile' && (
                <UserProfile 
                  user={currentUser} 
                  appConfig={appConfig}
                  onAdminToggle={() => setIsAdminView(true)} 
                  onLogout={handleLogout} 
                  onUpdateAvatar={handleUpdateAvatar}
                  onUpdateProfile={handleUpdateProfile}
                  onTabChange={setActiveTab}
                  notify={notify}
                  onShowNotifications={handleOpenNotifications}
                />
              )}
              {activeTab.startsWith('matches-') && (
                <MatchList 
                  category={activeTab.replace('matches-', '')} 
                  matches={matches} 
                  user={currentUser} 
                  onJoin={handleJoinMatch} 
                  onBack={() => setActiveTab('home')}
                  notify={notify}
                />
              )}
            </div>
          </main>

          <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-[360px] glass rounded-[2.5rem] flex justify-around items-center py-4 px-1 z-50 card-shadow">
            <NavItem active={activeTab === 'home' || activeTab.startsWith('matches-')} icon={<Home size={22} />} label="Home" onClick={() => setActiveTab('home')} />
            <NavItem active={activeTab === 'wallet'} icon={<Wallet size={22} />} label="Wallet" onClick={() => setActiveTab('wallet')} />
            <NavItem active={activeTab === 'leaderboard'} icon={<Trophy size={22} />} label="Stats" onClick={() => setActiveTab('leaderboard')} />
            <NavItem active={activeTab === 'refer'} icon={<Users size={22} />} label="Refer" onClick={() => setActiveTab('refer')} />
            <NavItem active={activeTab === 'profile'} icon={<UserIcon size={22} />} label="Profile" onClick={() => setActiveTab('profile')} />
          </nav>
        </>
      )}
    </div>
  );
};

const NavItem = ({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all duration-300 btn-active ${active ? 'text-[var(--primary)] scale-110' : 'text-gray-500'}`}>
    {icon}
    <span className="text-[8px] font-black uppercase tracking-tighter">{label}</span>
  </button>
);

export default App;
