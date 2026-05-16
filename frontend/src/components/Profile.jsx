import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile } from "../services/api";
import axios from "axios";
import { useEmotionalBrain } from "../store/useEmotionalBrain";
import Badge from "./Badge";
import { 
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
    AreaChart, Area, XAxis, YAxis, Tooltip
} from 'recharts';
import { 
    LucideUser, LucideFingerprint, LucideBrainCircuit, LucideShieldCheck, 
    LucideTrash2, LucideDownload, LucideCpu, LucideLayers 
} from 'lucide-react';

const Profile = () => {
  const { user, logout, setUser } = useAuth();
  const brain = useEmotionalBrain();
  const { metrics } = brain;
  const [isUploading, setIsUploading] = useState(false);

  const [dnaData, setDnaData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
        try {
            const token = localStorage.getItem('sakina_token');
            const res = await axios.get(`http://localhost:5000/api/events/summary`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDnaData(res.data.dna);
        } catch (err) {
            console.error("Failed to fetch emotional DNA:", err);
        } finally {
            setIsLoading(false);
        }
    };
    fetchSummary();
  }, []);

  const profileImage = user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=00a292&color=fff&bold=true`;

  if (isLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#00a292] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
        setIsUploading(true);
        const reader = new FileReader();
        reader.onloadend = async () => {
            try {
                const res = await updateProfile({ avatar: reader.result });
                setUser(res.data);
            } catch (err) {
                console.error("Failed to upload avatar:", err);
            } finally {
                setIsUploading(false);
            }
        };
        reader.readAsDataURL(file);
    }
  };

  return (
    <div className="py-12 animate-fade-in font-['Manrope'] pb-32">
      
      {/* 🚀 IDENTITY HEADER */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
        <div className="space-y-6">
            <Badge variant="solid" color="teal" size="sm" className="tracking-[10px] uppercase">Neural Identity System</Badge>
            <h1 className="text-6xl sm:text-8xl font-black text-[#091426] tracking-tighter uppercase leading-[0.85]">
                Emotional <br />
                <span className="text-[#00a292] italic">DNA.</span>
            </h1>
        </div>
        <div className="flex gap-4">
            <button onClick={logout} className="px-10 py-6 bg-[#091426] text-white font-black rounded-[32px] shadow-sakina hover:scale-105 transition-all flex items-center gap-4 uppercase text-xs tracking-[8px]">
                Deactivate
            </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* 🧬 EMOTIONAL IDENTITY CARD */}
        <div className="lg:col-span-4 space-y-10">
            <div className="bg-[#091426] rounded-[64px] p-16 text-white relative overflow-hidden shadow-sakina-lg group">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#00a292]/20 to-transparent"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center space-y-10">
                    <div className="relative group/avatar">
                        <div className="w-48 h-48 rounded-[56px] overflow-hidden border-4 border-white/10 p-1">
                            <img src={profileImage} alt="Profile" className="w-full h-full object-cover rounded-[48px]" />
                        </div>
                        <label className="absolute inset-0 bg-[#00a292]/60 rounded-[56px] flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                            <LucideFingerprint size={32} />
                            <input type="file" className="hidden" onChange={handleImageChange} />
                        </label>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-4xl font-black uppercase tracking-tighter">{user?.name}</h2>
                        <p className="text-[#00a292] font-black uppercase tracking-[5px] text-xs italic">The Peaceful Voyager</p>
                    </div>

                    <div className="grid grid-cols-2 w-full gap-4">
                        <div className="bg-white/5 p-6 rounded-[32px] border border-white/5">
                            <p className="text-[8px] font-black text-white/30 uppercase tracking-[3px] mb-1">Trust Level</p>
                            <p className="text-xl font-black">94%</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-[32px] border border-white/5">
                            <p className="text-[8px] font-black text-white/30 uppercase tracking-[3px] mb-1">Neural Depth</p>
                            <p className="text-xl font-black">Lvl 12</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI COMPANION STATUS */}
            <div className="bg-white rounded-[48px] p-12 border border-gray-100 shadow-sakina space-y-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[#F4F9FF] rounded-2xl flex items-center justify-center text-[#00a292]">
                        <LucideCpu />
                    </div>
                    <div>
                        <h4 className="text-xl font-black uppercase tracking-tight">AI Relationship</h4>
                        <p className="text-xs text-gray-400 font-medium">Memory depth: High (2.4k events)</p>
                    </div>
                </div>
                <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                    <div className="h-full bg-[#00a292] w-[85%] rounded-full"></div>
                </div>
            </div>
        </div>

        {/* 📊 EMOTIONAL DATA VISUALIZATION */}
        <div className="lg:col-span-8 space-y-12">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* RADAR DNA */}
                <div className="bg-white rounded-[56px] p-12 shadow-sakina border border-gray-100 h-[500px]">
                    <h3 className="text-xs font-black uppercase tracking-[8px] text-gray-300 mb-10">Emotional DNA</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <RadarChart data={dnaData}>
                            <PolarGrid stroke="#f1f5f9" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
                            <Radar name="User" dataKey="A" stroke="#00a292" fill="#00a292" fillOpacity={0.4} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                {/* RECOVERY STATS */}
                <div className="bg-[#f8fafc] rounded-[56px] p-12 space-y-10">
                    <h3 className="text-xs font-black uppercase tracking-[8px] text-gray-400">Recovery Pulse</h3>
                    <div className="space-y-8">
                        <ProfileStat label="Recovery Streak" value="14 Days" icon="bolt" color="#fbbf24" />
                        <ProfileStat label="Stress Reduction" value="-24%" icon="trending_down" color="#00a292" />
                        <ProfileStat label="Neural Awareness" value="+40%" icon="visibility" color="#6366f1" />
                    </div>
                </div>
            </div>

            {/* PRIVACY & DATA */}
            <div className="bg-white rounded-[56px] p-12 shadow-sakina border border-gray-100 space-y-12">
                <h3 className="text-2xl font-black uppercase tracking-tighter">Emotional Sovereignty</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button className="flex items-center justify-between p-8 bg-[#f7f9fb] rounded-[32px] hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100 group">
                        <div className="flex items-center gap-6">
                            <LucideDownload className="text-gray-400 group-hover:text-[#00a292]" />
                            <span className="font-bold text-[#091426]">Export Emotional History</span>
                        </div>
                    </button>
                    <button className="flex items-center justify-between p-8 bg-rose-50 rounded-[32px] hover:bg-rose-100 transition-all group">
                        <div className="flex items-center gap-6">
                            <LucideTrash2 className="text-rose-400" />
                            <span className="font-bold text-rose-600">Delete Neural Memory</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

const ProfileStat = ({ label, value, icon, color }) => (
    <div className="flex items-center justify-between group">
        <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ color }}>{icon}</span>
            </div>
            <div>
                <p className="text-xl font-black text-[#091426] tracking-tight">{value}</p>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[3px]">{label}</p>
            </div>
        </div>
    </div>
);

export default Profile;