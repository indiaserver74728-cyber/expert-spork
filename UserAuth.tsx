
import React, { useState } from 'react';
import { LogIn, UserPlus, ShieldCheck, Mail, Lock, Phone, User as UserIcon } from 'lucide-react';

interface UserAuthProps {
  onLogin: (email: string, pass: string, isAdmin: boolean) => void;
  onSignup: (userData: any, referralCode?: string) => void;
  onSwitchToAdmin: () => void;
}

const UserAuth: React.FC<UserAuthProps> = ({ onLogin, onSignup, onSwitchToAdmin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '+92',
    password: '',
    referralCode: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      onLogin(formData.email, formData.password, false);
    } else {
      onSignup(formData, formData.referralCode);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 max-w-md mx-auto page-enter">
      <div className="w-20 h-20 bg-[var(--primary)] rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-[var(--primary)]/20 animate-bounce">
        <ShieldCheck size={40} className="text-white" />
      </div>
      
      <div className="w-full text-center mb-10">
        <h1 className="text-3xl font-black tracking-tight text-white uppercase">SJ BATTLE</h1>
        <p className="text-gray-500 font-bold text-sm uppercase tracking-widest mt-1">
          Elite Tournament Platform
        </p>
      </div>

      <div className="w-full bg-[#121212] border border-gray-800 rounded-3xl p-8 space-y-6 shadow-2xl">
        <div className="flex gap-6 border-b border-white/5 pb-4">
           <button 
             onClick={() => setIsLogin(true)}
             className={`text-sm font-black uppercase pb-1 border-b-2 transition-all ${isLogin ? 'text-[var(--primary)] border-[var(--primary)]' : 'text-gray-600 border-transparent'}`}
           >
             Login
           </button>
           <button 
             onClick={() => setIsLogin(false)}
             className={`text-sm font-black uppercase pb-1 border-b-2 transition-all ${!isLogin ? 'text-[var(--primary)] border-[var(--primary)]' : 'text-gray-600 border-transparent'}`}
           >
             Sign Up
           </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {!isLogin && (
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="tel" 
                inputMode="tel"
                placeholder="+923..." 
                required
                className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
                value={formData.phone}
                onChange={e => {
                  const value = e.target.value;
                  if (value.startsWith('+92')) {
                    const numericPart = value.substring(3).replace(/[^0-9]/g, '');
                    setFormData({...formData, phone: '+92' + numericPart });
                  } else {
                    setFormData({...formData, phone: '+92'});
                  }
                }}
              />
            </div>
          )}

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="password" 
              placeholder="Password (min 8 characters)" 
              required
              minLength={8}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          {!isLogin && (
            <div className="relative">
              <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                  type="text" 
                  placeholder="Referral Code (Optional)" 
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:outline-none focus:border-[var(--primary)] transition-colors"
                  value={formData.referralCode}
                  onChange={e => setFormData({...formData, referralCode: e.target.value})}
              />
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-4 bg-[var(--primary)] hover:opacity-90 text-white font-black uppercase rounded-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            {isLogin ? 'Start Battle' : 'Create Account'}
          </button>
        </form>
      </div>
      
      <button 
        onClick={onSwitchToAdmin}
        className="mt-8 text-gray-700 text-[10px] font-black uppercase tracking-[0.2em] border border-gray-900 px-6 py-2 rounded-full hover:bg-white/5 transition-all"
      >
        Authorized Personnel Only
      </button>
    </div>
  );
};

export default UserAuth;
