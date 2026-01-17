
import React, { useState } from 'react';
import { Lock, ShieldAlert, Mail, ChevronLeft, LogIn } from 'lucide-react';

interface AdminAuthProps {
  onLogin: (email: string, pass: string, isAdmin: boolean) => void;
  onSwitchToUser: () => void;
}

const AdminAuth: React.FC<AdminAuthProps> = ({ onLogin, onSwitchToUser }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(formData.email, formData.password, true);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 max-w-md mx-auto page-enter">
      <div className="w-20 h-20 bg-red-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-red-600/20 border-4 border-red-600/20">
        <ShieldAlert size={40} className="text-white" />
      </div>
      
      <div className="w-full text-center mb-10">
        <h1 className="text-3xl font-black tracking-tight text-white uppercase">SJB COMMAND</h1>
        <p className="text-red-500 font-bold text-[10px] uppercase tracking-[0.3em] mt-1">
          System Access Point
        </p>
      </div>

      <div className="w-full glass border border-red-600/20 rounded-[2.5rem] p-10 space-y-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <Lock size={120} />
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" size={18} />
              <input 
                type="email" 
                placeholder="admin@sjb.com" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-red-600 text-white placeholder:text-gray-800"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-gray-500 ml-4 tracking-widest">Master Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600" size={18} />
              <input 
                type="password" 
                placeholder="•••••••• (min 8)" 
                required
                minLength={8}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-red-600 text-white placeholder:text-gray-800"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-red-600 hover:bg-red-500 text-white font-black uppercase rounded-2xl shadow-xl shadow-red-600/20 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <LogIn size={20} />
            Authorize Access
          </button>
        </form>
      </div>
      
      <button 
        onClick={onSwitchToUser}
        className="mt-12 flex items-center gap-2 text-gray-500 text-xs font-black uppercase tracking-widest hover:text-white transition-colors"
      >
        <ChevronLeft size={16} /> Return to Player Login
      </button>
    </div>
  );
};

export default AdminAuth;
