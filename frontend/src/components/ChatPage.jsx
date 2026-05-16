import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEmotionalOS } from '../context/EmotionalOSContext.jsx';
import { useEmotionalBrain } from '../store/useEmotionalBrain';
import { sendChatMessage } from '../services/api';
import Badge from './Badge';

const QUICK_PROMPTS = [
    { label: "I feel anxious", icon: "sentiment_worried" },
    { label: "Help me calm down", icon: "self_improvement" },
    { label: "I can't stop overthinking", icon: "sync_problem" },
    { label: "I feel overwhelmed", icon: "warning" },
    { label: "I need a breathing exercise", icon: "air" },
];

const DISTRESS_KEYWORDS = ['panic', 'can\'t breathe', 'help me', 'breaking down', 'suicidal', 'can\'t cope', 'emergency', 'falling apart'];

const personaRules = {
    'Gentle Friend':       { tone: 'Kind and helpful.', icon: 'favorite',    avatar: '🪴' },
    'Calm Therapist':      { tone: 'Steady and thoughtful.', icon: 'psychology',  avatar: '🧠' },
    'Motivational Coach':  { tone: 'Helpful and active.', icon: 'bolt',        avatar: '⚡' },
    'Scientific Guide':    { tone: 'Uses facts and logic.',icon: 'biotech',     avatar: '🧬' },
    'Minimal Companion':   { tone: 'Short and quiet.',  icon: 'potted_plant',avatar: '🍃' },
};

