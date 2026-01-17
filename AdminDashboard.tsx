import React, { useState, useEffect, useRef } from 'react';
import { Match, Transaction, MatchType, MatchStatus, User, VoucherCode, VoucherLog, AppConfig, PromoSlide, MatchResult, PlayerRegistration, AdminPermissions, TournamentCategoryConfig, ReferralLog, PaymentMethod, AppNotification } from '../types';
import { 
  Plus, Trash2, ChevronLeft, ChevronRight, ListFilter, Users, Wallet, TrendingUp, Edit3, 
  DollarSign, Ticket, Settings, Power, Bell, Clock, XCircle, ClipboardList, 
  ArrowDownCircle, ArrowUpCircle, Info, MessageSquare, Fingerprint, 
  UserCircle2, Calendar, ShieldCheck, ShieldAlert, Activity, Lock, Eye, 
  EyeOff, Trophy, UserCheck, Key, Search, Image as ImageIcon, Link as LinkIcon, 
  History, CheckCircle2, Mail, Phone, Download, Upload, FileJson, CalendarDays,
  ToggleLeft, ToggleRight, UserCircle, Smartphone, ShieldX, UserMinus, UserPlus, Medal,
  Save, Layout, Hash, AlertTriangle, UserCog, ArrowRight, Zap, ListCheck, UserSearch, X,
  TimerOff, Timer, Target, Gamepad2, CreditCard, History as HistoryIcon, UserRoundCog, Youtube, Headphones,
  FileText, Share2, Gift, Shield, Palette, Globe
} from 'lucide-react';

const PickerColumn = ({ items, value, onChange }: { items: (string | number)[], value: string | number, onChange: (v: any) => void }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activeElement = scrollRef.current?.querySelector(`[data-value="${value}"]`);
    if (activeElement) {
      activeElement.scrollIntoView({ block: 'center', inline: 'center' });
    }
  }, [value, items]);

  return (
    <div ref={scrollRef} className="h-48 overflow-y-auto snap-y snap-mandatory no-scrollbar flex flex-col items-center">
      <div className="h-[78px] shrink-0"></div>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          data-value={item}
          onClick={() => onChange(item)}
          className={`snap-center text-xl font-semibold h-12 w-24 flex items-center justify-center transition-opacity duration-200 ${value === item ? 'opacity-100' : 'opacity-30'}`}
        >
          {item}
        </button>
      ))}
      <div className="h-[78px] shrink-0"></div>
    </div>
  );
};

