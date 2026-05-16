import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Badge from "./Badge";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { id: "home", label: "Dashboard", path: "/", icon: "dashboard" },
    { id: "chat", label: "AI Chat Companion", path: "/chat", icon: "forum", badge: "LIVE" },
    { id: "mood", label: "Daily Reflection", path: "/mood", icon: "mood", badge: "NEW" },
    { id: "exercises", label: "Emotional Shifts", path: "/exercises", icon: "bolt" },
    { id: "therapy", label: "Therapy Session", path: "/therapy", icon: "self_improvement", badge: "NEW" },
    { id: "music", label: "Music Therapy", path: "/music", icon: "headphones", badge: "NEW" },
    { id: "journal", label: "My Journal", path: "/journal", icon: "edit_note" },
    { id: "insights", label: "Neural Insights", path: "/insights", icon: "analytics" },
    { id: "risk", label: "Risk Assessment", path: "/risk-assessment", icon: "shield", badge: "NEW" },
    { id: "profile", label: "Profile", path: "/profile", icon: "person_celebrate" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 flex flex-col py-10 gap-6 z-50 shadow-[0_10px_30px_-10px_rgba(30,41,59,0.08)] bg-[#f7f9fb] font-['Inter'] border-r border-gray-100/50">
      
      {/* Logo */}
      <div className="px-10 mb-2 group cursor-pointer" onClick={() => navigate("/")}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#00a292] flex items-center justify-center shadow-lg shadow-[#00a292]/20 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-white text-lg">spa</span>
          </div>
          <h1 className="font-['Manrope'] text-2xl font-bold text-[#091426] tracking-tighter uppercase">Sakina</h1>
        </div>
        <p className="text-[9px] text-[#00a292] font-extrabold uppercase tracking-[5px] opacity-60">Emotional OS v6.0</p>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col flex-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex items-center px-10 py-4 gap-4 transition-all duration-300 group relative ${
                isActive ? "text-[#00a292] font-bold" : "text-[#505f76] hover:text-[#091426] hover:bg-[#eceef0]/50"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#00a292] rounded-r-full shadow-[2px_0_10px_rgba(0,162,146,0.3)] animate-in slide-in-from-left-2 duration-300"></div>
              )}
              <span className={`material-symbols-outlined text-[20px] transition-transform group-hover:scale-110 ${isActive ? 'text-[#00a292]' : 'text-gray-300 group-hover:text-[#00a292]'}`}>{item.icon}</span>
              <span className="text-[13px] font-semibold flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge variant="solid" color={item.badge === 'LIVE' ? 'teal' : 'indigo'} size="xs" className="!rounded-lg !px-1.5 !py-0.5 !text-[7px]">
                  {item.badge}
                </Badge>
              )}
            </button>
          );
        })}
      </nav>

      {/* Emergency Calm */}
      <div className="px-10 mb-2">
        <button
          onClick={() => navigate('/back-to-safe')}
          className="w-full py-4 bg-rose-50 text-rose-500 rounded-[24px] flex items-center justify-center gap-3 font-black uppercase tracking-[4px] text-[10px] shadow-sm hover:bg-rose-500 hover:text-white transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px] animate-pulse">emergency</span>
          <span>Emergency Calm</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="px-10 pt-6 border-t border-gray-100 flex items-center gap-4 group cursor-pointer" onClick={() => navigate("/profile")}>
        <div className="w-10 h-10 rounded-2xl bg-[#d0e1fb] overflow-hidden border-2 border-white shadow-xl group-hover:scale-105 transition-transform duration-300">
          <img 
            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=00a292&color=fff&bold=true`} 
            alt="User" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div>
          <p className="text-sm font-bold text-[#091426] group-hover:text-[#00a292] transition-colors">
            {user?.name || 'User'}
          </p>
          <Badge variant="subtle" color="teal" size="xs" className="mt-1 opacity-70">OS Active</Badge>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