const ChatPage = () => {
    const { user } = useAuth();
    const { state, dispatch, emitEvent } = useEmotionalOS();
    const brain = useEmotionalBrain();
    const { currentMood, aiContext } = state;
    const { style: aiStyle } = aiContext;
    const profile = JSON.parse(localStorage.getItem('sakina_profile') || '{}');
    const userName = profile.name || user?.name || 'there';

    const [messages, setMessages] = useState([{
        id: 1,
        text: `Hi ${userName}. I see you are feeling **${currentMood}** — I am here for you. What would you like to talk about today?`,
        isSent: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [emergencyMode, setEmergencyMode] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const checkForDistress = (text) => DISTRESS_KEYWORDS.some(kw => text.toLowerCase().includes(kw));

    const handleSend = async (textOverride = null) => {
        const text = (textOverride ?? inputValue).trim();
        if (!text || isLoading) return;

        // 🚨 Emergency Detection
        if (checkForDistress(text)) {
            setEmergencyMode(true);
            brain.activatePanicMode();
            brain.emitEvent('PANIC_MODE_ACTIVATED', { source: 'chat', triggers: text });
        }

        const userMsg = { id: Date.now(), text, isSent: true, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsLoading(true);
        emitEvent('ai_message_sent', { text });

        try {
            setMessages(prev => [...prev, { id: 'thinking', isLoading: true, isSent: false }]);

            const context = {
                mood: currentMood,
                intensity: state.stressLevel,
                energy: state.emotionalEnergy,
                persona: aiStyle,
                userName,
                systemWorld: state.activeWorld,
                history: messages.slice(-6).map(m => ({ role: m.isSent ? 'user' : 'assistant', content: m.text })),
                emergencyMode,
            };

            const res = await sendChatMessage(text, context);
            setMessages(prev => prev.filter(m => m.id !== 'thinking'));

            const reply = res?.data?.response || getFallback(currentMood, userName, emergencyMode);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, isSent: false, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        } catch {
            setMessages(prev => prev.filter(m => m.id !== 'thinking').concat({ id: Date.now() + 1, text: getFallback(currentMood, userName, emergencyMode), isSent: false, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }));
        } finally { setIsLoading(false); }
    };

    const getFallback = (mood, name, emergency) => {
        if (emergency) return `${name}, I'm right here with you. Let's breathe together. Inhale slowly for 4 counts... hold for 4... exhale for 4. You are safe. Do you want to try a quick grounding exercise?`;
        const map = { sad: `I hear you, ${name}. You don't have to be okay right now.`, anxious: `Let's slow things down, ${name}. What's the loudest thought right now?`, stressed: `I feel your pressure, ${name}. Let's simplify one thing at a time.` };
        return map[mood] || `I'm here for you, ${name}. Tell me more.`;
    };

    return (
        <div className="fixed inset-0 lg:relative lg:inset-auto flex flex-col h-screen lg:h-[calc(100vh-120px)] bg-[#f7f9fb] lg:bg-transparent z-[45] lg:z-10 pb-[80px] lg:pb-0 animate-fade-in font-['Inter']">

            {/* 🚨 EMERGENCY CALM BANNER */}
            {emergencyMode && (
                <div className="mx-4 sm:mx-6 mb-4 sm:mb-6 p-3 sm:p-8 bg-rose-50 rounded-[20px] sm:rounded-[32px] border border-rose-200 flex items-center gap-3 sm:gap-8 animate-in slide-in-from-top-4">
                    <div className="w-10 h-10 sm:w-16 sm:h-16 bg-rose-500 rounded-[12px] sm:rounded-[20px] flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-white text-xl sm:text-3xl animate-pulse">emergency</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-[8px] sm:text-sm font-black text-rose-600 uppercase tracking-[1px] sm:tracking-[4px] mb-0.5">Help Needed Now</p>
                        <p className="text-[9px] sm:text-xs text-rose-400 font-medium leading-tight truncate sm:whitespace-normal">I see you are upset. I am here for you.</p>
                    </div>
                    <button onClick={() => setEmergencyMode(false)} className="text-rose-300 hover:text-rose-500 flex-shrink-0">
                        <span className="material-symbols-outlined text-base sm:text-2xl">close</span>
                    </button>
                </div>
            )}

            {/* Persona HUD - Edge-to-Edge Mobile */}
            <div className="flex-shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-[14px] bg-white shadow-sakina flex items-center justify-center text-xl border border-gray-50">
                            {personaRules[aiStyle]?.avatar}
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#00a292] rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                        <h2 className="text-sm font-['Manrope'] font-bold text-[#091426] uppercase tracking-tight">{aiStyle}</h2>
                        <div className="flex items-center gap-1.5">
                            <Badge variant="subtle" color="teal" size="xs" className="scale-90 origin-left">Active Now</Badge>
                        </div>
                    </div>
                </div>
                <div className="flex gap-1 overflow-x-auto no-scrollbar">
                    {Object.keys(personaRules).map(p => (
                        <button key={p} onClick={() => dispatch({ type: 'UPDATE_AI_STYLE', payload: p })}
                            className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center transition-all ${aiStyle === p ? 'bg-[#091426] text-white' : 'text-gray-300'}`}>
                            <span className="material-symbols-outlined text-sm">{personaRules[p].icon}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Quick Prompts - Horizontal Scroll */}
            {messages.length < 3 && (
                <div className="flex-shrink-0 px-5 py-3 flex gap-2 overflow-x-auto no-scrollbar bg-white/50 border-b border-gray-50">
                    {QUICK_PROMPTS.map((q, i) => (
                        <button key={i} onClick={() => handleSend(q.label)}
                            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-100 text-xs font-bold text-[#091426] shadow-sm active:scale-95 transition-all">
                            <span className="material-symbols-outlined text-sm">{q.icon}</span>
                            <span className="whitespace-nowrap">{q.label}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Chat Surface - Flex Grow with Native Scroll */}
            <div className="flex-1 overflow-y-auto px-5 space-y-5 py-6 scroll-smooth">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isSent ? 'justify-end' : 'justify-start'} items-end gap-2`}>
                        {!msg.isSent && (
                            <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-lg shrink-0 border border-gray-50 mb-1">
                                {personaRules[aiStyle]?.avatar}
                            </div>
                        )}
                        <div className={`max-w-[82%]`}>
                            <div className={`px-4 py-3 rounded-[20px] text-[15px] font-medium leading-[1.4] shadow-sm ${msg.isSent ? 'bg-[#091426] text-white rounded-br-none' : 'bg-white text-[#091426] rounded-bl-none border border-gray-50'}`}>
                                {msg.isLoading ? (
                                    <div className="flex gap-1.5 items-center h-5">
                                        <div className="w-1.5 h-1.5 bg-[#00a292] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                        <div className="w-1.5 h-1.5 bg-[#00a292] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="w-1.5 h-1.5 bg-[#00a292] rounded-full animate-bounce"></div>
                                    </div>
                                ) : msg.text}
                            </div>
                            {msg.timestamp && <p className={`text-[9px] font-bold text-gray-300 mt-1.5 uppercase tracking-wider ${msg.isSent ? 'text-right' : 'text-left'} px-2 opacity-60`}>{msg.timestamp}</p>}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Bottom Input Field - Fixed Above Navbar */}
            <div className="flex-shrink-0 px-4 py-4 bg-white border-t border-gray-100 shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.05)]">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder={`Message...`}
                        className="w-full bg-[#f7f9fb] border-none rounded-2xl py-4 pl-5 pr-14 text-[15px] font-medium text-[#091426] outline-none focus:ring-1 focus:ring-[#00a292]/20 transition-all placeholder:text-gray-400"
                    />
                    <button
                        onClick={() => handleSend()}
                        disabled={!inputValue.trim() || isLoading}
                        className={`absolute right-1.5 w-11 h-11 rounded-xl flex items-center justify-center transition-all ${inputValue.trim() && !isLoading ? 'bg-[#091426] text-white shadow-lg' : 'bg-gray-100 text-gray-300'}`}
                    >
                        <span className="material-symbols-outlined text-xl">north</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;