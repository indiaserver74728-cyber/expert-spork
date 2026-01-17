
import React, { useState, useEffect } from 'react';
import { Match, MatchType, MatchStatus, User } from '../types';
import { ChevronLeft, Zap, MapPin, Calendar, Clock, CheckCircle2, X, Smartphone, User as UserIcon, Fingerprint, Copy, Key, TimerOff, Trophy, Medal, FileText } from 'lucide-react';

const Timer = ({ startTime }: { startTime: string }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(startTime) - +new Date();
        if (difference <= 0) return null;
        
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        if (days > 0) return `${days}d ${hours}h left`;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    if (!timeLeft) {
        return <div className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase animate-pulse">LIVE</div>;
    }

    return (
        <div className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black px-3 py-1 rounded-md uppercase">
            {timeLeft}
        </div>
    );
};

interface MatchListProps {
  category: string;
  matches: Match[];
  user: User;
  onJoin: (matchId: string, details: { whatsapp: string, ignName: string, ignUid: string, slot: number }) => void;
  onBack: () => void;
  notify: (message: string, type?: 'success' | 'error') => void;
}

const MatchList: React.FC<MatchListProps> = ({ category, matches, user, onJoin, onBack, notify }) => {
  const [activeType, setActiveType] = useState<MatchType>(MatchType.SOLO);
  const [activeStatus, setActiveStatus] = useState<MatchStatus>(MatchStatus.UPCOMING);
  const [showRegForm, setShowRegForm] = useState<string | null>(null); // matchId
  const [showRulesModal, setShowRulesModal] = useState<Match | null>(null);
  const [regDetails, setRegDetails] = useState({ whatsapp: '', ignName: '', ignUid: '', slot: 0 });

  const filteredMatches = matches.filter(m => 
    m.category === category && 
    m.type === activeType && 
    m.status === activeStatus
  );

  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showRegForm) return;
    if (!regDetails.whatsapp || !regDetails.ignName || !regDetails.ignUid || regDetails.slot === 0) {
      notify('Please fill all details and select a slot', 'error');
      return;
    }
    onJoin(showRegForm, regDetails);
    setShowRegForm(null);
    setRegDetails({ whatsapp: '', ignName: '', ignUid: '', slot: 0 });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    notify('Copied to clipboard!');
  };

  const isTimedOut = (match: Match) => {
    return match.isManualTimeout === true;
  };

  return (
    <div className="flex flex-col min-h-full">
      <div className="sticky top-0 z-40 bg-black p-4 space-y-4 border-b border-white/5">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-white hover:bg-gray-800 rounded-full transition-colors flex-shrink-0">
            <ChevronLeft size={24} />
          </button>
          <div className="text-left">
            <h2 className="text-lg font-bold uppercase tracking-wide leading-tight">TOURNAMENTS</h2>
            <p className="text-xs text-gray-400 font-bold leading-tight">{category.replace(/_/g, ' ')}: {activeType}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {[MatchType.SOLO, MatchType.DUO, MatchType.SQUAD].map(type => (
              <button 
                key={type}
                onClick={() => setActiveType(type)}
                className={`py-2 rounded-lg text-sm font-bold transition-all ${activeType === type ? 'bg-[var(--primary)] text-white shadow-lg' : 'bg-gray-800 text-gray-400'}`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="flex justify-around border-b border-gray-800">
            {[MatchStatus.UPCOMING, MatchStatus.ONGOING, MatchStatus.RESULTS].map(status => (
              <button 
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`pb-2 px-2 text-sm font-bold uppercase relative transition-colors ${activeStatus === status ? 'text-[var(--primary)]' : 'text-gray-500'}`}
              >
                {status}
                {activeStatus === status && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)] rounded-full"></div>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {filteredMatches.length === 0 ? (
          <div className="py-20 text-center text-gray-500 font-bold italic flex flex-col items-center gap-4">
            <Zap size={48} className="text-gray-800" />
            Tournament Ground Empty.
          </div>
        ) : (
          filteredMatches.map(match => {
            const isJoined = user.joinedMatchIds.includes(match.id);
            const timedOut = isTimedOut(match);
            const isFull = match.filledSlots >= match.totalSlots;
            
            if (activeStatus === MatchStatus.RESULTS) {
              return (
                <div key={match.id} className="bg-[#121212] rounded-3xl overflow-hidden border border-gray-800 shadow-xl border-t-4 border-[var(--primary)] p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                     <div>
                        <h3 className="font-black text-white uppercase tracking-tighter text-base">{match.title}</h3>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{new Date(match.startTime).toLocaleDateString()} • {match.mapName}</p>
                     </div>
                     <Trophy className="text-[var(--primary)]" size={28} />
                  </div>

                  <div className="space-y-3">
                     <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Official Leaderboard</p>
                     {(!match.results || match.results.length === 0) ? (
                       <div className="py-8 text-center glass rounded-2xl opacity-20 text-[9px] font-black uppercase tracking-[0.3em]">Results Processing...</div>
                     ) : (
                       <div className="space-y-2">
                          {match.results.sort((a,b) => a.rank - b.rank).map((res, i) => (
                            <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border ${i === 0 ? 'bg-[var(--primary)]/10 border-[var(--primary)]/20' : 'bg-white/5 border-white/5'}`}>
                               <div className="flex items-center gap-4">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${i === 0 ? 'bg-[var(--primary)] text-white' : 'bg-gray-800 text-gray-400'}`}>
                                     {res.rank}
                                  </div>
                                  <div>
                                     <p className="text-xs font-black text-white uppercase">{res.userName}</p>
                                     <p className="text-[9px] text-gray-500 font-black uppercase">Kills: {res.kills}</p>
                                  </div>
                               </div>
                               <div className="text-right">
                                  <p className="text-xs font-black text-green-500">+ 💎 {res.prize}</p>
                                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">Winnings</p>
                               </div>
                            </div>
                          ))}
                       </div>
                     )}
                  </div>
                </div>
              );
            }

            return (
              <div key={match.id} className="bg-[#1a1a1a] rounded-2xl overflow-hidden border border-gray-800 shadow-xl transition-transform hover:scale-[1.01]">
                <div className="relative aspect-[16/9]">
                  <img src={match.imageUrl} alt={match.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-blue-600/90 text-[10px] font-black px-3 py-1 rounded-md uppercase">
                    {match.type}
                  </div>
                  {timedOut ? (
                    <div className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase flex items-center gap-1 shadow-lg">
                      <TimerOff size={12} /> TIME OUT
                    </div>
                  ) : isFull && !isJoined ? (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase shadow-lg">
                      FULL HOUSE
                    </div>
                  ) : isJoined ? (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase flex items-center gap-1">
                      <CheckCircle2 size={12} /> Registered
                    </div>
                  ) : null}
                </div>

                <div className="p-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-gray-700">
                      <img src={match.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-black text-sm uppercase flex items-center gap-1">
                          {match.title} <Zap size={14} className="text-yellow-400" />
                        </h3>
                        {match.status === MatchStatus.UPCOMING && <Timer startTime={match.startTime} />}
                      </div>
                      <div className="flex flex-col text-[10px] text-gray-400 font-bold mt-0.5">
                        <span className="flex items-center gap-1"><MapPin size={10} /> {match.mapName}</span>
                        <span className="flex items-center gap-1"><Calendar size={10} /> {new Date(match.startTime).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <StatBox label="PRIZE" value={match.prize} icon="🏆" />
                    <StatBox label="PER KILL" value={match.perKill} icon="🎯" />
                    <StatBox label="ENTRY" value={match.entryFee} icon="💎" />
                  </div>

                  {isJoined && match.roomId && (
                    <div className="bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-xl p-4 space-y-3 animate-in fade-in zoom-in-95">
                       <p className="text-[10px] font-black text-[var(--primary)] uppercase flex items-center gap-2 tracking-widest"><Key size={12}/> Room Credentials</p>
                       <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg">
                          <div>
                            <p className="text-[8px] text-gray-500 uppercase font-black">Room ID</p>
                            <p className="text-sm font-black text-white">{match.roomId}</p>
                          </div>
                          <button onClick={() => copyToClipboard(match.roomId || '')} className="p-2 bg-[var(--primary)] text-white rounded-md"><Copy size={14} /></button>
                       </div>
                       <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg">
                          <div>
                            <p className="text-[8px] text-gray-500 uppercase font-black">Password</p>
                            <p className="text-sm font-black text-white">{match.roomPassword || '???'}</p>
                          </div>
                          <button onClick={() => copyToClipboard(match.roomPassword || '')} className="p-2 bg-[var(--primary)] text-white rounded-md"><Copy size={14} /></button>
                       </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-black uppercase">
                      <span className="text-gray-400">Soldiers Joined</span>
                      <span>{match.filledSlots}/{match.totalSlots}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-gradient-to-r from-[var(--primary)] to-red-600'}`} 
                        style={{ width: `${Math.min((match.filledSlots / match.totalSlots) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                      <button
                          onClick={() => setShowRulesModal(match)}
                          className="flex-1 py-3 bg-green-600/10 text-green-400 rounded-xl font-black uppercase text-xs shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                          <FileText size={14} /> Rules
                      </button>
                      {match.status === MatchStatus.UPCOMING ? (
                          <button 
                              onClick={() => setShowRegForm(match.id)}
                              disabled={isJoined || timedOut || isFull}
                              className={`flex-1 py-3 rounded-xl font-black uppercase text-sm shadow-lg transition-all active:scale-95 ${isJoined || timedOut || isFull ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-[var(--primary)] to-red-600 text-white'}`}
                          >
                              {timedOut ? 'Timed Out' : isJoined ? 'Joined' : isFull ? 'Full' : 'Join'}
                          </button>
                      ) : match.status === MatchStatus.ONGOING ? (
                          <button className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-black uppercase text-sm">Match Live</button>
                      ) : (
                          <button className="flex-1 py-3 bg-gray-800 text-gray-400 rounded-xl font-black uppercase text-sm">Ended</button>
                      )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {showRegForm && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
           <div className="bg-[#121212] w-full max-w-sm rounded-[2.5rem] p-6 border border-gray-800 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scroll">
              <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
                 <h4 className="font-black text-lg uppercase tracking-tight text-white">Match Registration</h4>
                 <button onClick={() => setShowRegForm(null)} className="p-2 hover:bg-gray-800 rounded-full text-gray-400"><X size={20} /></button>
              </div>
              
              <form onSubmit={handleRegSubmit} className="space-y-5">
                 <RegInput icon={<Smartphone size={16} />} type="tel" label="WhatsApp Reg No" placeholder="03XXXXXXXXX" value={regDetails.whatsapp} onChange={v => setRegDetails({...regDetails, whatsapp: v})} />
                 <RegInput icon={<UserIcon size={16} />} type="text" label="Game Username" placeholder="SJB-PRO" value={regDetails.ignName} onChange={v => setRegDetails({...regDetails, ignName: v})} />
                 <RegInput icon={<Fingerprint size={16} />} type="tel" label="Game UID" placeholder="12345678" value={regDetails.ignUid} onChange={v => setRegDetails({...regDetails, ignUid: v})} />
                 
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-2">Choose Battle Slot</label>
                    <div className="grid grid-cols-6 gap-2 bg-black/40 p-4 rounded-2xl border border-gray-800">
                       {Array.from({ length: matches.find(m => m.id === showRegForm)?.totalSlots || 48 }, (_, i) => i + 1).map(slotNum => {
                         const matchObj = matches.find(m => m.id === showRegForm);
                         const isTaken = matchObj?.registrations?.some(r => r.slotNumber === slotNum);
                         return (
                           <button 
                             key={slotNum} 
                             type="button"
                             disabled={isTaken}
                             onClick={() => setRegDetails({...regDetails, slot: slotNum})}
                             className={`aspect-square text-[10px] font-black rounded-lg transition-all ${isTaken ? 'bg-red-900/20 text-red-900 line-through opacity-30' : regDetails.slot === slotNum ? 'bg-[var(--primary)] text-white scale-110 shadow-lg' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                           >
                             {slotNum}
                           </button>
                         );
                       })}
                    </div>
                 </div>

                 <div className="pt-4 sticky bottom-0 bg-[#121212] py-4">
                    <button 
                      type="submit"
                      className="w-full py-4 bg-[var(--primary)] text-white font-black uppercase rounded-2xl shadow-xl active:scale-95"
                    >
                       Join Tournament 💎 {matches.find(m => m.id === showRegForm)?.entryFee}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {showRulesModal && (
        <div className="fixed inset-0 bg-black/90 z-[110] flex items-center justify-center p-4 backdrop-blur-md">
            <div className="bg-[#121212] w-full max-w-sm rounded-[2.5rem] p-6 border border-gray-800 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scroll">
                <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-4">
                    <h4 className="font-black text-lg uppercase tracking-tight text-white">Rules & Regulations</h4>
                    <button onClick={() => setShowRulesModal(null)} className="p-2 hover:bg-gray-800 rounded-full text-gray-400"><X size={20} /></button>
                </div>
                <div className="space-y-4">
                    <p className="text-sm font-bold text-[var(--primary)]">{showRulesModal.title}</p>
                    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {showRulesModal.rules || 'No specific rules provided for this match. Please follow general fair play guidelines.'}
                    </p>
                </div>
                <button
                    onClick={() => setShowRulesModal(null)}
                    className="w-full mt-6 py-3 bg-[var(--primary)] text-white font-black uppercase rounded-2xl shadow-xl active:scale-95"
                >
                    Close
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

const RegInput = ({ icon, label, placeholder, value, onChange, type = 'text' }: any) => {
  const getInputMode = () => {
    if (type === 'tel') return 'tel';
    if (type === 'number') return 'numeric';
    return 'text';
  };

  return (
    <div className="space-y-1">
       <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2 px-2">
          {icon} {label}
       </label>
       <input 
        type={type} 
        inputMode={getInputMode()}
        value={value} 
        onChange={e => onChange(e.target.value)} 
        placeholder={placeholder} 
        className="w-full bg-black/40 border border-gray-800 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-[var(--primary)] transition-all placeholder:text-gray-800" 
      />
    </div>
  );
};

const StatBox = ({ label, value, icon }: any) => (
  <div className="bg-gray-900/50 rounded-xl p-3 text-center border border-gray-800/50 flex flex-col items-center justify-center">
    <div className="text-lg font-black text-white flex items-center gap-1">{icon} {value}</div>
    <div className="text-[8px] font-black text-[var(--primary)] uppercase tracking-tighter mt-1">{label}</div>
  </div>
);

export default MatchList;
