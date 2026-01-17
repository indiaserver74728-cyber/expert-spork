
import React, { useState, useEffect } from 'react';
import { User, Transaction, AppConfig } from '../types';
import { History, RefreshCw, Share2, Wallet, ChevronRight, MessageCircle, Ticket, CreditCard, Send, Smartphone, Search, CheckCircle2, DollarSign, Trophy, Medal, Zap, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

interface WalletViewProps {
  user: User;
  users: User[];
  transactions: Transaction[];
  appConfig: AppConfig;
  onDeposit: (amount: number, voucherCode: string) => void;
  onWithdraw: (amount: number, method: string, accountNum: string, accountName: string) => void;
  onConvert: (amount: number) => void;
  onShare: (amount: number, email: string) => void;
  notify: (message: string, type?: 'success' | 'error') => void;
}

const getPaymentMethodColorClass = (methodName: string) => {
  const lowerCaseName = methodName.toLowerCase();
  if (lowerCaseName.includes('easypaisa')) {
    return 'text-green-700';
  }
  if (lowerCaseName.includes('jazzcash')) {
    return 'text-red-700';
  }
  if (lowerCaseName.includes('sadapay')) {
    return 'text-sky-500';
  }
  if (lowerCaseName.includes('nayapay')) {
    return 'text-orange-600';
  }
  return 'text-black';
};


const WalletView: React.FC<WalletViewProps> = ({ user, users, transactions, appConfig, onDeposit, onWithdraw, onConvert, onShare, notify }) => {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'history' | 'share'>('deposit');
  const [voucherCode, setVoucherCode] = useState('');
  
  const enabledMethods = appConfig.paymentMethods.filter(m => m.isEnabled);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState(enabledMethods.length > 0 ? enabledMethods[0].name : '');
  
  const [accNum, setAccNum] = useState('');
  const [accName, setAccName] = useState('');
  const [shareAmount, setShareAmount] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [recipientUser, setRecipientUser] = useState<User | null>(null);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'transactions' | 'withdrawal' | 'winnings'>('all');

  useEffect(() => {
    const found = users.find(u => u.email.toLowerCase() === recipientEmail.trim().toLowerCase());
    setRecipientUser(found && found.id !== user.id ? found : null);
  }, [recipientEmail, users, user.id]);

  const userTransactions = transactions.filter(t => t.userId === user.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleWithdrawalSubmit = () => {
    if (!withdrawAmount || !accNum || !accName || !withdrawMethod) {
      return notify('Please fill all withdrawal details.', 'error');
    }
    onWithdraw(Number(withdrawAmount), withdrawMethod, accNum, accName);
    setWithdrawAmount('');
    setAccNum('');
    setAccName('');
  };

  const filteredHistory = userTransactions.filter(tx => {
      const detailsLower = tx.details?.toLowerCase() || '';
      
      const isWinningsRelated = detailsLower.includes('prize') || detailsLower.includes('result correction') || detailsLower.includes('result reversal') || detailsLower.includes('reverse diamond');
      const isCashOut = tx.type === 'Withdraw' && detailsLower.includes('withdraw via');
      
      const isVoucher = detailsLower.includes('voucher');
      const isMatchFee = detailsLower.includes('joined:');
      const isShare = detailsLower.includes('sent to') || detailsLower.includes('received from');

      switch (historyFilter) {
          case 'winnings':
              return isWinningsRelated;
          case 'withdrawal':
              return isCashOut;
          case 'transactions':
              return isVoucher || isMatchFee || isShare;
          case 'all':
          default:
              return true;
      }
  });


  return (
    <div className="flex flex-col min-h-full page-enter">
      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#050505] rounded-[2.5rem] p-8 border border-white/10 shadow-2xl relative overflow-hidden ring-1 ring-white/5">
           <div className="absolute -right-12 -top-12 w-48 h-48 bg-[var(--primary)]/10 rounded-full blur-3xl"></div>
           <div className="flex justify-between items-center relative z-10">
              <div>
                 <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-1">Elite Account</p>
                 <p className="text-5xl font-black text-white tracking-tighter">💎 {user.depositBalance + user.winningBalance}</p>
              </div>
              <div className="w-14 h-14 bg-[var(--primary)]/10 text-[var(--primary)] rounded-2xl flex items-center justify-center border border-[var(--primary)]/20"><Wallet size={28} /></div>
           </div>
           <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 relative z-10">
              <div className="glass p-4 rounded-3xl">
                 <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Play Chips</p>
                 <p className="text-lg font-black text-green-500">💎 {user.depositBalance}</p>
              </div>
              <div className="glass p-4 rounded-3xl">
                 <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Winning Bal</p>
                 <p className="text-lg font-black text-yellow-500">💎 {user.winningBalance}</p>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <ActionBtn active={activeTab === 'deposit'} icon={<Ticket size={18} />} label="Vouchers" onClick={() => setActiveTab('deposit')} />
          <ActionBtn active={activeTab === 'withdraw'} icon={<CreditCard size={18} />} label="Withdraw" onClick={() => setActiveTab('withdraw')} />
          <ActionBtn active={activeTab === 'share'} icon={<Send size={18} />} label="Transfer" onClick={() => setActiveTab('share')} />
          <ActionBtn active={activeTab === 'history'} icon={<History size={18} />} label="Statement" onClick={() => setActiveTab('history')} />
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[3.5rem] mt-4 min-h-[450px] shadow-2xl animate-in slide-in-from-bottom-12 duration-500 pb-32">
        {activeTab === 'deposit' && (
          <div className="p-10 space-y-8">
            <div className="text-center space-y-2">
               <h3 className="text-black text-3xl font-black uppercase tracking-tighter">RECHARGE WALLET</h3>
               <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Enter Elite Coupon to claim rewards</p>
            </div>
            <div className="space-y-4">
               <input 
                type="text" 
                value={voucherCode} 
                onChange={e => setVoucherCode(e.target.value.toUpperCase())} 
                placeholder="SJB-XXXX-XXXX" 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-[2rem] py-5 px-6 text-center text-2xl font-black text-black focus:outline-none focus:border-[var(--primary)] transition-all placeholder:text-gray-200"
               />
               <button 
                onClick={() => { onDeposit(0, voucherCode); setVoucherCode(''); }}
                className="w-full py-5 bg-[var(--primary)] text-white rounded-[2rem] font-black uppercase shadow-xl shadow-[var(--primary)]/30 btn-active"
               >
                Claim Diamonds
               </button>
            </div>
          </div>
        )}

        {activeTab === 'withdraw' && (
          <div className="p-10 space-y-6">
             <div className="text-center">
                <h3 className="text-black text-3xl font-black uppercase tracking-tighter">CASH OUT</h3>
                <p className="text-[10px] text-[var(--primary)] font-black uppercase tracking-widest mt-1">Winning Balance: 💎 {user.winningBalance}</p>
             </div>
             {enabledMethods.length > 0 ? (
                <>
                    <div className="flex bg-gray-100 p-1.5 rounded-3xl gap-2">
                        {enabledMethods.map(method => {
                            const activeColorClass = getPaymentMethodColorClass(method.name);
                            return (
                                 <button 
                                    key={method.id} 
                                    onClick={() => setWithdrawMethod(method.name)} 
                                    className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase transition-all ${
                                        withdrawMethod === method.name 
                                        ? `bg-white ${activeColorClass} shadow-md` 
                                        : 'text-gray-400'
                                    }`}
                                >
                                    {method.name}
                                </button>
                            );
                        })}
                    </div>
                    <div className="space-y-4">
                        <WInput label="Account ID" type="tel" value={accNum} onChange={setAccNum} placeholder="03XXXXXXXXX" />
                        <WInput label="Account Holder" value={accName} onChange={setAccName} placeholder="Name" />
                        <WInput label="Diamonds" type="number" value={withdrawAmount} onChange={setWithdrawAmount} placeholder="Amount" />
                        <button onClick={handleWithdrawalSubmit} className="w-full py-5 bg-black text-white rounded-[2rem] font-black uppercase shadow-lg btn-active mt-4">Confirm Cashout</button>
                    </div>
                </>
             ) : (
                <div className="py-10 text-center text-gray-400 font-bold text-sm">Withdrawals are currently disabled.</div>
             )}
          </div>
        )}

        {activeTab === 'share' && (
          <div className="p-10 space-y-6">
             <div className="text-center">
                <h3 className="text-black text-3xl font-black uppercase tracking-tighter">FRIEND GIFT</h3>
                <p className="text-[10px] text-purple-500 font-black uppercase tracking-widest mt-1">Send Winning Coins to friends</p>
             </div>
             <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input 
                    type="email" 
                    value={recipientEmail} 
                    onChange={e => setRecipientEmail(e.target.value)}
                    placeholder="Friend's Registered Email" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-[2rem] py-5 pl-14 pr-6 font-bold text-black focus:outline-none focus:border-purple-500 transition-all placeholder:text-gray-300"
                  />
                </div>
                {recipientUser ? (
                  <div className="bg-purple-50 border border-purple-100 rounded-[2rem] p-5 flex items-center justify-between animate-in zoom-in-95">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-purple-600/20">{recipientUser.name[0]}</div>
                      <div>
                        <p className="text-[10px] font-black text-purple-600 uppercase">Elite User Found</p>
                        <p className="text-base font-black text-black uppercase">{recipientUser.name}</p>
                      </div>
                    </div>
                    <CheckCircle2 className="text-green-500" size={24} />
                  </div>
                ) : recipientEmail && (
                  <p className="text-[10px] text-red-500 font-black uppercase text-center px-4">Recipient not identified.</p>
                )}
                <WInput label="Diamond Amount" type="number" value={shareAmount} onChange={setShareAmount} placeholder="💎 0.00" />
                <button 
                  disabled={!recipientUser}
                  onClick={() => { onShare(Number(shareAmount), recipientEmail); setShareAmount(''); setRecipientEmail(''); }}
                  className={`w-full py-5 rounded-[2rem] font-black uppercase shadow-xl transition-all ${recipientUser ? 'bg-purple-600 text-white shadow-purple-600/30 btn-active' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
                >
                  Confirm Transfer
                </button>
             </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-8 space-y-4">
            <h3 className="text-black text-2xl font-black uppercase text-center tracking-tighter">ACCOUNT STATEMENT</h3>
            
            <div className="flex bg-gray-100 p-1.5 rounded-3xl gap-2 text-[10px] font-black uppercase">
                <button onClick={() => setHistoryFilter('all')} className={`flex-1 py-3 rounded-2xl transition-all ${historyFilter === 'all' ? 'bg-white text-black shadow-md' : 'text-gray-400'}`}>All</button>
                <button onClick={() => setHistoryFilter('transactions')} className={`flex-1 py-3 rounded-2xl transition-all ${historyFilter === 'transactions' ? 'bg-white text-green-600 shadow-md' : 'text-gray-400'}`}>Transactions</button>
                <button onClick={() => setHistoryFilter('withdrawal')} className={`flex-1 py-3 rounded-2xl transition-all ${historyFilter === 'withdrawal' ? 'bg-white text-red-600 shadow-md' : 'text-gray-400'}`}>Withdrawal</button>
                <button onClick={() => setHistoryFilter('winnings')} className={`flex-1 py-3 rounded-2xl transition-all ${historyFilter === 'winnings' ? 'bg-white text-yellow-500 shadow-md' : 'text-gray-400'}`}>Winnings</button>
            </div>

            {filteredHistory.length === 0 ? (
              <div className="py-20 text-center opacity-20 flex flex-col items-center gap-4">
                <History size={64} className="text-black" />
                <p className="text-black font-black uppercase text-xs">No records found for this category</p>
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto pr-2 custom-scroll max-h-[550px] pb-24">
                {filteredHistory.map(tx => {
                  const detailsLower = tx.details?.toLowerCase() || '';
                  const isPositive = tx.type === 'Deposit';

                  let label = tx.type.toUpperCase();
                  if (detailsLower.includes('prize')) label = 'WINNING AWARD';
                  else if (detailsLower.includes('result correction')) label = 'RESULT CORRECTION';
                  else if (detailsLower.includes('result reversal')) label = 'RESULT REVERSAL';
                  else if (detailsLower.includes('reverse diamond')) label = 'REVERSE DIAMOND';
                  else if (detailsLower.includes('joined:')) label = 'MATCH ENTRY FEE';
                  else if (detailsLower.includes('voucher')) label = 'VOUCHER CLAIM';
                  else if (detailsLower.includes('received from')) label = 'BALANCE RECEIVED';
                  else if (detailsLower.includes('sent to')) label = 'BALANCE TRANSFERRED';
                  else if (tx.type === 'Withdraw' && detailsLower.includes('withdraw via')) label = 'CASH OUT REQUEST';

                  return (
                    <div key={tx.id} className="bg-white rounded-3xl p-4 shadow-md border border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {isPositive ? <ArrowDownCircle size={20} /> : <ArrowUpCircle size={20} />}
                        </div>
                        <div>
                          <p className="font-black text-xs uppercase text-black">{label}</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase">
                            {tx.details?.replace(/prize:|result correction:|result reversal:|joined:/i, '').trim() || tx.paymentMethod || 'Wallet Update'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center justify-end gap-1 font-black text-black text-sm">
                          {isPositive ? '+' : '-'} 💎 {tx.amount}
                        </div>
                        <p className="text-[9px] text-gray-400 font-semibold mt-0.5">
                           {new Date(tx.date).toLocaleDateString([], { month: 'numeric', day: 'numeric', year: '2-digit' })}, {new Date(tx.date).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })}
                        </p>
                        <p className={`text-[9px] font-black uppercase mt-0.5 ${tx.status === 'Success' ? 'text-green-500' : tx.status === 'Pending' ? 'text-yellow-500' : 'text-red-500'}`}>
                          {tx.status}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ActionBtn = ({ icon, label, onClick, active }: any) => (
  <button onClick={onClick} className={`w-full py-3 rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2 transition-all btn-active ${active ? 'bg-[var(--primary)] text-white shadow-xl shadow-[var(--primary)]/30' : 'bg-[#1a1a1a] text-gray-400'}`}>
    {icon}
    <span>{label}</span>
  </button>
);

const WInput = ({ label, value, onChange, placeholder, type = 'text' }: any) => (
  <div className="space-y-1">
     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{label}</label>
     <input 
      type={type}
      inputMode={type === 'number' ? 'decimal' : type === 'tel' ? 'tel' : 'text'}
      value={value} 
      onChange={e => onChange(e.target.value)} 
      placeholder={placeholder} 
      className="w-full bg-gray-50 border-2 border-gray-100 rounded-[2rem] px-8 py-4 text-black font-bold focus:outline-none focus:border-[var(--primary)] transition-all placeholder:text-gray-200" 
    />
  </div>
);

export default WalletView;
