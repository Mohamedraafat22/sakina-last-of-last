import React from 'react';
import { useEmotionalOS } from '../context/EmotionalOSContext.jsx';
import Badge from './Badge';

const MoodAnalytics = () => {
    const { state } = useEmotionalOS();
    const { history, currentMood, stressLevel, emotionalEnergy } = state;

    // 🧠 DYNAMIC ANALYTICS ENGINE
    const recoveryScore = Math.min(100, 60 + (history.length * 2));
    const resilience = Math.min(100, 45 + (history.filter(h => h.completedAt).length * 5));
    
    const coreScores = [
        { label: 'Recovery Score', value: recoveryScore, icon: 'auto_awesome', color: 'text-[#00a292]', trend: history.length > 5 ? '+12%' : 'Active' },
        { label: 'Resilience Index', value: resilience, icon: 'shield_moon', color: 'text-[#6366f1]', trend: '+5%' },
        { label: 'Current Stress', value: stressLevel, icon: 'bolt', color: 'text-amber-500', trend: stressLevel < 40 ? 'Optimal' : 'High' },
        { label: 'Neural Energy', value: emotionalEnergy, icon: 'spa', color: 'text-teal-600', trend: emotionalEnergy > 70 ? 'High' : 'Recharging' }
    ];

    const triggers = [
        { name: 'Detected Anxiety', intensity: currentMood === 'Anxious' ? 80 : 20, color: 'bg-indigo-500' },
        { name: 'System Stress', intensity: stressLevel, color: 'bg-rose-500' },
        { name: 'Neural Depletion', intensity: 100 - emotionalEnergy, color: 'bg-amber-500' },
        { name: 'Session Gap', intensity: Math.min(100, history.length === 0 ? 90 : 10), color: 'bg-[#00a292]' }
    ];

    const recentSessions = history.slice(0, 3);

    return (
        <div className="py-6 font-['Inter'] animate-fade-in space-y-16 pb-24">
            
            {/* 🚀 Command Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-10">
                <div className="flex-1">
                    <Badge variant="subtle" color="teal" size="sm" className="mb-4 sm:mb-6 tracking-[3px] sm:tracking-[5px] uppercase">Neural Timeline v4.5</Badge>
                    <h1 className="font-['Manrope'] text-4xl sm:text-8xl font-bold text-[#091426] tracking-tighter uppercase leading-[0.85]">
                        Patient <br />
                        <span className="text-[#00a292] italic">Intelligence.</span>
                    </h1>
                </div>
                <div className="bg-white px-6 sm:px-10 py-6 sm:py-8 rounded-[24px] sm:rounded-[40px] shadow-sakina border border-gray-50 flex items-center gap-6 sm:gap-8">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-[14px] sm:rounded-[24px] bg-teal-50 flex items-center justify-center text-[#00a292]">
                        <span className="material-symbols-outlined text-2xl sm:text-4xl">neurology</span>
                    </div>
                    <div>
                        <p className="text-[8px] sm:text-[10px] font-black text-gray-300 uppercase tracking-[2px] sm:tracking-[4px]">Neural Linkage</p>
                        <p className="text-sm sm:text-xl font-bold text-[#091426]">{history.length} Protocols Integrated</p>
                    </div>
                </div>
            </div>

            {/* 🚀 LIVE SCORE MATRIX */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                {coreScores.map((score, i) => (
                    <div key={i} className="bg-white p-8 sm:p-12 rounded-[32px] sm:rounded-[56px] shadow-sakina border border-gray-50 group sm:hover:-translate-y-4 transition-all duration-700">
                        <div className="flex justify-between items-start mb-6 sm:mb-10">
                            <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gray-50 rounded-[14px] sm:rounded-[28px] flex items-center justify-center ${score.color} shadow-inner group-hover:rotate-12 transition-all`}>
                                <span className="material-symbols-outlined text-2xl sm:text-3xl">{score.icon}</span>
                            </div>
                            <Badge variant="subtle" color="teal" size="xs" className="tracking-widest scale-75 sm:scale-100 origin-right">{score.trend}</Badge>
                        </div>
                        <p className="text-4xl sm:text-6xl font-['Manrope'] font-bold text-[#091426] tracking-tighter mb-1 sm:mb-2">{score.value}<span className="text-lg sm:text-xl text-gray-200">/100</span></p>
                        <p className="text-[8px] sm:text-[10px] font-black text-gray-400 uppercase tracking-[3px] sm:tracking-[5px]">{score.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* 🚀 DYNAMIC TRIGGER MAPPING */}
                <div className="lg:col-span-7 bg-[#091426] rounded-[32px] sm:rounded-[64px] p-10 sm:p-16 text-white shadow-sakina-lg relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00a292]/10 to-transparent opacity-50 group-hover:scale-110 transition-transform duration-[5s]"></div>
                    <div className="relative z-10">
                        <Badge variant="solid" color="teal" size="xs" className="mb-8 sm:mb-10 !bg-[#00a292]/20 !text-[#00a292] tracking-[3px] sm:tracking-[5px]">Neural Risk Mapping</Badge>
                        <h2 className="text-3xl sm:text-5xl font-['Manrope'] font-bold mb-10 sm:mb-16 tracking-tighter uppercase leading-[0.9]">Live <span className="text-[#00a292]">Correlation.</span></h2>
                        
                        <div className="space-y-8 sm:space-y-12">
                            {triggers.map((t, i) => (
                                <div key={i} className="space-y-3 sm:space-y-4">
                                    <div className="flex justify-between items-end">
                                        <p className="text-[10px] sm:text-xs font-black uppercase tracking-[2px] sm:tracking-[3px] opacity-60">{t.name}</p>
                                        <p className="text-xs sm:text-sm font-bold text-[#00a292]">{t.intensity}%</p>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${t.color} transition-all duration-[2000ms]`} style={{ width: `${t.intensity}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 🚀 SESSION EFFICACY TIMELINE */}
                <div className="lg:col-span-5 bg-white rounded-[32px] sm:rounded-[64px] p-10 sm:p-16 shadow-sakina border border-gray-50 flex flex-col group">
                    <h3 className="text-[9px] sm:text-[11px] font-black text-gray-300 uppercase tracking-[4px] sm:tracking-[6px] mb-10 sm:mb-16">Efficacy History</h3>
                    <div className="flex-1 space-y-8 sm:space-y-12">
                        {recentSessions.length > 0 ? recentSessions.map((session, i) => (
                            <div key={i} className="flex items-center gap-6 sm:gap-8 group/item">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-[14px] sm:rounded-[28px] bg-gray-50 flex items-center justify-center text-[#091426] group-hover/item:bg-[#00a292] group-hover/item:text-white transition-all shadow-inner">
                                    <span className="material-symbols-outlined text-2xl sm:text-3xl">{session.blocks[0].icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-lg sm:text-xl font-bold text-[#091426] tracking-tight truncate">{session.title}</h4>
                                    <p className="text-[10px] sm:text-xs text-gray-400 font-medium italic mt-1 truncate">Reduced {session.moodBefore} markers.</p>
                                </div>
                            </div>
                        )) : (
                            <div className="text-center py-10 sm:py-20 opacity-20">
                                <span className="material-symbols-outlined text-5xl sm:text-8xl mb-4 sm:mb-6">history_edu</span>
                                <p className="text-[8px] sm:text-xs font-bold uppercase tracking-[3px] sm:tracking-[5px]">History Empty</p>
                            </div>
                        )}
                    </div>
                    <button className="mt-10 sm:mt-16 w-full py-6 sm:py-8 bg-[#091426] text-white font-black rounded-[24px] sm:rounded-[36px] hover:bg-[#00a292] transition-all uppercase tracking-[5px] sm:tracking-[8px] text-[8px] sm:text-[10px] shadow-2xl">Download Ledger</button>
                </div>
            </div>
        </div>
    );
};

export default MoodAnalytics;