const TabBtn = ({ active, onClick, icon, label, disabled }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, disabled?: boolean }) => (
  <button onClick={onClick} disabled={disabled} className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all min-w-[75px] ${disabled ? 'opacity-30 cursor-not-allowed' : 'hover:text-white'} ${active ? 'bg-[var(--primary)] text-white shadow-xl shadow-[var(--primary)]/30 scale-105 z-10' : 'glass text-gray-500'}`}>
    {icon}
    <span className="text-[7px] font-black uppercase tracking-widest text-center leading-tight">{label}</span>
  </button>
);

const StatCard = ({ label, value, color }: { label: string, value: string | number, color: string }) => (
  <div className="glass p-6 rounded-[2.5rem] flex flex-col items-center text-center shadow-lg border border-white/5 transition-transform hover:scale-105">
    <p className={`text-3xl font-black tracking-tighter ${color}`}>{value}</p>
    <p className="text-[8px] font-black text-gray-600 uppercase mt-2 tracking-widest">{label}</p>
  </div>
);

const AInput = ({ label, value, onChange, type = 'text', placeholder, icon, color }: { label: string, value: any, onChange: (v: any) => void, type?: string, placeholder?: string, icon?: React.ReactNode, color?: string }) => (
  <div className="space-y-1">
    <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2">{icon} {label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      placeholder={placeholder} 
      className={`w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-[var(--primary)] transition-all placeholder:text-gray-800 shadow-inner ${color || 'text-white'}`} 
    />
  </div>
);

interface AdminDashboardProps {
  currentUser: User;
  matches: Match[];
  setMatches: React.Dispatch<React.SetStateAction<Match[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  vouchers: VoucherCode[];
  setVouchers: React.Dispatch<React.SetStateAction<VoucherCode[]>>;
  voucherLogs: VoucherLog[];
  referralLogs: ReferralLog[];
  setReferralLogs: React.Dispatch<React.SetStateAction<ReferralLog[]>>;
  appConfig: AppConfig;
  setAppConfig: React.Dispatch<React.SetStateAction<AppConfig>>;
  categories: TournamentCategoryConfig[];
  setCategories: React.Dispatch<React.SetStateAction<TournamentCategoryConfig[]>>;
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  onBack: () => void;
  notify: (message: string, type?: 'success' | 'error') => void;
  onReferralAction: (logId: string, approve: boolean) => void;
}

const defaultPermissions: AdminPermissions = {
  canManageMatches: true,
  canManageTransactions: true,
  canManageUsers: true,
  canManageVouchers: true,
  canManageSettings: false,
  canManageStaff: false,
  canManageHistory: false,
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  currentUser, matches, setMatches, transactions, setTransactions, users, setUsers, vouchers, setVouchers, voucherLogs, referralLogs, setReferralLogs, appConfig, setAppConfig, categories, setCategories, notifications, setNotifications, onBack, notify, onReferralAction
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'broadcast' | 'matches' | 'results' | 'transactions' | 'vouchers' | 'users' | 'payments' | 'referrals' | 'theme' | 'app-control' | 'history-editor'>('overview');
  const [txType, setTxType] = useState<'Withdraw' | 'Deposit' | 'Share' | 'Joining' | 'Winnings'>('Deposit');
  const [txHistoryView, setTxHistoryView] = useState(false);
  const [voucherSubTab, setVoucherSubTab] = useState<'active' | 'logs'>('active');
  const [referralView, setReferralView] = useState<'pending' | 'history'>('pending');
  
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [resultMatchId, setResultMatchId] = useState<string | null>(null);
  const [rosterMatchId, setRosterMatchId] = useState<string | null>(null);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [pickerValue, setPickerValue] = useState({ month: 'Jan', day: 1, year: 2025, hour: 12, minute: '00', period: 'PM' });
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Partial<User> & { permissions: AdminPermissions } | null>(null);
  const [editingResult, setEditingResult] = useState<MatchResult | null>(null);
  const [editingCategory, setEditingCategory] = useState<TournamentCategoryConfig | null>(null);
  const [editingCategoryData, setEditingCategoryData] = useState({ name: '', imageUrl: '' });
  const [newPaymentMethodName, setNewPaymentMethodName] = useState('');
  const [editingNotification, setEditingNotification] = useState<AppNotification | null>(null);
  const [notificationData, setNotificationData] = useState({ title: '', message: '' });


  // State for History Editor
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [selectedUserForHistory, setSelectedUserForHistory] = useState<User | null>(null);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [editingTxData, setEditingTxData] = useState<Partial<Transaction>>({});

  const hasPermission = (permission: keyof AdminPermissions) => {
    // Super admin (no permissions object) has all permissions
    if (!currentUser.permissions) return true;
    return !!currentUser.permissions[permission];
  };

  const handleEditStaff = (user: User) => {
    setEditingStaff({
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      permissions: user.permissions || defaultPermissions
    });
    setShowStaffModal(true);
  };
  
  const handleSaveStaff = () => {
    if (!editingStaff || !editingStaff.email) return notify('Email is required', 'error');
  
    if (editingStaff.id) { // Editing existing staff
      setUsers(users.map(u => u.id === editingStaff.id ? { ...u, permissions: editingStaff.permissions } : u));
      notify('Staff permissions updated!');
    } else { // Creating new staff
      if (users.some(u => u.email === editingStaff.email)) return notify('Email already in use', 'error');
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: editingStaff.name || 'New Staff',
        email: editingStaff.email,
        phone: 'N/A', // Staff might not need a phone
        password: editingStaff.password || '12345678',
        isAdmin: true,
        permissions: editingStaff.permissions,
        depositBalance: 0, winningBalance: 0, totalWinnings: 0, kills: 0, matchesPlayed: 0,
        referralCode: 'STAFF', joinedMatchIds: [], usedVoucherCodes: [], isBlocked: false
      };
      setUsers(prev => [...prev, newUser]);
      notify('New staff account created!');
    }
    setShowStaffModal(false);
    setEditingStaff(null);
  };

  const handleRevokeAdmin = (userId: string) => {
    if (userId === currentUser.id) return notify('Cannot revoke your own access', 'error');
    if (window.confirm('Are you sure you want to revoke admin access for this user?')) {
      setUsers(users.map(u => u.id === userId ? { ...u, isAdmin: false, permissions: undefined } : u));
      notify('Admin access revoked.');
    }
  };

  const [editFormData, setEditFormData] = useState({ 
    name: '', email: '', phone: '', password: '', avatarUrl: '',
    dep: 0, win: 0, totalWin: 0, kills: 0, matches: 0, isBlocked: false, banReason: ''
  });

  const [newVoucher, setNewVoucher] = useState({ code: '', amount: 100, expiry: '2026-12-31', max: 50 });
  const [newMatch, setNewMatch] = useState<Partial<Match>>({ 
    title: '', category: categories[0]?.id || '', type: MatchType.SOLO, entryFee: 50, prize: 500, perKill: 10, totalSlots: 48, mapName: 'Bermuda', startTime: '', roomId: '', roomPassword: '', status: MatchStatus.UPCOMING, isManualTimeout: false, imageUrl: '', rules: ''
  });
  const [newResult, setNewResult] = useState<Partial<MatchResult>>({ userId: '', rank: 1, kills: 0, prize: 0 });
  const [newSlide, setNewSlide] = useState({ title: '', imageUrl: '', linkUrl: '#' });
  const [newCategory, setNewCategory] = useState({ name: '', imageUrl: '' });


  const resultMatch = matches.find(m => m.id === resultMatchId);
  const rosterMatch = matches.find(m => m.id === rosterMatchId);
  
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    u.phone.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );
  
  const filteredUsersForHistory = users.filter(u => 
    historySearchQuery && (
        u.name.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
        u.phone.toLowerCase().includes(historySearchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(historySearchQuery.toLowerCase())
    )
  );

  const filteredTxs = transactions.filter(t => {
      if (!txHistoryView && t.status !== 'Pending') return false;
      if (txHistoryView && t.status === 'Pending') return false;
      
      const detailsLower = t.details?.toLowerCase() || '';
      
      if (txType === 'Winnings') return detailsLower.includes('prize:') || detailsLower.includes('result correction') || detailsLower.includes('result reversal') || detailsLower.includes('reverse diamond');
      if (txType === 'Joining') return detailsLower.includes('joined:');
      if (txType === 'Withdraw') return t.type === 'Withdraw' && !detailsLower.includes('joined:') && !detailsLower.includes('result correction') && !detailsLower.includes('result reversal');
      if (txType === 'Share') return t.type === 'Share' || detailsLower.includes('received from') || detailsLower.includes('sent to');
      if (txType === 'Deposit') return t.type === 'Deposit' && !detailsLower.includes('received from') && !detailsLower.includes('prize:') && !detailsLower.includes('reverse diamond');
      
      return true;
  });

  const handleUpdateAppConfig = (key: keyof AppConfig | 'referralConfig' | 'paymentMethods', value: any) => {
    if (key === 'referralConfig' || key === 'paymentMethods') {
        setAppConfig(prev => ({ ...prev, [key]: value }));
    } else {
        setAppConfig(prev => ({ ...prev, [key]: value }));
    }
  };


  const handleSaveMatch = () => {
    if (!newMatch.title || !newMatch.startTime) return notify('Title and Date required', 'error');
    if (editingMatchId) {
      setMatches(prev => prev.map(m => m.id === editingMatchId ? { ...m, ...newMatch as Match } : m));
      notify('Tournament Updated!');
      setEditingMatchId(null);
    } else {
      const m: Match = {
        id: Math.random().toString(36).substr(2, 9),
        title: newMatch.title!,
        category: newMatch.category || categories[0]?.id,
        type: newMatch.type || MatchType.SOLO,
        status: newMatch.status || MatchStatus.UPCOMING,
        prize: newMatch.prize || 0,
        perKill: newMatch.perKill || 0,
        entryFee: newMatch.entryFee || 0,
        startTime: newMatch.startTime!,
        totalSlots: newMatch.totalSlots || 48,
        filledSlots: 0,
        imageUrl: newMatch.imageUrl || 'https://picsum.photos/seed/' + Math.random() + '/800/400',
        mapName: newMatch.mapName || 'Bermuda',
        roomId: newMatch.roomId || '',
        roomPassword: newMatch.roomPassword || '',
        isManualTimeout: newMatch.isManualTimeout || false,
        rules: newMatch.rules || '',
        registrations: []
      };
      setMatches(prev => [m, ...prev]);
      notify(`A new ${m.type} match in ${m.category} is live! Join now!`);
    }
    setNewMatch({ title: '', category: categories[0]?.id || '', type: MatchType.SOLO, entryFee: 50, prize: 500, perKill: 10, totalSlots: 48, mapName: 'Bermuda', startTime: '', isManualTimeout: false, imageUrl: '', roomId: '', roomPassword: '', status: MatchStatus.UPCOMING, rules: '' });
  };

  const handleTransactionAction = (txId: string, action: 'Success' | 'Rejected') => {
    const tx = transactions.find(t => t.id === txId);
    if (!tx) return;
  
    // Update the original transaction's status first.
    setTransactions(prev => prev.map(t => t.id === txId ? { ...t, status: action } : t));
  
    if (action === 'Rejected' && tx.type === 'Withdraw') {
      // Return funds to the user's winning balance.
      setUsers(prev => prev.map(u => u.id === tx.userId ? { ...u, winningBalance: u.winningBalance + tx.amount } : u));
      
      // Create a new transaction to log the reversal clearly in history.
      const reversalTx: Transaction = {
        id: `rev_${tx.id}_${Math.random().toString(36).substr(2, 5)}`,
        userId: tx.userId,
        userName: tx.userName,
        userEmail: tx.userEmail,
        userPhone: tx.userPhone,
        type: 'Deposit', // Funds are being returned, so it's a deposit.
        amount: tx.amount,
        status: 'Success', // The reversal itself is a successful action.
        date: new Date().toISOString(),
        details: 'Reverse Diamond (Withdrawal Rejected)',
      };
      // Add the new reversal transaction to the list.
      setTransactions(prev => [...prev, reversalTx]);
      notify(`Withdrawal Rejected & 💎${tx.amount} reversed.`);
    } else {
      notify(`Transaction ${action === 'Success' ? 'Approved' : 'Rejected'}!`);
    }
  };
  
  const handleDeleteTransaction = (txId: string) => {
      if (window.confirm('Are you sure you want to permanently delete this transaction record? This cannot be undone.')) {
          setTransactions(prev => prev.filter(t => t.id !== txId));
          notify('Transaction deleted!', 'success');
      }
  };

  const handleSaveTx = () => {
      if (!editingTx) return;
      setTransactions(prev => prev.map(t => t.id === editingTx.id ? { ...t, ...editingTxData } as Transaction : t));
      setEditingTx(null);
      notify('Transaction updated!');
  };
  
  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.imageUrl) {
      return notify('Category name and image URL are required.', 'error');
    }
    const categoryId = newCategory.name.toUpperCase().replace(/\s+/g, '_').replace(/-/g, '_');
    if (categories.some(c => c.id === categoryId)) {
      return notify('Category with this name already exists (ID conflict).', 'error');
    }
    setCategories(prev => [...prev, { ...newCategory, id: categoryId }]);
    setNewCategory({ name: '', imageUrl: '' });
    notify('Category added successfully!', 'success');
  };

  const handleSaveCategory = () => {
    if (!editingCategory) return;
    if (!editingCategoryData.name || !editingCategoryData.imageUrl) {
      return notify('Name and Image URL are required', 'error');
    }
    setCategories(prev => prev.map(c => 
      c.id === editingCategory.id 
      ? { ...c, name: editingCategoryData.name, imageUrl: editingCategoryData.imageUrl } 
      : c
    ));
    setEditingCategory(null);
    notify('Category updated!');
  };
  
  const handleDeleteCategory = (categoryId: string) => {
    if (window.confirm('Are you sure you want to delete this category? This might affect existing matches.')) {
        setCategories(prev => prev.filter(c => c.id !== categoryId));
        notify('Category deleted.', 'success');
    }
  };

  const handleAddOrUpdateMatchResult = () => {
    if (!resultMatchId || !newResult.userId) return notify('Select participant', 'error');
    const userObj = users.find(u => u.id === newResult.userId);
    if (!userObj) return notify('User not found', 'error');

    if (editingResult) {
        // --- EDIT LOGIC ---
        const oldResult = resultMatch?.results?.find(r => r.userId === editingResult.userId);
        if (!oldResult) return notify('Original result not found for editing', 'error');

        const prizeDiff = (newResult.prize || 0) - oldResult.prize;
        const killsDiff = (newResult.kills || 0) - oldResult.kills;

        // Update match with the edited result
        setMatches(prev => prev.map(m => m.id === resultMatchId ? {
            ...m,
            results: m.results?.map(r => r.userId === editingResult.userId ? { ...newResult as MatchResult, userName: r.userName } : r)
        } : m));

        // Update user stats with the difference
        setUsers(prev => prev.map(u => u.id === userObj.id ? {
            ...u,
            winningBalance: Math.max(0, u.winningBalance + prizeDiff),
            totalWinnings: Math.max(0, (u.totalWinnings || 0) + prizeDiff),
            kills: Math.max(0, (u.kills || 0) + killsDiff)
        } : u));
        
        // Add a transaction for the prize adjustment if it changed
        if (prizeDiff !== 0) {
// FIX: Explicitly define the type for the 'type' variable to prevent it from being inferred as a generic 'string'.
            const type: 'Deposit' | 'Withdraw' = prizeDiff > 0 ? 'Deposit' : 'Withdraw';
            setTransactions(prev => [{
                id: `adj_${Math.random().toString(36).substr(2, 5)}`,
                userId: userObj.id, userName: userObj.name, userEmail: userObj.email, userPhone: userObj.phone,
                type,
                amount: Math.abs(prizeDiff),
                status: 'Success',
                date: new Date().toISOString(),
                details: `Result Correction: ${resultMatch?.title}`
            }, ...prev]);
        }
        
        notify('Result updated successfully!');

    } else {
        // --- ADD LOGIC ---
        if (resultMatch?.results?.some(r => r.userId === userObj.id)) {
            return notify('Result already declared for this soldier', 'error');
        }

        const res: MatchResult = { ...newResult as MatchResult, userName: userObj.name };
        setMatches(prev => prev.map(m => m.id === resultMatchId ? { ...m, results: [...(m.results || []), res], status: MatchStatus.RESULTS } : m));
        
        setUsers(prev => prev.map(u => u.id === userObj.id ? {
            ...u,
            winningBalance: u.winningBalance + res.prize,
            totalWinnings: (u.totalWinnings || 0) + res.prize,
            kills: (u.kills || 0) + res.kills
        } : u));

        setTransactions(prev => [{
            id: `res_${Math.random().toString(36).substr(2, 5)}`,
            userId: userObj.id, userName: userObj.name, userEmail: userObj.email, userPhone: userObj.phone,
            type: 'Deposit', amount: res.prize, status: 'Success',
            date: new Date().toISOString(), details: `Prize: ${resultMatch?.title} (Rank ${res.rank})`
        }, ...prev]);

        notify(`💎${res.prize} Winning of ${resultMatch?.title} has been added`);
    }

    // Reset form state
    setEditingResult(null);
    setNewResult({ userId: '', rank: 1, kills: 0, prize: 0 });
};

  const handleDeleteMatchResult = (userId: string) => {
    if (!resultMatchId) return;
    const currentMatch = matches.find(m => m.id === resultMatchId);
    if (!currentMatch) return notify('Match not found', 'error');

    const resToDelete = currentMatch.results?.find(r => r.userId === userId);
    if (!resToDelete) return notify('Result not found', 'error');

    const userToUpdate = users.find(u => u.id === userId);
    if (!userToUpdate) return notify('User for this result not found!', 'error');

    if (!confirm(`Revoke 💎 ${resToDelete.prize} and delete result for ${resToDelete.userName}? This cannot be undone.`)) return;

    // Update matches: remove the result
    setMatches(prev => prev.map(m => {
        if (m.id === resultMatchId) {
            const updatedResults = (m.results || []).filter(r => r.userId !== userId);
            return {
                ...m,
                results: updatedResults,
                // If this was the last result, move the match back to be declared
                status: updatedResults.length === 0 ? MatchStatus.ONGOING : m.status
            };
        }
        return m;
    }));

    // Update user: revert winnings and kills
    setUsers(prev => prev.map(u => u.id === userId ? { 
        ...u, 
        winningBalance: Math.max(0, u.winningBalance - resToDelete.prize),
        totalWinnings: Math.max(0, (u.totalWinnings || 0) - resToDelete.prize),
        kills: Math.max(0, (u.kills || 0) - resToDelete.kills)
    } : u));

    // Add a reversal transaction
    setTransactions(prev => [{
        id: `rev_${Math.random().toString(36).substr(2, 5)}`,
        userId: userId,
        userName: resToDelete.userName,
        userEmail: userToUpdate.email,
        userPhone: userToUpdate.phone,
        type: 'Withdraw',
        amount: resToDelete.prize,
        status: 'Success',
        date: new Date().toISOString(),
        details: `Result Reversal: ${currentMatch.title}`
    }, ...prev]);

    notify('Result Revoked & Balance Corrected!');
  };

  const handleFullResultDelete = (matchId: string) => {
      const match = matches.find(m => m.id === matchId);
      if (!match || !match.results || match.results.length === 0) {
          return notify('No results to delete for this match.', 'error');
      }

      if (!window.confirm(`Are you sure you want to delete ALL results for "${match.title}"? This will reverse prizes and stats for ${match.results.length} players.`)) {
          return;
      }

      const resultsToDelete = match.results;
      const userIdsToUpdate = resultsToDelete.map(r => r.userId);
      const reversals: { [userId: string]: { prize: number, kills: number } } = {};
      resultsToDelete.forEach(r => {
          reversals[r.userId] = { prize: r.prize, kills: r.kills };
      });

      // Update users state
      setUsers(prevUsers => prevUsers.map(u => {
          if (userIdsToUpdate.includes(u.id)) {
              const reversal = reversals[u.id];
              return {
                  ...u,
                  winningBalance: Math.max(0, u.winningBalance - reversal.prize),
                  totalWinnings: Math.max(0, (u.totalWinnings || 0) - reversal.prize),
                  kills: Math.max(0, (u.kills || 0) - reversal.kills)
              };
          }
          return u;
      }));

      // Create reversal transactions
      const newTransactions: Transaction[] = resultsToDelete.map(res => {
          const user = users.find(u => u.id === res.userId);
          return {
              id: `rev_full_${Math.random().toString(36).substr(2, 5)}`,
              userId: res.userId,
              userName: res.userName,
              userEmail: user?.email,
              userPhone: user?.phone,
              type: 'Withdraw',
              amount: res.prize,
              status: 'Success',
              date: new Date().toISOString(),
              details: `Result Reversal (Full): ${match.title}`
          };
      }).filter(tx => tx.amount > 0);

      setTransactions(prev => [...newTransactions, ...prev]);

      // Clear results from the match and reset status
      setMatches(prev => prev.map(m => m.id === matchId ? { ...m, results: [], status: MatchStatus.ONGOING } : m));
      
      notify('All results for the match have been deleted and reversed.', 'success');
  };

  const handleConfirmDate = () => {
    const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(pickerValue.month);
    let hour = pickerValue.hour;
    if (pickerValue.period === 'PM' && hour < 12) hour += 12;
    if (pickerValue.period === 'AM' && hour === 12) hour = 0;
    
    const date = new Date(pickerValue.year, monthIndex, pickerValue.day, hour, parseInt(pickerValue.minute));
    setNewMatch({...newMatch, startTime: date.toISOString()});
    setShowPicker(false);
  };

  const handleClearDate = () => {
    setNewMatch({...newMatch, startTime: ''});
    setShowPicker(false);
  };
  
  const openPicker = () => {
    const d = newMatch.startTime ? new Date(newMatch.startTime) : new Date();
    const hours24 = d.getHours();
    const hours12 = hours24 % 12 || 12;
    const period = hours24 >= 12 ? 'PM' : 'AM';
    setPickerValue({
        month: d.toLocaleString('en-US', { month: 'short' }),
        day: d.getDate(),
        year: d.getFullYear(),
        hour: hours12,
        minute: String(d.getMinutes()).padStart(2, '0'),
        period: period,
    });
    setShowPicker(true);
  };

  const formatISOForDisplay = (iso?: string) => {
      if (!iso) return 'Select Date & Time';
      try {
          return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
      } catch (e) {
          return 'Invalid Date';
      }
  };

  const handleUpdatePaymentMethod = (id: string, newName: string) => {
    const updatedMethods = appConfig.paymentMethods.map(m => m.id === id ? { ...m, name: newName } : m);
    handleUpdateAppConfig('paymentMethods', updatedMethods);
  };
  
  const handleTogglePaymentMethod = (id: string) => {
    const updatedMethods = appConfig.paymentMethods.map(m => m.id === id ? { ...m, isEnabled: !m.isEnabled } : m);
    handleUpdateAppConfig('paymentMethods', updatedMethods);
  };
  
  const handleAddPaymentMethod = () => {
    if (!newPaymentMethodName.trim()) return notify('Method name cannot be empty', 'error');
    const newMethod: PaymentMethod = {
      id: newPaymentMethodName.toLowerCase().replace(/\s+/g, '-'),
      name: newPaymentMethodName,
      isEnabled: true
    };
    if (appConfig.paymentMethods.some(m => m.id === newMethod.id)) return notify('Method with this ID already exists', 'error');
    
    handleUpdateAppConfig('paymentMethods', [...appConfig.paymentMethods, newMethod]);
    setNewPaymentMethodName('');
    notify('Payment method added!');
  };

  const handleDeletePaymentMethod = (id: string) => {
      if(window.confirm('Are you sure you want to delete this payment method?')) {
          const updatedMethods = appConfig.paymentMethods.filter(m => m.id !== id);
          handleUpdateAppConfig('paymentMethods', updatedMethods);
          notify('Payment method deleted.');
      }
  };

  const handleSendNotification = () => {
    if (!notificationData.title || !notificationData.message) return notify('Title and message are required', 'error');

    if (editingNotification) {
        setNotifications(prev => prev.map(n => n.id === editingNotification.id ? { ...n, ...notificationData } : n));
        notify('Notification updated!');
    } else {
        const newNotif: AppNotification = {
            id: Math.random().toString(36).substr(2, 9),
            ...notificationData,
            timestamp: new Date().toISOString()
        };
        setNotifications(prev => [newNotif, ...prev]);
        notify('Notification broadcasted to all users!');
    }
    setEditingNotification(null);
    setNotificationData({ title: '', message: '' });
  };

  const handleDeleteNotification = (id: string) => {
    if (window.confirm('Are you sure you want to permanently delete this notification? This action cannot be undone.')) {
        setNotifications(prevNotifications => prevNotifications.filter(notification => notification.id !== id));
        if (editingNotification && editingNotification.id === id) {
            setEditingNotification(null);
            setNotificationData({ title: '', message: '' });
        }
        notify('Notification has been deleted.', 'success');
    }
  };
  
  const matchesToDeclare = matches.filter(m => !m.results || m.results.length === 0);
  const matchesWithHistory = matches.filter(m => m.results && m.results.length > 0);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] h-full text-white">
      <header className="bg-black/90 backdrop-blur-md p-4 flex items-center justify-between border-b border-white/5 sticky top-0 z-[100] overflow-x-auto no-scrollbar gap-4">
         <div className="flex items-center gap-3 shrink-0">
           <button onClick={onBack} className="p-3 glass rounded-2xl active:scale-90"><ChevronLeft size={20} /></button>
           <h2 className="font-black uppercase tracking-tighter text-[var(--primary)] text-[11px]">ADMIN HUB</h2>
         </div>
         <div className="flex gap-2 shrink-0">
            <TabBtn active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<Activity size={16} />} label="Stats" />
            <TabBtn active={activeTab === 'broadcast'} onClick={() => setActiveTab('broadcast')} icon={<Bell size={16} />} label="Broadcast" disabled={!hasPermission('canManageSettings')} />
            <TabBtn active={activeTab === 'matches'} onClick={() => setActiveTab('matches')} icon={<ListFilter size={16} />} label="Battles" disabled={!hasPermission('canManageMatches')} />
            <TabBtn active={activeTab === 'results'} onClick={() => setActiveTab('results')} icon={<Trophy size={16} />} label="Results" disabled={!hasPermission('canManageMatches')} />
            <TabBtn active={activeTab === 'transactions'} onClick={() => setActiveTab('transactions')} icon={<DollarSign size={16} />} label="Money" disabled={!hasPermission('canManageTransactions')} />
            <TabBtn active={activeTab === 'vouchers'} onClick={() => setActiveTab('vouchers')} icon={<Ticket size={16} />} label="Promo Forge" disabled={!hasPermission('canManageVouchers')} />
            <TabBtn active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={<Users size={16} />} label="User Data" disabled={!hasPermission('canManageUsers')} />
            <TabBtn active={activeTab === 'history-editor'} onClick={() => setActiveTab('history-editor')} icon={<HistoryIcon size={16} />} label="History" disabled={!hasPermission('canManageHistory')} />
            <TabBtn active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} icon={<CreditCard size={16}/>} label="Payments" disabled={!hasPermission('canManageSettings')} />
            <TabBtn active={activeTab === 'referrals'} onClick={() => setActiveTab('referrals')} icon={<Gift size={16} />} label="Referrals" disabled={!hasPermission('canManageSettings')} />
            <TabBtn active={activeTab === 'theme'} onClick={() => setActiveTab('theme')} icon={<Palette size={16}/>} label="Theme" disabled={!hasPermission('canManageSettings')} />
            <TabBtn active={activeTab === 'app-control'} onClick={() => setActiveTab('app-control')} icon={<Settings size={16} />} label="System" disabled={!hasPermission('canManageSettings')}/>
         </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32 custom-scroll">
        {activeTab === 'overview' && (
          <div className="space-y-6 page-enter">
             <div className="grid grid-cols-2 gap-4">
               <StatCard label="Total Agents" value={users.length} color="text-blue-400" />
               <StatCard label="Active Matches" value={matches.length} color="text-green-400" />
               <StatCard label="Pending Txs" value={transactions.filter(t => t.status === 'Pending').length} color="text-yellow-400" />
               <StatCard label="Blacklisted" value={users.filter(u => u.isBlocked).length} color="text-red-400" />
             </div>
          </div>
        )}

        {hasPermission('canManageSettings') && activeTab === 'broadcast' && (
            <div className="space-y-8 page-enter">
                <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                   <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                     <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Bell size={24}/></div>
                     <h3 className="font-black text-xl uppercase text-white tracking-tighter">{editingNotification ? 'Edit Notification' : 'Send Notification'}</h3>
                   </div>
                   <div className="space-y-6">
                       <AInput label="Notification Title" value={notificationData.title} onChange={v => setNotificationData({...notificationData, title: v})} icon={<Edit3 size={14}/>} placeholder="e.g. New Update!" />
                       <div className="space-y-1">
                           <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><MessageSquare size={12}/> Notification Message</label>
                           <textarea
                               value={notificationData.message}
                               onChange={e => setNotificationData({...notificationData, message: e.target.value})}
                               className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-[var(--primary)] text-white min-h-[100px]"
                               placeholder="Enter the message body..."
                           />
                       </div>
                   </div>
                   <div className="space-y-4">
                        <div className="flex gap-4">
                            {editingNotification ? (
                                <>
                                    <button onClick={() => { setEditingNotification(null); setNotificationData({title: '', message: ''})}} className="w-full py-4 glass text-white font-black uppercase text-xs rounded-2xl">Cancel</button>
                                    <button onClick={handleSendNotification} className="w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Update</button>
                                </>
                            ) : (
                                <button onClick={handleSendNotification} className="w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Broadcast</button>
                            )}
                        </div>
                        {editingNotification && (
                            <button onClick={() => handleDeleteNotification(editingNotification.id)} className="w-full py-4 bg-red-600/10 text-red-500 font-black uppercase text-xs rounded-2xl border border-red-500/20">
                                Delete Notification
                            </button>
                        )}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-[10px] font-black text-gray-500 uppercase px-4 flex items-center gap-2 tracking-[0.3em]"><History size={12}/> SENT NOTIFICATIONS</h3>
                    {notifications.map(notif => (
                        <div key={notif.id} className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-white">{notif.title}</p>
                                    <p className="text-xs text-gray-300 mt-1">{notif.message}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingNotification(notif); setNotificationData({ title: notif.title, message: notif.message }); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg"><Edit3 size={16}/></button>
                                    <button onClick={() => handleDeleteNotification(notif.id)} className="p-3 bg-red-500/10 text-red-500 rounded-lg"><Trash2 size={16}/></button>
                                </div>
                            </div>
                            <p className="text-[9px] text-gray-500 text-right font-bold pt-2 border-t border-white/5">{new Date(notif.timestamp).toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {hasPermission('canManageMatches') && activeTab === 'matches' && (
          <div className="space-y-8 page-enter">
            <div className="glass p-8 rounded-[3rem] space-y-6 shadow-2xl border border-white/5 bg-[#0a0a0a]">
              <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Plus size={24}/></div>
                <div>
                   <h3 className="font-black text-lg uppercase text-white leading-none">{editingMatchId ? 'Edit Battle' : 'Deploy Battle'}</h3>
                   <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-1.5">Deployment Console</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                 <div className="grid grid-cols-2 gap-4">
                    <AInput label="Tournament Title" value={newMatch.title} onChange={v => setNewMatch({...newMatch, title: v})} placeholder="BR PER KILL TOUR" />
                    <div className="space-y-1">
                       <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Category</label>
                       <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white focus:outline-none focus:border-[var(--primary)] appearance-none shadow-inner" value={newMatch.category} onChange={e => setNewMatch({...newMatch, category: e.target.value })}>
                          {categories.map(c => <option key={c.id} value={c.id} className="bg-black">{c.name}</option>)}
                       </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Combat Type</label>
                       <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white focus:outline-none focus:border-[var(--primary)] appearance-none shadow-inner" value={newMatch.type} onChange={e => setNewMatch({...newMatch, type: e.target.value as MatchType})}>
                          {Object.values(MatchType).map(c => <option key={c} value={c} className="bg-black">{c}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1">
                       <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Match Status</label>
                       <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white focus:outline-none focus:border-[var(--primary)] appearance-none shadow-inner" value={newMatch.status} onChange={e => setNewMatch({...newMatch, status: e.target.value as MatchStatus})}>
                          {Object.values(MatchStatus).map(s => <option key={s} value={s} className="bg-black">{s}</option>)}
                       </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <AInput label="Map Name" value={newMatch.mapName} onChange={v => setNewMatch({...newMatch, mapName: v})} placeholder="Bermuda" />
                    <div className="space-y-1">
                       <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Battle Time</label>
                       <button onClick={openPicker} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white text-left flex justify-between items-center shadow-inner">
                          {formatISOForDisplay(newMatch.startTime)} <Calendar size={14} className="text-[var(--primary)]"/>
                       </button>
                    </div>
                 </div>

                 <div className="grid grid-cols-3 gap-3 bg-white/5 p-4 rounded-3xl border border-white/5">
                    <AInput label="Entry Fee" type="number" value={newMatch.entryFee} onChange={v => setNewMatch({...newMatch, entryFee: Number(v)})} />
                    <AInput label="Prize Pool" type="number" value={newMatch.prize} onChange={v => setNewMatch({...newMatch, prize: Number(v)})} />
                    <AInput label="Per Kill" type="number" value={newMatch.perKill} onChange={v => setNewMatch({...newMatch, perKill: Number(v)})} />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <AInput label="Room ID" value={newMatch.roomId} onChange={v => setNewMatch({...newMatch, roomId: v})} placeholder="Wait..." />
                    <AInput label="Room Pass" value={newMatch.roomPassword} onChange={v => setNewMatch({...newMatch, roomPassword: v})} placeholder="Wait..." />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <AInput label="Total Slots" type="number" value={newMatch.totalSlots} onChange={v => setNewMatch({...newMatch, totalSlots: Number(v)})} />
                    <div className="flex flex-col items-center gap-2">
                       <label className="text-[9px] font-black uppercase text-gray-500 tracking-widest">Manual Timeout</label>
                       <button 
                         onClick={() => setNewMatch({...newMatch, isManualTimeout: !newMatch.isManualTimeout})}
                         className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-xl ${newMatch.isManualTimeout ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-500'}`}
                       >
                          {newMatch.isManualTimeout ? <TimerOff size={28}/> : <Timer size={28}/>}
                       </button>
                    </div>
                 </div>

                 <AInput label="Match Banner URL" value={newMatch.imageUrl} onChange={v => setNewMatch({...newMatch, imageUrl: v})} placeholder="https://picsum.photos/..." icon={<ImageIcon size={14}/>} />
                 
                 <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><FileText size={14}/> Match Rules & Regulations</label>
                    <textarea 
                        value={newMatch.rules} 
                        onChange={e => setNewMatch({...newMatch, rules: e.target.value})} 
                        placeholder="Enter match-specific rules here. e.g., No emulators, no teaming..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-[var(--primary)] transition-all placeholder:text-gray-800 shadow-inner text-white min-h-[100px]" 
                    />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                 {editingMatchId && <button onClick={() => { setEditingMatchId(null); setNewMatch({}); }} className="py-5 glass text-white rounded-[2rem] font-black uppercase text-xs active:scale-95">Discard</button>}
                 <button onClick={handleSaveMatch} className={`py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase shadow-xl transition-all active:scale-95 text-xs ${editingMatchId ? '' : 'col-span-2'}`}>
                    {editingMatchId ? 'Update Tournament' : 'Publish Tournament'}
                 </button>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] font-black text-gray-500 uppercase px-4 flex items-center gap-2 tracking-[0.3em]"><Clock size={12}/> ACTIVE BATTLE GRID</h3>
              {matches.map(m => (
                <div key={m.id} className={`glass p-8 rounded-[3rem] border-l-4 flex flex-col gap-6 shadow-xl bg-[#0a0a0a] ${m.isManualTimeout ? 'border-red-600' : 'border-[var(--primary)]'}`}>
                   <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-xl font-black text-white uppercase tracking-tighter leading-tight">{m.title} {m.isManualTimeout && <span className="text-[10px] text-red-500 ml-2">(TIMEOUT)</span>}</p>
                        <div className="flex items-center gap-2 mt-2">
                           <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${m.status === MatchStatus.UPCOMING ? 'bg-blue-500/10 text-blue-500' : m.status === MatchStatus.ONGOING ? 'bg-green-500/10 text-green-500 animate-pulse' : 'bg-gray-500/10 text-gray-400'}`}>{m.status}</span>
                           <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">• {new Date(m.startTime).toLocaleDateString()}</p>
                        </div>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-3">
                      <button 
                         onClick={() => setMatches(prev => prev.map(match => match.id === m.id ? { ...match, isManualTimeout: !match.isManualTimeout } : match))}
                         className={`flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-90 font-black uppercase text-[10px] shadow-lg ${m.isManualTimeout ? 'bg-red-600 text-white' : 'glass text-gray-500'}`}
                         title="Manual Timeout Toggle"
                      >
                         {m.isManualTimeout ? <TimerOff size={16}/> : <Timer size={16}/>} 
                      </button>
                      <button 
                         onClick={() => setRosterMatchId(m.id)} 
                         className="flex items-center justify-center gap-2 py-4 glass rounded-2xl text-blue-500 active:scale-90 font-black uppercase text-[10px] shadow-lg border-blue-500/10"
                      >
                         <Users size={16} />
                      </button>
                      <button 
                         onClick={() => { setEditingMatchId(m.id); setNewMatch({...m}); window.scrollTo({top: 0, behavior: 'smooth'}); }} 
                         className="flex items-center justify-center gap-2 py-4 glass rounded-2xl text-yellow-500 active:scale-90 font-black uppercase text-[10px] shadow-lg border-yellow-500/10"
                      >
                         <Edit3 size={16} />
                      </button>
                      <button 
                         onClick={() => setMatches(prev => prev.filter(x => x.id !== m.id))} 
                         className="flex items-center justify-center gap-2 py-4 glass rounded-2xl text-red-500 active:scale-90 font-black uppercase text-[10px] border-red-500/20 shadow-lg"
                      >
                         <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {hasPermission('canManageMatches') && activeTab === 'results' && (
            <div className="space-y-8 page-enter">
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-gray-500 uppercase px-4 flex items-center gap-2 tracking-[0.3em]"><ListCheck size={12}/> DECLARE BATTLE RESULTS</h3>
                  {matchesToDeclare.length === 0 ? (
                      <div className="py-10 text-center glass rounded-2xl opacity-30 font-black uppercase text-xs">All Results Published!</div>
                  ) : (
                      matchesToDeclare.map(m => (
                          <div key={m.id} className="glass p-6 rounded-[2.5rem] flex items-center justify-between shadow-xl border border-white/5">
                              <div>
                                  <p className="text-base font-black text-white uppercase tracking-tighter">{m.title}</p>
                                  <div className="flex items-center gap-2 mt-1.5">
                                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${m.status === MatchStatus.UPCOMING ? 'bg-blue-500/10 text-blue-500' : m.status === MatchStatus.ONGOING ? 'bg-green-500/10 text-green-500 animate-pulse' : 'bg-gray-500/10 text-gray-400'}`}>{m.status}</span>
                                      <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">• {new Date(m.startTime).toLocaleDateString()}</p>
                                  </div>
                              </div>
                              <button 
                                  onClick={() => { setResultMatchId(m.id); setEditingResult(null); setNewResult({ userId: '', rank: 1, kills: 0, prize: 0 }); }}
                                  className="flex items-center justify-center gap-2 px-6 py-4 bg-[var(--primary)]/20 text-[var(--primary)] rounded-2xl active:scale-90 font-black uppercase text-[10px] shadow-lg border border-[var(--primary)]/30"
                              >
                                  <ListCheck size={16} /> Declare
                              </button>
                          </div>
                      ))
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-gray-500 uppercase px-4 flex items-center gap-2 tracking-[0.3em]"><HistoryIcon size={12}/> RESULT HISTORY</h3>
                  {matchesWithHistory.length === 0 ? (
                      <div className="py-10 text-center glass rounded-2xl opacity-30 font-black uppercase text-xs">No History Found.</div>
                  ) : (
                      matchesWithHistory.map(m => (
                          <div key={m.id} className="glass p-6 rounded-[2.5rem] flex items-center justify-between shadow-xl border border-white/5">
                              <div>
                                  <p className="text-base font-black text-white uppercase tracking-tighter">{m.title}</p>
                                  <div className="flex items-center gap-2 mt-1.5">
                                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded bg-gray-500/10 text-gray-400`}>{m.status}</span>
                                      <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">• {new Date(m.startTime).toLocaleDateString()}</p>
                                  </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button 
                                    onClick={() => { setResultMatchId(m.id); setEditingResult(null); setNewResult({ userId: '', rank: 1, kills: 0, prize: 0 }); }}
                                    className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600/20 text-blue-400 rounded-xl active:scale-90 font-black uppercase text-[9px] shadow-lg border border-blue-500/30"
                                >
                                    <Edit3 size={14} /> View/Edit
                                </button>
                                <button 
                                    onClick={() => handleFullResultDelete(m.id)}
                                    className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600/20 text-red-400 rounded-xl active:scale-90 font-black uppercase text-[9px] shadow-lg border border-red-500/30"
                                >
                                    <Trash2 size={14} /> Delete
                                </button>
                              </div>
                          </div>
                      ))
                  )}
                </div>
            </div>
        )}

        {hasPermission('canManageTransactions') && activeTab === 'transactions' && (
          <div className="space-y-6 page-enter">
             <div className="flex items-center gap-3">
               <div className="flex-1 flex bg-white/5 p-1.5 rounded-3xl gap-2 overflow-x-auto no-scrollbar">
                  {['Deposit', 'Withdraw', 'Share', 'Winnings', 'Joining'].map(t => (
                    <button key={t} onClick={() => setTxType(t as any)} className={`px-6 py-4 rounded-2xl text-[10px] font-black uppercase transition-all shrink-0 ${txType === t ? 'bg-[var(--primary)] text-white shadow-xl shadow-[var(--primary)]/30' : 'text-gray-400'}`}>{t}</button>
                  ))}
               </div>
               <button onClick={() => setTxHistoryView(!txHistoryView)} className={`p-4 rounded-2xl transition-all ${txHistoryView ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'glass text-gray-500'}`}><HistoryIcon size={20}/></button>
             </div>
             <div className="space-y-4">
               {filteredTxs.length === 0 ? (
                 <div className="py-20 text-center opacity-20 font-black uppercase tracking-[0.3em] text-xs">No Records Found</div>
               ) : filteredTxs.map(tx => {
                const transactionUser = users.find(u => u.id === tx.userId);
                return (
                  <div key={tx.id} className="glass p-6 rounded-[2.5rem] flex flex-col gap-4 shadow-xl border border-white/5">
                    {/* Top Section */}
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/20 flex items-center justify-center overflow-hidden">
                                {transactionUser?.avatarUrl ? (
                                    <img src={transactionUser.avatarUrl} alt={tx.userName} className="w-full h-full object-cover" />
                                ) : (
                                    <span className="font-black text-[var(--primary)] text-xl">{tx.userName?.[0] || 'U'}</span>
                                )}
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-white uppercase tracking-tighter leading-none">{tx.userName}</h4>
                                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">{tx.userEmail || 'N/A'}</p>
                                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{tx.userPhone || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="text-right flex flex-col items-end gap-2">
                            <p className="text-xl font-black text-white flex items-center gap-2">💎 {tx.amount}</p>
                            <div className="flex items-center gap-2">
                                {tx.status === 'Success' ? <CheckCircle2 className="text-green-500" size={16}/> : tx.status === 'Pending' ? <Clock className="text-yellow-500" size={16}/> : <XCircle className="text-red-500" size={16}/>}
                                <span className={`text-[8px] font-black px-3 py-1 rounded-full uppercase inline-block ${tx.status === 'Success' ? 'bg-green-600/10 text-green-500' : tx.status === 'Pending' ? 'bg-yellow-600/10 text-yellow-500' : 'bg-red-600/10 text-red-500'}`}>{tx.status}</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Details Section */}
                    <div className="bg-black/20 p-5 rounded-[1.5rem] space-y-3 border border-white/10 shadow-inner">
                        {(tx.type === 'Withdraw' && (tx.details?.toLowerCase().includes('withdraw via') || tx.details?.toLowerCase().includes('cashout'))) && (
                            <>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Account Number:</span>
                                    <span className="text-[10px] font-black px-3 py-1 rounded-lg bg-gray-700/50 text-gray-300">{tx.accountNumber || '(???)'}</span>
                                </div>
                                 <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Account Type:</span>
                                    <span className={`text-[10px] font-black px-3 py-1 rounded-lg ${tx.paymentMethod === 'JazzCash' ? 'bg-red-600/10 text-red-500' : 'bg-green-600/10 text-green-500'}`}>{tx.paymentMethod || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Holder Name:</span>
                                    <span className="text-[10px] font-black px-3 py-1 rounded-lg bg-gray-700/50 text-gray-300">{tx.accountName || '(???)'}</span>
                                </div>
                                <div className="h-px bg-white/10 my-2"></div>
                            </>
                        )}
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Amount:</span>
                            <span className="text-[11px] font-black uppercase text-white">💎 {tx.amount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Reg Email:</span>
                            <span className="text-[10px] font-black px-3 py-1 rounded-lg bg-teal-600/10 text-teal-400">{tx.userEmail || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Reg No:</span>
                            <span className="text-[10px] font-black px-3 py-1 rounded-lg bg-teal-600/10 text-teal-400">{tx.userPhone || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Username:</span>
                            <span className="text-[11px] font-black uppercase text-white">{tx.userName}</span>
                        </div>
                        {tx.details && (
                            <>
                                <div className="h-px bg-white/10 my-2"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Memo:</span>
                                    <span className="text-[11px] font-black uppercase text-[var(--primary)] flex items-center gap-1.5">{tx.details} <Zap size={14}/></span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Footer Section */}
                    <div className="flex justify-between items-center text-[8px] text-gray-600 font-black uppercase tracking-widest pt-2">
                        <p className="flex items-center gap-1"><HistoryIcon size={10}/> {new Date(tx.date).toLocaleString()}</p>
                        {tx.status === 'Pending' && (
                            <div className="flex gap-2">
                                <button onClick={() => handleTransactionAction(tx.id, 'Rejected')} className="text-red-500 font-black uppercase px-3 py-1 bg-red-600/10 rounded-lg border border-red-600/20">REJECT</button>
                                <button onClick={() => handleTransactionAction(tx.id, 'Success')} className="text-green-500 font-black uppercase px-3 py-1 bg-green-600/10 rounded-lg border border-green-600/20">APPROVE</button>
                            </div>
                        )}
                    </div>
                </div>
               )})}
             </div>
          </div>
        )}

        {hasPermission('canManageUsers') && activeTab === 'users' && (
          <div className="space-y-6 page-enter">
             <div className="relative mx-2 shadow-2xl">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
                <input type="text" placeholder="Scan Agent Directory..." value={userSearchQuery} onChange={e => setUserSearchQuery(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-3xl py-5 pl-16 pr-6 text-sm font-bold text-white focus:outline-none focus:border-[var(--primary)] shadow-inner" />
             </div>

             <div className="space-y-6">
                <h3 className="text-[10px] font-black text-gray-500 uppercase px-4 flex items-center gap-2 tracking-[0.3em]"><ShieldAlert size={12}/> AGENT DIRECTORY</h3>
                <div className="glass rounded-[3rem] overflow-hidden divide-y divide-white/5 shadow-2xl border border-white/5">
                    {filteredUsers.length === 0 ? (
                    <div className="p-20 text-center opacity-20 font-black uppercase text-xs">No Agents Found</div>
                    ) : filteredUsers.map(u => (
                    <div key={u.id} className={`p-6 flex flex-col gap-4 hover:bg-white/5 transition-all group ${u.isBlocked ? 'bg-red-900/10 border-l-4 border-red-600' : ''}`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-base font-black text-white uppercase tracking-tighter leading-none">{u.name} {u.isBlocked && <span className="text-[8px] text-red-500 ml-2">(BANNED)</span>}</p>
                                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-2">{u.phone} • {u.email}</p>
                                <div className="flex flex-col gap-1 mt-2">
                                <p className="text-[9px] text-[var(--primary)] font-black uppercase tracking-widest flex items-center gap-1"><Lock size={10}/> PASS: <span className="text-white ml-1">{u.password || '12345678'}</span></p>
                                <p className="text-[9px] text-green-500 font-black uppercase tracking-widest flex items-center gap-1"><Trophy size={10}/> TOTAL WIN: <span className="text-white ml-1">💎 {u.totalWinnings || 0}</span></p>
                                {u.isBlocked && <p className="text-[9px] text-red-500 font-black uppercase mt-1 italic">Reason: {u.banReason || 'N/A'}</p>}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setEditingUser(u); setEditFormData({ name: u.name, email: u.email, phone: u.phone, password: u.password || '', avatarUrl: u.avatarUrl || '', dep: u.depositBalance, win: u.winningBalance, totalWin: u.totalWinnings || 0, kills: u.kills || 0, matches: u.matchesPlayed || 0, isBlocked: !!u.isBlocked, banReason: u.banReason || '' }); }} className="p-4 glass rounded-2xl text-yellow-500 active:scale-90 shadow-lg"><UserCog size={20} /></button>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
             </div>
          </div>
        )}
        
        {hasPermission('canManageHistory') && activeTab === 'history-editor' && (
            <div className="space-y-6 page-enter">
                <div className="glass p-8 rounded-[3rem] space-y-6 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                        <div className="w-12 h-12 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><HistoryIcon size={24}/></div>
                        <div>
                           <h3 className="font-black text-lg uppercase text-white leading-none">User History Editor</h3>
                           <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-1.5">Search, Edit or Delete Records</p>
                        </div>
                    </div>

                    {selectedUserForHistory ? (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <button onClick={() => setSelectedUserForHistory(null)} className="flex items-center gap-2 text-xs font-black uppercase text-gray-400 hover:text-white">
                                    <ChevronLeft size={16}/> Back to Search
                                </button>
                                <p className="text-sm font-bold text-[var(--primary)]">{selectedUserForHistory.name}</p>
                            </div>
                            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scroll pr-2">
                                {transactions.filter(t => t.userId === selectedUserForHistory.id).map(tx => (
                                    <div key={tx.id} className="bg-black/40 p-4 rounded-2xl flex items-center justify-between group">
                                        <div>
                                            <p className="text-xs font-bold uppercase">{tx.details}</p>
                                            <p className="text-[10px] text-gray-500">{new Date(tx.date).toLocaleString()}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`font-black text-sm ${tx.type === 'Deposit' ? 'text-green-500' : 'text-red-500'}`}>{tx.type === 'Deposit' ? '+' : '-'}💎{tx.amount}</span>
                                            <button onClick={() => { setEditingTx(tx); setEditingTxData(tx); }} className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Edit3 size={14}/></button>
                                            <button onClick={() => handleDeleteTransaction(tx.id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14}/></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                             <div className="relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
                                <input type="text" placeholder="Search user by name, email, phone..." value={historySearchQuery} onChange={e => setHistorySearchQuery(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-3xl py-4 pl-14 pr-6 text-xs font-bold text-white focus:outline-none focus:border-blue-500 shadow-inner" />
                             </div>
                             <div className="space-y-2 max-h-[60vh] overflow-y-auto custom-scroll pr-2">
                                {historySearchQuery && filteredUsersForHistory.map(u => (
                                    <button key={u.id} onClick={() => setSelectedUserForHistory(u)} className="w-full text-left p-4 bg-white/5 rounded-2xl hover:bg-blue-500/10 flex items-center justify-between">
                                        <div>
                                            <p className="font-bold">{u.name}</p>
                                            <p className="text-xs text-gray-400">{u.email}</p>
                                        </div>
                                        <ChevronRight size={16} />
                                    </button>
                                ))}
                             </div>
                        </div>
                    )}
                </div>
            </div>
        )}

        {hasPermission('canManageVouchers') && activeTab === 'vouchers' && (
          <div className="space-y-8 page-enter">
             <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Ticket size={24}/></div>
                   <h3 className="font-black text-xl uppercase text-white tracking-tighter">Voucher Forge</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <AInput label="Custom Code" value={newVoucher.code} onChange={v => setNewVoucher({...newVoucher, code: v})} placeholder="ELITE-PRO-100" />
                  <AInput label="Value (💎)" type="number" value={newVoucher.amount} onChange={v => setNewVoucher({...newVoucher, amount: Number(v)})} />
                  <AInput label="Max Uses" type="number" value={newVoucher.max} onChange={v => setNewVoucher({...newVoucher, max: Number(v)})} />
                  <AInput label="Expiry Date" value={newVoucher.expiry} onChange={v => setNewVoucher({...newVoucher, expiry: v})} placeholder="2026-12-31" />
                </div>
                <button onClick={() => { if(!newVoucher.code) return; setVouchers(prev => [...prev, { ...newVoucher, code: newVoucher.code.toUpperCase(), usedCount: 0, maxUses: newVoucher.max, createdBy: 'Admin' }]); setNewVoucher({ code: '', amount: 100, expiry: '2026-12-31', max: 50 }); notify('Voucher Activated!'); }} className="w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase shadow-xl active:scale-95 text-xs">Forge Voucher</button>
             </div>

             <div className="space-y-6">
                <div className="flex bg-white/5 p-1.5 rounded-3xl gap-2">
                  <button onClick={() => setVoucherSubTab('active')} className={`flex-1 py-3 rounded-2xl font-black text-[10px] uppercase transition-all ${voucherSubTab === 'active' ? 'bg-[var(--primary)] text-white' : 'text-gray-500'}`}>Active Codes</button>
                  <button onClick={() => setVoucherSubTab('logs')} className={`flex-1 py-3 rounded-2xl font-black text-[10px] uppercase transition-all ${voucherSubTab === 'logs' ? 'bg-[var(--primary)] text-white' : 'text-gray-500'}`}>Redemption logs</button>
                </div>

                {voucherSubTab === 'active' ? (
                   <div className="space-y-4">
                      {vouchers.length === 0 ? (
                        <div className="p-12 text-center opacity-20 font-black uppercase text-[10px]">No active vouchers</div>
                      ) : vouchers.map((v, i) => (
                        <div key={i} className="glass p-6 rounded-3xl flex items-center justify-between border border-white/5 bg-black/40">
                           <div>
                              <p className="text-sm font-black text-white tracking-tighter uppercase">{v.code}</p>
                              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">💎 {v.amount} • {v.usedCount}/{v.maxUses} USES</p>
                              <p className="text-[8px] text-[var(--primary)]/50 uppercase mt-1">EXP: {v.expiry}</p>
                           </div>
                           <button onClick={() => setVouchers(prev => prev.filter((_, idx) => idx !== i))} className="p-3 bg-red-600/10 text-red-500 rounded-xl active:scale-90"><Trash2 size={18}/></button>
                        </div>
                      ))}
                   </div>
                ) : (
                  <div className="space-y-4">
                     {voucherLogs.length === 0 ? (
                       <div className="p-12 text-center opacity-20 font-black uppercase text-[10px]">No redemptions found</div>
                     ) : voucherLogs.map((log, i) => (
                       <div key={i} className="glass p-6 rounded-[2.5rem] border border-white/5 space-y-4">
                          <div className="flex justify-between items-start">
                             <div>
                                <p className="text-[10px] font-black text-[var(--primary)] uppercase">CODE: {log.code}</p>
                                <h4 className="text-lg font-black text-white uppercase tracking-tighter mt-1">{log.userName}</h4>
                             </div>
                             <span className="text-sm font-black text-green-500">+💎 {log.amount}</span>
                          </div>
                          <div className="bg-black/30 p-4 rounded-2xl space-y-2 border border-white/5">
                             <div className="flex justify-between"><span className="text-[8px] font-bold text-gray-500 uppercase">Email:</span><span className="text-[9px] text-white font-black">{log.userEmail}</span></div>
                             <div className="flex justify-between"><span className="text-[8px] font-bold text-gray-500 uppercase">Phone:</span><span className="text-[9px] text-white font-black">{log.userPhone}</span></div>
                             <div className="flex justify-between border-t border-white/5 pt-2 mt-2"><span className="text-[8px] font-bold text-gray-500 uppercase">Time:</span><span className="text-[9px] text-gray-400 font-black">{new Date(log.timestamp).toLocaleString()}</span></div>
                          </div>
                       </div>
                     ))}
                  </div>
                )}
             </div>
          </div>
        )}

        {hasPermission('canManageSettings') && activeTab === 'payments' && (
            <div className="space-y-8 page-enter">
                <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                        <div className="w-12 h-12 bg-teal-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><CreditCard size={24}/></div>
                        <h3 className="font-black text-xl uppercase text-white tracking-tighter">Payment Methods</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <AInput label="New Method Name" value={newPaymentMethodName} onChange={setNewPaymentMethodName} placeholder="e.g. Bank Transfer" />
                            <button onClick={handleAddPaymentMethod} className="self-end py-4 px-6 bg-teal-600 text-white rounded-2xl font-black uppercase text-xs">Add</button>
                        </div>
                    </div>
                    <div className="space-y-3 pt-6 border-t border-white/10">
                        {appConfig.paymentMethods.map(method => (
                            <div key={method.id} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
                                <input
                                    type="text"
                                    value={method.name}
                                    onChange={(e) => handleUpdatePaymentMethod(method.id, e.target.value)}
                                    className="bg-transparent text-white font-bold text-sm w-full focus:outline-none"
                                />
                                <div className="flex items-center gap-4">
                                    <button onClick={() => handleTogglePaymentMethod(method.id)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${method.isEnabled ? 'bg-green-600' : 'bg-gray-600'}`}>
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${method.isEnabled ? 'translate-x-6' : 'translate-x-1'}`}/>
                                    </button>
                                    <button onClick={() => handleDeletePaymentMethod(method.id)} className="text-red-500 hover:text-red-400 p-2">
                                        <Trash2 size={16}/>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {hasPermission('canManageSettings') && activeTab === 'referrals' && (
          <div className="space-y-8 page-enter">
            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                 <div className="w-12 h-12 bg-indigo-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Gift size={24}/></div>
                 <h3 className="font-black text-xl uppercase text-white tracking-tighter">Referral System</h3>
               </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                   <div>
                       <p className="text-sm font-bold text-white">Referral System</p>
                       <p className={`text-xs font-bold ${appConfig.referralConfig.isEnabled ? 'text-green-500' : 'text-red-500'}`}>{appConfig.referralConfig.isEnabled ? 'ACTIVE' : 'INACTIVE'}</p>
                   </div>
                   <button onClick={() => handleUpdateAppConfig('referralConfig', { ...appConfig.referralConfig, isEnabled: !appConfig.referralConfig.isEnabled })} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${appConfig.referralConfig.isEnabled ? 'bg-green-600' : 'bg-gray-600'}`}>
                       <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${appConfig.referralConfig.isEnabled ? 'translate-x-6' : 'translate-x-1'}`}/>
                   </button>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <AInput label="New User Reward (💎)" type="number" value={appConfig.referralConfig.newUserReward} onChange={v => handleUpdateAppConfig('referralConfig', { ...appConfig.referralConfig, newUserReward: Number(v)})} icon={<UserPlus size={12}/>}/>
                  <AInput label="Referrer Reward (💎)" type="number" value={appConfig.referralConfig.referrerReward} onChange={v => handleUpdateAppConfig('referralConfig', { ...appConfig.referralConfig, referrerReward: Number(v)})} icon={<UserCheck size={12}/>}/>
               </div>
               <AInput label="Referral Page Image URL" value={appConfig.referralImageUrl} onChange={v => handleUpdateAppConfig('referralImageUrl', v)} icon={<ImageIcon size={12}/>}/>
                <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><FileText size={12}/> Referral Page Text</label>
                    <textarea
                        value={appConfig.referralText}
                        onChange={e => handleUpdateAppConfig('referralText', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-indigo-500 text-white min-h-[100px]"
                        placeholder="Enter the descriptive text for the referral page..."
                    />
                </div>
               <button onClick={() => notify('Referral settings updated!')} className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Save Referral Settings</button>
            </div>

             <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4 px-2">
                   <h3 className="text-[10px] font-black text-gray-500 uppercase flex items-center gap-2 tracking-[0.3em]"><History size={12}/> REFERRAL LOGS</h3>
                   <div className="flex bg-white/5 p-1.5 rounded-3xl gap-2">
                     <button onClick={() => setReferralView('pending')} className={`px-4 py-2 rounded-2xl font-black text-[9px] uppercase transition-all ${referralView === 'pending' ? 'bg-yellow-500 text-black shadow-md' : 'text-gray-500'}`}>Pending</button>
                     <button onClick={() => setReferralView('history')} className={`px-4 py-2 rounded-2xl font-black text-[9px] uppercase transition-all ${referralView === 'history' ? 'bg-blue-500 text-white shadow-md' : 'text-gray-500'}`}>History</button>
                   </div>
                </div>

                <div className="space-y-4 max-h-[70vh] overflow-y-auto custom-scroll pr-2">
                    {referralLogs.filter(l => referralView === 'pending' ? l.status === 'Pending' : l.status !== 'Pending').length === 0 ? (
                        <p className="text-center text-gray-600 text-xs font-bold uppercase py-16">No {referralView} referrals found.</p>
                    ) : (
                        referralLogs.filter(l => referralView === 'pending' ? l.status === 'Pending' : l.status !== 'Pending').map(log => (
                                <div key={log.id} className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="font-bold text-white">{log.referrerName}</span>
                                        <ArrowRight size={16} className="text-indigo-400" />
                                        <span className="font-bold text-white">{log.newUserName}</span>
                                    </div>
                                    <div className="text-center bg-black/20 p-2 rounded-lg">
                                        <span className="text-[9px] font-bold text-gray-500 uppercase">Code Used: </span>
                                        <span className="text-xs font-black text-indigo-400 uppercase">{log.referralCodeUsed}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-black uppercase">
                                        <div className="bg-green-600/10 text-green-400 p-2 rounded-lg">Referrer: +💎{log.referrerReward}</div>
                                        <div className="bg-green-600/10 text-green-400 p-2 rounded-lg">New User: +💎{log.newUserReward}</div>
                                    </div>
                                    <p className="text-[9px] text-gray-500 text-center font-bold pt-2 border-t border-white/5">{new Date(log.timestamp).toLocaleString()}</p>

                                    {log.status === 'Pending' && (
                                        <div className="flex gap-3 pt-2 border-t border-white/5">
                                            <button onClick={() => onReferralAction(log.id, false)} className="w-full py-3 text-red-400 bg-red-500/10 rounded-xl font-black uppercase text-[10px]">Reject</button>
                                            <button onClick={() => onReferralAction(log.id, true)} className="w-full py-3 text-green-400 bg-green-500/10 rounded-xl font-black uppercase text-[10px]">Approve</button>
                                        </div>
                                    )}
                                    {log.status !== 'Pending' && (
                                         <div className="pt-2 border-t border-white/5 text-center">
                                             <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase ${
                                                 log.status === 'Approved' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                                             }`}>
                                                 {log.status}
                                             </span>
                                         </div>
                                    )}
                                </div>
                        ))
                    )}
                </div>
           </div>
          </div>
        )}

        {hasPermission('canManageSettings') && activeTab === 'theme' && (
            <div className="space-y-8 page-enter">
                <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                        <div className="w-12 h-12 bg-purple-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Palette size={24}/></div>
                        <h3 className="font-black text-xl uppercase text-white tracking-tighter">Theme & Branding</h3>
                    </div>
                    <div className="space-y-4 flex flex-col items-center">
                        <label htmlFor="theme-color-picker" className="text-sm font-bold text-gray-400 mb-2">Select Primary App Color</label>
                        <div className="relative w-32 h-32">
                            <input 
                                id="theme-color-picker"
                                type="color" 
                                value={appConfig.themeColor}
                                onChange={e => { handleUpdateAppConfig('themeColor', e.target.value); }}
                                className="w-full h-full absolute top-0 left-0 opacity-0 cursor-pointer"
                            />
                            <div 
                                className="w-full h-full rounded-full border-4 border-white/10 shadow-2xl" 
                                style={{ backgroundColor: appConfig.themeColor }}
                            ></div>
                        </div>
                        <div className="mt-4 p-4 bg-black/20 rounded-2xl font-mono text-center text-white">
                            {appConfig.themeColor}
                        </div>
                        <button 
                            onClick={() => { 
                                handleUpdateAppConfig('themeColor', '#f97316'); 
                                notify('Theme reset to default orange.'); 
                            }}
                            className="mt-6 px-8 py-4 bg-white/10 text-white font-bold text-xs uppercase rounded-2xl border border-white/20 hover:bg-white/20 transition-all active:scale-95"
                        >
                            Reset to Default
                        </button>
                    </div>

                    <div className="space-y-6 pt-6 border-t border-white/5">
                        <AInput 
                            label="App Name" 
                            value={appConfig.appName} 
                            onChange={v => handleUpdateAppConfig('appName', v)} 
                            icon={<ShieldCheck size={14}/>} 
                            placeholder="e.g. SJ BATTLE"
                        />
                        <AInput 
                            label="App Logo URL" 
                            value={appConfig.appLogoUrl} 
                            onChange={v => handleUpdateAppConfig('appLogoUrl', v)} 
                            icon={<ImageIcon size={14}/>} 
                            placeholder="https://.../logo.png"
                        />
                    </div>
                    <button 
                        onClick={() => notify('Branding updated!')}
                        className="w-full py-5 bg-purple-600 text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95"
                    >
                        Save Branding
                    </button>
                </div>
            </div>
        )}

        {hasPermission('canManageSettings') && activeTab === 'app-control' && (
          <div className="space-y-8 page-enter">
            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                 <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Bell size={24}/></div>
                 <h3 className="font-black text-xl uppercase text-white tracking-tighter">System Broadcast</h3>
               </div>
               <textarea value={appConfig.announcement} onChange={e => handleUpdateAppConfig('announcement', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm font-bold text-white min-h-[120px] focus:border-[var(--primary)] transition-all outline-none shadow-inner" placeholder="Announcement text..." />
               <button onClick={() => notify('Broadcast updated!')} className="w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Update Broadcast</button>
            </div>

            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                    <div className="w-12 h-12 bg-orange-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Layout size={24}/></div>
                    <h3 className="font-black text-xl uppercase text-white tracking-tighter">Tournament Categories</h3>
                </div>
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <AInput label="New Category Name" value={newCategory.name} onChange={v => setNewCategory({...newCategory, name: v})} placeholder="e.g. BR Survival" />
                        <AInput label="Image URL" value={newCategory.imageUrl} onChange={v => setNewCategory({...newCategory, imageUrl: v})} placeholder="https://..." />
                    </div>
                    <button onClick={handleAddCategory} className="w-full py-4 bg-orange-600/80 text-white rounded-2xl font-black uppercase text-xs">Add Category</button>
                </div>
                <div className="space-y-3 pt-6 border-t border-white/10">
                    {categories.map(cat => (
                        <div key={cat.id} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <img src={cat.imageUrl} className="w-12 h-12 object-cover rounded-lg" alt={cat.name} />
                                <span className="text-white font-bold text-sm">{cat.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => { setEditingCategory(cat); setEditingCategoryData({ name: cat.name, imageUrl: cat.imageUrl }); }} className="text-yellow-500 hover:text-yellow-400 p-2"><Edit3 size={16}/></button>
                                <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-500 hover:text-red-400 p-2"><Trash2 size={16}/></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                 <div className="w-12 h-12 bg-cyan-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><Layout size={24}/></div>
                 <h3 className="font-black text-xl uppercase text-white tracking-tighter">Promotion Slider</h3>
               </div>
               <div className="space-y-6">
                  <AInput label="Slide Title" value={newSlide.title} onChange={v => setNewSlide({...newSlide, title: v})} icon={<Edit3 size={14}/>} />
                  <AInput label="Image URL" value={newSlide.imageUrl} onChange={v => setNewSlide({...newSlide, imageUrl: v})} icon={<ImageIcon size={14}/>} />
                  <AInput label="Target URL / Path" value={newSlide.linkUrl} onChange={v => setNewSlide({...newSlide, linkUrl: v})} icon={<LinkIcon size={14}/>} />
                  <button onClick={() => { if(!newSlide.imageUrl) return; handleUpdateAppConfig('promoSlides', [...appConfig.promoSlides, {id: Math.random().toString(36).substr(2, 5), ...newSlide}]); setNewSlide({title:'', imageUrl:'', linkUrl:'#'}); notify('Promo Slide Added!'); }} className="w-full py-5 bg-cyan-600 text-white rounded-[2rem] font-black uppercase text-xs active:scale-95">Add Slide</button>
               </div>
               <div className="space-y-3 pt-6 border-t border-white/10">
                 {appConfig.promoSlides.map(slide => (
                   <div key={slide.id} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 group">
                      <img src={slide.imageUrl} className="w-16 h-10 object-cover rounded-lg" alt="" />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-[10px] font-black text-white uppercase truncate">{slide.title}</p>
                        <p className="text-[8px] text-gray-500 uppercase truncate">{slide.linkUrl}</p>
                      </div>
                      <button onClick={() => handleUpdateAppConfig('promoSlides', appConfig.promoSlides.filter(s => s.id !== slide.id))} className="text-red-500 p-2"><Trash2 size={16}/></button>
                   </div>
                 ))}
               </div>
                <div className="pt-6 border-t border-white/5">
                    <AInput 
                        label="Slider Auto-Scroll Speed (ms)" 
                        type="number"
                        value={appConfig.promoSliderSpeed || 4000} 
                        onChange={v => handleUpdateAppConfig('promoSliderSpeed', Number(v))} 
                        icon={<Clock size={14}/>} 
                        placeholder="e.g. 4000"
                    />
                </div>
            </div>

            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
              <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                <div className="w-12 h-12 bg-green-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><UserCog size={24}/></div>
                <h3 className="font-black text-xl uppercase text-white tracking-tighter">Profile & App Links</h3>
              </div>
              <div className="space-y-6">
                  <AInput label="YouTube Link" value={appConfig.sjbYouTubeUrl} onChange={v => handleUpdateAppConfig('sjbYouTubeUrl', v)} icon={<Youtube size={14}/>} />
                  <AInput label="Support Link (WhatsApp)" value={appConfig.eliteSupportUrl} onChange={v => handleUpdateAppConfig('eliteSupportUrl', v)} icon={<Headphones size={14}/>} />
                  <AInput label="Website Link" value={appConfig.websiteUrl} onChange={v => handleUpdateAppConfig('websiteUrl', v)} icon={<Globe size={14}/>} />
                  <AInput label="Share App Link" value={appConfig.shareAppUrl} onChange={v => handleUpdateAppConfig('shareAppUrl', v)} icon={<Share2 size={14}/>} />
                  <AInput label="Share App Text" value={appConfig.shareAppText} onChange={v => handleUpdateAppConfig('shareAppText', v)} icon={<MessageSquare size={14}/>} />
                  <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><Info size={12}/> About Us Text</label>
                      <textarea
                          value={appConfig.aboutText}
                          onChange={e => handleUpdateAppConfig('aboutText', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-green-500 text-white min-h-[100px]"
                          placeholder="Write about your app..."
                      />
                  </div>
                   <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><FileText size={12}/> Rules & Terms Text</label>
                      <textarea
                          value={appConfig.rulesText}
                          onChange={e => handleUpdateAppConfig('rulesText', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-green-500 text-white min-h-[100px]"
                          placeholder="Enter rules and terms..."
                      />
                  </div>
                  <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><Shield size={12}/> Privacy Policy Text</label>
                      <textarea
                          value={appConfig.privacyPolicyText}
                          onChange={e => handleUpdateAppConfig('privacyPolicyText', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-green-500 text-white min-h-[100px]"
                          placeholder="Enter privacy policy..."
                      />
                  </div>
              </div>
              <button onClick={() => notify('App Links updated!')} className="w-full py-5 bg-green-600 text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Update Links</button>
            </div>

            <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
               <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                 <div className="w-12 h-12 bg-red-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><AlertTriangle size={24}/></div>
                 <h3 className="font-black text-xl uppercase text-white tracking-tighter">System Controls</h3>
               </div>
               <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                   <div>
                       <p className="text-sm font-bold text-white">Maintenance Mode</p>
                       <p className={`text-xs font-bold ${appConfig.isMaintenance ? 'text-red-500' : 'text-green-500'}`}>{appConfig.isMaintenance ? 'ACTIVE' : 'INACTIVE'}</p>
                   </div>
                   <button onClick={() => handleUpdateAppConfig('isMaintenance', !appConfig.isMaintenance)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${appConfig.isMaintenance ? 'bg-red-600' : 'bg-gray-600'}`}>
                       <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${appConfig.isMaintenance ? 'translate-x-6' : 'translate-x-1'}`}/>
                   </button>
               </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div>
                        <p className="text-sm font-bold text-white">One Account Per Device</p>
                        <p className={`text-xs font-bold ${appConfig.oneAccountPerDevice ? 'text-green-500' : 'text-gray-500'}`}>{appConfig.oneAccountPerDevice ? 'ACTIVE' : 'INACTIVE'}</p>
                    </div>
                    <button onClick={() => handleUpdateAppConfig('oneAccountPerDevice', !appConfig.oneAccountPerDevice)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${appConfig.oneAccountPerDevice ? 'bg-green-600' : 'bg-gray-600'}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${appConfig.oneAccountPerDevice ? 'translate-x-6' : 'translate-x-1'}`}/>
                    </button>
                </div>
               <textarea 
                   value={appConfig.maintenanceMessage} 
                   onChange={e => handleUpdateAppConfig('maintenanceMessage', e.target.value)} 
                   className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-sm font-bold text-white min-h-[100px] focus:border-red-500 transition-all outline-none shadow-inner" 
                   placeholder="Maintenance message for users..." 
               />
               <button onClick={() => notify('System settings updated!')} className="w-full py-5 bg-red-600 text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95">Save System Settings</button>
            </div>

            {hasPermission('canManageStaff') && (
              <div className="glass p-10 rounded-[3.5rem] space-y-8 shadow-2xl border border-white/5 bg-[#0a0a0a]">
                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg"><UserRoundCog size={24}/></div>
                      <h3 className="font-black text-xl uppercase text-white tracking-tighter">Staff Management</h3>
                    </div>
                    <button onClick={() => { setEditingStaff({ permissions: defaultPermissions }); setShowStaffModal(true); }} className="px-4 py-2 bg-purple-600/20 text-purple-400 text-[10px] font-black uppercase rounded-xl border border-purple-500/30">New Admin</button>
                </div>
                <div className="space-y-4">
                  {users.filter(u => u.isAdmin).map(user => (
                    <div key={user.id} className="bg-white/5 p-4 rounded-2xl flex justify-between items-center">
                      <div>
                        <p className="font-bold text-white uppercase text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEditStaff(user)} className="p-3 bg-yellow-500/10 text-yellow-500 rounded-lg"><Edit3 size={16}/></button>
                        <button onClick={() => handleRevokeAdmin(user.id)} className="p-3 bg-red-500/10 text-red-500 rounded-lg"><UserMinus size={16}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {rosterMatchId && rosterMatch && (
        <div className="fixed inset-0 bg-black/98 z-[210] flex items-center justify-center p-6 backdrop-blur-3xl overflow-y-auto custom-scroll">
           <div className="bg-[#121212]/90 w-full max-w-sm rounded-[3.5rem] p-8 space-y-12 animate-in zoom-in-95 border border-white/5 shadow-2xl relative">
              <div className="flex justify-between items-start">
                <div>
                   <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-none">BATTLE ROSTER</h2>
                   <p className="text-[11px] font-black text-[var(--primary)] uppercase tracking-widest mt-2 flex items-center gap-1">
                      {rosterMatch.title} <Zap size={14} fill="currentColor" />
                   </p>
                </div>
                <button onClick={() => setRosterMatchId(null)} className="w-12 h-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white/60 hover:text-white active:scale-90 transition-all shadow-xl"><X size={28} /></button>
              </div>
              <div className="h-px bg-white/5 w-full opacity-20"></div>
              <div className="space-y-8 pb-8">
                 {(!rosterMatch.registrations || rosterMatch.registrations.length === 0) ? (
                    <div className="py-20 text-center opacity-20 font-black uppercase text-[10px] tracking-[0.4em]">Battle Ground Empty</div>
                 ) : (
                    rosterMatch.registrations.map((reg, i) => (
                       <div key={i} className="bg-[#1a1a1a]/80 p-8 rounded-[3.5rem] relative shadow-2xl border border-white/5">
                          <div className="flex justify-between items-center mb-6">
                             <h4 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{reg.ignName}</h4>
                             <div className="bg-[var(--primary)] px-6 py-2.5 rounded-2xl shadow-xl shadow-[var(--primary)]/30">
                                <span className="text-[10px] font-black text-white uppercase tracking-widest">SLOT {reg.slotNumber}</span>
                             </div>
                          </div>
                          <div className="bg-black/50 p-6 rounded-[2.5rem] space-y-4 border border-white/5">
                             <div className="flex items-center gap-4"><Fingerprint className="text-[var(--primary)]" size={18} /><div className="flex gap-2"><span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">GAME UID:</span><span className="text-[10px] font-black text-white uppercase tracking-tighter">{reg.ignUid}</span></div></div>
                             <div className="flex items-center gap-4"><Mail className="text-[var(--primary)]" size={18} /><div className="flex gap-2"><span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">EMAIL:</span><span className="text-[10px] font-black text-white uppercase tracking-tighter">{reg.email}</span></div></div>
                             <div className="flex items-center gap-4"><Smartphone className="text-[var(--primary)]" size={18} /><div className="flex gap-2"><span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">REG NO:</span><span className="text-[10px] font-black text-white uppercase tracking-tighter">{reg.phone}</span></div></div>
                             <div className="flex items-center gap-4"><MessageSquare className="text-[var(--primary)]" size={18} /><div className="flex gap-2"><span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">WTSP NO:</span><span className="text-[10px] font-black text-white uppercase tracking-tighter">{reg.whatsappNumber}</span></div></div>
                          </div>
                       </div>
                    ))
                 )}
              </div>
           </div>
        </div>
      )}

      {resultMatchId && resultMatch && (
        <div className="fixed inset-0 bg-black/95 z-[230] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3.5rem] p-10 space-y-8 animate-in zoom-in-95 border border-white/10 shadow-2xl bg-[#0a0a0a] max-h-[90vh] overflow-y-auto custom-scroll">
              <div className="flex justify-between items-center border-b border-white/5 pb-6">
                <div><h3 className="text-white text-2xl font-black uppercase tracking-tighter">Manage Result</h3><p className="text-[10px] text-gray-500 uppercase font-black mt-1">Battle: {resultMatch.title}</p></div>
                <button onClick={() => { setResultMatchId(null); setEditingResult(null); }} className="p-2 text-gray-500"><X size={28}/></button>
              </div>
              
              <div className="space-y-6">
                 <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Participant Soldier</label>
                    <select 
                      disabled={!!editingResult}
                      className={`w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white focus:outline-none focus:border-[var(--primary)] appearance-none shadow-inner ${!!editingResult ? 'opacity-50' : ''}`} 
                      value={newResult.userId} 
                      onChange={e => setNewResult({...newResult, userId: e.target.value})}
                    >
                       <option value="" className="bg-black">Choose a fighter...</option>
                       {resultMatch.registrations?.map(r => (
                          <option key={r.userId} value={r.userId} className="bg-black">{r.ignName} (Slot: {r.slotNumber})</option>
                       ))}
                    </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <AInput label="Rank Pos" type="number" value={newResult.rank} onChange={v => setNewResult({...newResult, rank: Number(v)})} icon={<Medal size={12}/>}/>
                    <AInput label="Kill Count" type="number" value={newResult.kills} onChange={v => setNewResult({...newResult, kills: Number(v)})} icon={<Target size={12}/>}/>
                 </div>
                 <AInput label="Prize Diamonds 💎" type="number" value={newResult.prize} onChange={v => setNewResult({...newResult, prize: Number(v)})} icon={<DollarSign size={12}/>}/>
                 <div className="flex items-center gap-3">
                   {editingResult && (
                      <button onClick={() => { setEditingResult(null); setNewResult({ userId: '', rank: 1, kills: 0, prize: 0 }); }} className="w-full py-5 glass text-white rounded-[2rem] font-black uppercase active:scale-95 text-xs">Cancel Edit</button>
                   )}
                   <button onClick={handleAddOrUpdateMatchResult} className="w-full py-5 bg-green-600 text-white rounded-[2rem] font-black uppercase shadow-xl active:scale-95 text-xs">
                       {editingResult ? 'Update Result' : 'Finalize & Pay'}
                   </button>
                 </div>
              </div>

              <div className="space-y-4 pt-8 border-t border-white/5">
                 <div className="flex items-center justify-between px-1">
                    <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Winners Ledger</h4>
                    <p className="text-[8px] font-black text-gray-500 uppercase">(Click to Edit)</p>
                 </div>
                 {resultMatch.results && resultMatch.results.length > 0 ? (
                    <div className="space-y-3">
                       {[...resultMatch.results].sort((a,b) => a.rank - b.rank).map(res => {
                          const registration = resultMatch.registrations?.find(r => r.userId === res.userId);
                          const slotNum = registration ? registration.slotNumber : '??';
                          return (
                          <div key={res.userId} className="flex justify-between items-center glass p-5 rounded-[2rem] group transition-all">
                             <div onClick={() => { setEditingResult(res); setNewResult(res); }} className="flex-1 cursor-pointer">
                                <p className="text-xs font-black text-white uppercase">{res.userName}</p>
                                <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">Rank {res.rank} • Slot {slotNum} • {res.kills} Kills</p>
                             </div>
                             <div className="flex items-center gap-2">
                                <span className="text-sm font-black text-green-500">+💎{res.prize}</span>
                                <button 
                                    onClick={() => handleDeleteMatchResult(res.userId)}
                                    className="p-2.5 bg-red-600/10 text-red-500 rounded-xl active:scale-90 opacity-50 group-hover:opacity-100 transition-opacity"
                                    title="Delete Result & Cut Prize"
                                >
                                    <Trash2 size={14}/>
                                </button>
                             </div>
                          </div>
                       )})}
                    </div>
                 ) : (
                    <p className="text-[9px] text-gray-700 font-black uppercase text-center py-4">No results published yet.</p>
                 )}
              </div>
           </div>
        </div>
      )}

      {editingUser && (
         <div className="fixed inset-0 bg-black/98 z-[220] flex flex-col items-center justify-start backdrop-blur-3xl overflow-y-auto custom-scroll pt-4 pb-24">
            <div className="glass w-full max-w-sm rounded-[3.5rem] p-8 space-y-10 animate-in slide-in-from-bottom-12 my-8 border border-white/10 shadow-2xl bg-[#0a0a0a]">
               <div className="flex justify-between items-center border-b border-white/5 pb-8">
                 <div className="text-left flex items-center gap-4">
                    <div className="w-12 h-12 bg-[var(--primary)]/20 text-[var(--primary)] rounded-[1.5rem] flex items-center justify-center shadow-lg"><UserCog size={28}/></div>
                    <div><h4 className="font-black text-2xl uppercase text-white tracking-tighter leading-none">MASTER SYNC</h4><p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">UUID: {editingUser.id}</p></div>
                 </div>
                 <button onClick={() => setEditingUser(null)} className="p-3 bg-red-600/10 text-red-500 rounded-2xl active:scale-90"><XCircle size={32} /></button>
               </div>
               <div className="space-y-10">
                 <div className="space-y-5 bg-white/5 p-8 rounded-[3rem] border border-white/5 shadow-inner">
                    <p className="text-[10px] font-black text-[var(--primary)] uppercase tracking-widest flex items-center gap-2 px-2">Identity Sync</p>
                    <AInput label="Name" value={editFormData.name} onChange={v => setEditFormData({...editFormData, name: v})} icon={<UserCircle size={12}/>}/>
                    <AInput label="Email" value={editFormData.email} onChange={v => setEditFormData({...editFormData, email: v})} icon={<Mail size={12}/>}/>
                    <AInput label="Phone" value={editFormData.phone} onChange={v => setEditFormData({...editFormData, phone: v})} icon={<Phone size={12}/>}/>
                    <AInput label="Access Key" value={editFormData.password} onChange={v => setEditFormData({...editFormData, password: v})} icon={<Lock size={12}/>}/>
                 </div>

                 <div className="space-y-5 bg-white/5 p-8 rounded-[3rem] border border-white/5 shadow-lg">
                    <p className="text-[10px] font-black text-green-500 uppercase tracking-widest flex items-center gap-2 px-2">Account Ledger</p>
                    <div className="grid grid-cols-2 gap-4">
                      <AInput label="Deposit" type="number" value={editFormData.dep} onChange={v => setEditFormData({...editFormData, dep: Number(v)})} icon={<Wallet size={12}/>}/>
                      <AInput label="Winning" type="number" value={editFormData.win} onChange={v => setEditFormData({...editFormData, win: Number(v)})} icon={<Trophy size={12}/>}/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <AInput label="Kills" type="number" value={editFormData.kills} onChange={v => setEditFormData({...editFormData, kills: Number(v)})} icon={<Target size={12}/>}/>
                      <AInput label="Matches Played" type="number" value={editFormData.matches} onChange={v => setEditFormData({...editFormData, matches: Number(v)})} icon={<Gamepad2 size={12}/>}/>
                    </div>
                    <AInput label="Total Career Winnings" type="number" value={editFormData.totalWin} onChange={v => setEditFormData({...editFormData, totalWin: Number(v)})} icon={<DollarSign size={12}/>}/>
                 </div>

                 <div className="space-y-5 bg-white/5 p-8 rounded-[3rem] border border-white/5 shadow-inner">
                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-2 px-2">Access Control</p>
                    <div className="flex items-center justify-between p-4 bg-black/30 rounded-2xl">
                        <div>
                            <p className="text-sm font-bold text-white">Account Blocked</p>
                            <p className={`text-xs font-bold ${editFormData.isBlocked ? 'text-red-500' : 'text-green-500'}`}>{editFormData.isBlocked ? 'BANNED' : 'ACTIVE'}</p>
                        </div>
                        <button onClick={() => setEditFormData({...editFormData, isBlocked: !editFormData.isBlocked})} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${editFormData.isBlocked ? 'bg-red-600' : 'bg-gray-600'}`}>
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${editFormData.isBlocked ? 'translate-x-6' : 'translate-x-1'}`}/>
                        </button>
                    </div>
                    {editFormData.isBlocked && (
                      <div className="space-y-1">
                        <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest flex items-center gap-2"><MessageSquare size={12}/> Ban Reason</label>
                        <textarea
                          value={editFormData.banReason}
                          onChange={e => setEditFormData({...editFormData, banReason: e.target.value})}
                          placeholder="Reason for blocking this account..."
                          className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-xs font-bold focus:outline-none focus:border-red-500 text-white placeholder:text-gray-700 min-h-[80px]"
                        />
                      </div>
                    )}
                 </div>
               </div>
               <div className="grid grid-cols-2 gap-4 pt-10 sticky bottom-0 bg-[#0a0a0a] pb-6">
                  <button onClick={() => setEditingUser(null)} className="py-6 glass text-white rounded-[2rem] font-black uppercase text-xs active:scale-95 transition-all">Discard</button>
                  <button onClick={() => { 
                    setUsers(prev => prev.map(u => u.id === editingUser.id ? { 
                        ...u, 
                        name: editFormData.name, 
                        email: editFormData.email, 
                        phone: editFormData.phone, 
                        password: editFormData.password, 
                        depositBalance: editFormData.dep, 
                        winningBalance: editFormData.win, 
                        totalWinnings: editFormData.totalWin, 
                        kills: editFormData.kills, 
                        matchesPlayed: editFormData.matches,
                        isBlocked: editFormData.isBlocked,
                        banReason: editFormData.isBlocked ? editFormData.banReason : ''
                    } : u)); 
                    setEditingUser(null); 
                    notify('Agent Data Re-Synced!'); 
                  }} className="py-6 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase text-xs shadow-xl active:scale-95 transition-all">Force Sync</button>
               </div>
            </div>
         </div>
      )}

      {showPicker && (
        <div className="fixed inset-0 bg-black/80 z-[300] flex items-center justify-center p-6 backdrop-blur-sm">
            <div className="bg-[#eaf0ea] w-full max-w-sm rounded-3xl p-6 space-y-4 text-black animate-in zoom-in-95">
                <h3 className="text-xl font-bold text-gray-900">Set date and time</h3>
                
                <div className="relative h-48 py-4">
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-12 border-y border-gray-300"></div>
                    <div className="flex justify-around items-center h-full">
                        <PickerColumn items={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']} value={pickerValue.month} onChange={v => setPickerValue({...pickerValue, month: v})} />
                        <PickerColumn items={Array.from({length: 31}, (_, i) => i + 1)} value={pickerValue.day} onChange={v => setPickerValue({...pickerValue, day: Number(v)})} />
                        <PickerColumn items={[2024, 2025, 2026, 2027]} value={pickerValue.year} onChange={v => setPickerValue({...pickerValue, year: Number(v)})} />
                    </div>
                </div>

                <div className="relative h-48 py-4">
                    <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-12 border-y border-gray-300"></div>
                    <div className="flex justify-around items-center h-full">
                        <PickerColumn items={Array.from({length: 12}, (_, i) => i + 1)} value={pickerValue.hour} onChange={v => setPickerValue({...pickerValue, hour: Number(v)})} />
                        <span className="text-2xl font-semibold text-gray-400">:</span>
                        <PickerColumn items={Array.from({length: 60}, (_, i) => String(i).padStart(2, '0'))} value={pickerValue.minute} onChange={v => setPickerValue({...pickerValue, minute: v})} />
                        <PickerColumn items={['AM', 'PM']} value={pickerValue.period} onChange={v => setPickerValue({...pickerValue, period: v})} />
                    </div>
                </div>

                <div className="flex justify-end items-center gap-6 pt-2">
                    <button onClick={handleClearDate} className="font-bold text-green-700 hover:bg-black/10 px-4 py-2 rounded-lg">Clear</button>
                    <button onClick={() => setShowPicker(false)} className="font-bold text-green-700 hover:bg-black/10 px-4 py-2 rounded-lg">Cancel</button>
                    <button onClick={handleConfirmDate} className="font-bold text-green-700 hover:bg-black/10 px-4 py-2 rounded-lg">Set</button>
                </div>
            </div>
        </div>
      )}
      
      {editingTx && (
        <div className="fixed inset-0 bg-black/95 z-[240] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3.5rem] p-10 space-y-8 animate-in zoom-in-95 border border-white/10 shadow-2xl bg-[#0a0a0a] max-h-[90vh] overflow-y-auto custom-scroll">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">Edit Transaction</h3>
                <button onClick={() => setEditingTx(null)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>
              <div className="space-y-4">
                  <AInput label="Amount" type="number" value={editingTxData.amount} onChange={v => setEditingTxData({...editingTxData, amount: Number(v)})} />
                  <AInput label="Details/Memo" value={editingTxData.details} onChange={v => setEditingTxData({...editingTxData, details: v})} />
                  <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Status</label>
                      <select value={editingTxData.status} onChange={e => setEditingTxData({...editingTxData, status: e.target.value as any})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-bold text-white focus:outline-none focus:border-[var(--primary)] appearance-none shadow-inner">
                          <option value="Success" className="bg-black">Success</option>
                          <option value="Pending" className="bg-black">Pending</option>
                          <option value="Rejected" className="bg-black">Rejected</option>
                      </select>
                  </div>
              </div>
              <div className="flex gap-4 pt-4">
                 <button onClick={() => setEditingTx(null)} className="w-full py-4 glass text-white font-black uppercase text-xs rounded-2xl">Cancel</button>
                 <button onClick={handleSaveTx} className="w-full py-4 bg-[var(--primary)] text-white font-black uppercase text-xs rounded-2xl">Save</button>
              </div>
           </div>
        </div>
      )}

      {showStaffModal && editingStaff && (
        <div className="fixed inset-0 bg-black/95 z-[240] flex items-center justify-center p-6 backdrop-blur-2xl">
          <div className="glass w-full max-w-md rounded-[3.5rem] p-10 space-y-8 animate-in zoom-in-95 border border-white/10 shadow-2xl bg-[#0a0a0a] max-h-[90vh] overflow-y-auto custom-scroll">
            <h3 className="text-white text-2xl font-black uppercase tracking-tighter">{editingStaff.id ? 'Edit Staff Permissions' : 'Create New Admin'}</h3>
            <div className="space-y-4">
              {!editingStaff.id && (
                <>
                  <AInput label="Name" value={editingStaff.name || ''} onChange={v => setEditingStaff({...editingStaff, name: v})} />
                  <AInput label="Email" value={editingStaff.email || ''} onChange={v => setEditingStaff({...editingStaff, email: v})} />
                  <AInput label="Password" value={editingStaff.password || ''} onChange={v => setEditingStaff({...editingStaff, password: v})} />
                </>
              )}
              <div className="space-y-2 pt-4">
                <label className="text-[10px] font-black uppercase text-gray-500 ml-4 tracking-widest">Permissions</label>
                <div className="grid grid-cols-2 gap-3 bg-white/5 p-4 rounded-3xl">
                  {Object.keys(defaultPermissions).map(key => (
                    <label key={key} className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                      <input 
                        type="checkbox"
                        className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-[var(--primary)] focus:ring-[var(--primary)]"
                        checked={editingStaff.permissions[key as keyof AdminPermissions]}
                        onChange={e => setEditingStaff({
                          ...editingStaff,
                          permissions: {
                            ...editingStaff.permissions,
                            [key]: e.target.checked
                          }
                        })}
                      />
                      <span className="text-xs font-bold text-white capitalize">{key.replace('canManage', '')}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-6">
              <button onClick={() => setShowStaffModal(false)} className="w-full py-4 glass text-white font-black uppercase text-xs rounded-2xl">Cancel</button>
              <button onClick={handleSaveStaff} className="w-full py-4 bg-[var(--primary)] text-white font-black uppercase text-xs rounded-2xl">Save</button>
            </div>
          </div>
        </div>
      )}

      {editingCategory && (
        <div className="fixed inset-0 bg-black/95 z-[240] flex items-center justify-center p-6 backdrop-blur-2xl">
           <div className="glass w-full max-w-sm rounded-[3.5rem] p-10 space-y-8 animate-in zoom-in-95 border border-white/10 shadow-2xl bg-[#0a0a0a]">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h3 className="text-white text-xl font-black uppercase tracking-tighter">Edit Category</h3>
                <button onClick={() => setEditingCategory(null)} className="p-2 text-gray-500 hover:text-white"><X size={24}/></button>
              </div>
              <div className="space-y-4">
                  <AInput label="Category Name" value={editingCategoryData.name} onChange={v => setEditingCategoryData({...editingCategoryData, name: v})} icon={<Edit3 size={14}/>} />
                  <AInput label="Category Image URL" value={editingCategoryData.imageUrl} onChange={v => setEditingCategoryData({...editingCategoryData, imageUrl: v})} icon={<ImageIcon size={14}/>} />
              </div>
              <div className="flex gap-4 pt-4">
                 <button onClick={() => setEditingCategory(null)} className="w-full py-4 glass text-white font-black uppercase text-xs rounded-2xl">Cancel</button>
                 <button onClick={handleSaveCategory} className="w-full py-4 bg-[var(--primary)] text-white font-black uppercase text-xs rounded-2xl">Save Changes</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};