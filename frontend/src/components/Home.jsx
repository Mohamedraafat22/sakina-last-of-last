import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmotionalOS } from '../context/EmotionalOSContext.jsx';
import { useEmotionalBrain } from '../store/useEmotionalBrain';
import { composeEmotionalShift } from '../utils/sessionComposer';
import Badge from './Badge';

const Home = () => {
    const navigate = useNavigate();
    const { state, dispatch, emitEvent } = useEmotionalOS();
    const brain = useEmotionalBrain();
    const { metrics, ui } = brain;
    const [greeting, setGreeting] = useState("Good Morning");
    
    useEffect(() => {
        const storedProfile = localStorage.getItem('sakina_profile');
        if (!storedProfile) navigate('/onboarding');

        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 17) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, [navigate]);

    const handleQuickReset = () => {
        brain.activatePanicMode();
        emitEvent('panic_detected', { source: 'dashboard_sos' });
    };

    const handleGenerateShift = () => {
        const shift = composeEmotionalShift(state);
        dispatch({ type: 'START_SESSION', payload: shift });
        navigate('/intervention-detail', { state: { exercise: shift } });
    };

    return (
        <div className="py-6 font-['Inter'] animate-fade-in space-y-16 pb-24 relative z-10">
            
            {/* 🚀 NEURAL PULSE HEADER */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-10 mb-8 sm:mb-12">
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Badge variant="solid" color="teal" size="sm" className="tracking-[5px] uppercase !bg-[#00a292]/10 !text-[#00a292] border border-[#00a292]/20">
                            {state.activeWorld} Mode Active
                        </Badge>
                        <div className="flex gap-1.5 items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#00a292] shadow-[0_0_10px_rgba(0,162,146,0.5)] animate-pulse"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00a292]/30"></div>
                        </div>
                    </div>
                    <h1 className="font-['Manrope'] text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.8] text-gradient-sakina py-2">
                        {greeting}, <br />
                        <span className="italic opacity-80">Recovering?</span>
                    </h1>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={handleQuickReset}
                        className="px-8 sm:px-14 py-6 sm:py-10 bg-rose-500 text-white rounded-[32px] sm:rounded-[48px] shadow-2xl shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 sm:gap-6 group animate-pulse-glow"
                    >
                        <span className="material-symbols-outlined text-xl sm:text-2xl group-hover:rotate-45 transition-transform">emergency</span>
                        <span className="text-[10px] sm:text-xs font-black uppercase tracking-[3px] sm:tracking-[5px]">Panic Mode</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                
                {/* 🚀 ADAPTIVE NEURAL HERO */}
                <div className="lg:col-span-8 group">
                    <div className="bg-[#091426] rounded-[48px] sm:rounded-[80px] p-10 sm:p-20 md:p-28 text-white relative overflow-hidden shadow-sakina-lg transition-all duration-[2000ms] border border-white/5 animate-float">
                        {/* Dynamic Background Elements */}
                        <div className={`absolute top-[-20%] right-[-10%] w-[90%] h-[130%] bg-gradient-to-br from-[#00a292]/20 to-transparent rounded-full blur-[160px] transition-all duration-[3000ms] ${state.stressLevel > 70 ? 'animate-pulse scale-150 opacity-40' : 'animate-blob opacity-20'}`}></div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#091426] via-[#091426] to-[#00a292]/10 animate-gradient-shift"></div>
                        
                        <div className="relative z-10 space-y-10 sm:space-y-14">
                            <Badge variant="solid" color="teal" size="sm" className="tracking-[8px] !bg-white/5 border border-white/10 backdrop-blur-md">Smart Mind Layer</Badge>
                            
                            <div className="space-y-6 sm:space-y-8">
                                <h2 className="text-4xl sm:text-6xl lg:text-8xl font-['Manrope'] font-bold tracking-tighter uppercase leading-[0.85]">
                                    Your <span className="text-[#00a292] drop-shadow-[0_0_20px_rgba(0,162,146,0.3)]">Body</span> <br />
                                    Needs a Moment.
                                </h2>
                                <p className="text-gray-400 text-lg sm:text-2xl lg:text-3xl font-medium leading-[1.4] max-w-2xl opacity-70">
                                    {metrics.stress > 70 
                                        ? "I see your stress levels are elevated. Let's take a moment to reset together."
                                        : metrics.stress > 40
                                        ? "You're doing okay, but let's prevent any burnout before it starts."
                                        : "You are in a state of flow. Perfect time to maintain this focus."}
                                </p>
                            </div>

                            <button 
                                onClick={handleGenerateShift}
                                className="group/btn relative px-12 sm:px-24 py-8 sm:py-12 bg-white text-[#091426] font-black rounded-[40px] sm:rounded-[56px] shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:shadow-[0_30px_60px_rgba(0,162,146,0.3)] hover:bg-[#00a292] hover:text-white transition-all duration-500 uppercase tracking-[8px] sm:tracking-[18px] text-[10px] sm:text-xs overflow-hidden"
                            >
                                <span className="relative z-10">Start Now</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 🚀 EMOTIONAL METRICS */}
                <div className="lg:col-span-4 space-y-10">
                    <div className="glass-card rounded-[40px] sm:rounded-[56px] p-10 sm:p-14 shadow-sakina border border-white/50 space-y-10 sm:space-y-14 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00a292]/5 blur-3xl rounded-full"></div>
                        <h3 className="text-[12px] font-black uppercase tracking-[8px] text-[#091426]/30 relative z-10">System Metrics</h3>
                        
                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <span className="block text-[11px] font-black uppercase tracking-[3px] text-[#091426]">Stress Level</span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-[1px]">Your body stress</span>
                                </div>
                                <span className="text-xl font-['Manrope'] font-bold text-rose-500">{metrics.stress}%</span>
                            </div>
                            <div className="h-3 w-full bg-[#091426]/5 rounded-full overflow-hidden p-[2px]">
                                <div className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(244,63,94,0.4)]" style={{ width: `${metrics.stress}%` }}></div>
                            </div>
                        </div>

                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <span className="block text-[11px] font-black uppercase tracking-[3px] text-[#091426]">Brain Energy</span>
                                    <span className="text-[10px] text-gray-400 uppercase tracking-[1px]">Your mental energy</span>
                                </div>
                                <span className="text-xl font-['Manrope'] font-bold text-[#00a292]">{metrics.energy}%</span>
                            </div>
                            <div className="h-3 w-full bg-[#091426]/5 rounded-full overflow-hidden p-[2px]">
                                <div className="h-full bg-gradient-to-r from-[#00a292] to-[#00d4c1] rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(0,162,146,0.3)]" style={{ width: `${metrics.energy}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="group relative" onClick={() => navigate('/chat')}>
                        <div className="absolute inset-0 bg-[#00a292]/20 blur-[40px] rounded-full scale-75 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                        <div className="bg-[#f7f9fb] rounded-[56px] p-14 flex flex-col items-center text-center cursor-pointer hover:bg-white transition-all duration-500 border border-transparent hover:border-[#00a292]/20 shadow-sakina hover:shadow-sakina-lg relative z-10">
                            <div className="relative mb-10">
                                <div className="absolute inset-0 bg-[#00a292]/20 rounded-full animate-ping opacity-40"></div>
                                <div className="w-28 h-28 rounded-[40px] bg-white text-[#00a292] flex items-center justify-center shadow-sakina border border-[#00a292]/10 group-hover:rotate-[15deg] transition-transform duration-500 relative z-10">
                                    <span className="material-symbols-outlined text-6xl drop-shadow-[0_0_10px_rgba(0,162,146,0.2)]">psychology_alt</span>
                                </div>
                            </div>
                            <h4 className="text-2xl font-bold text-[#091426] tracking-tight mb-3">AI Friend</h4>
                            <p className="text-[11px] font-black text-[#00a292] uppercase tracking-[6px] opacity-60">Active: {state.aiContext.style}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
