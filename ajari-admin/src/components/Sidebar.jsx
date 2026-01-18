import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    GraduationCap
} from "lucide-react";
import Logo from "../assets/logo-ajari.png";

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: BookOpen, label: "Latihan Soal", path: "/exercises" },
        { icon: GraduationCap, label: "Try Out", path: "/tryout" },
        { icon: Users, label: "Pengguna", path: "/users" },
        { icon: Settings, label: "Pengaturan", path: "/settings" },
    ];

    const handleLogout = () => {
        navigate("/login");
    };

    return (
        <aside
            className={`bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col transition-all duration-300 ease-in-out ${collapsed ? "w-20" : "w-72"
                }`}
        >
            {/* Header */}
            <div className="h-20 flex items-center px-6 border-b border-gray-100 relative mb-2">
                {/* Expanded Logo */}
                <div
                    className={`flex items-center gap-3 transition-all duration-300 overflow-hidden whitespace-nowrap ${collapsed ? "w-0 opacity-0" : "w-full opacity-100"
                        }`}
                >
                    <img src={Logo} alt="Ajari Logo" className="h-8 object-contain" />
                    <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200">
                        ADMIN
                    </span>
                </div>

                {/* Collapsed Logo (Icon Only) */}
                <div
                    className={`absolute left-1/2 -translate-x-1/2 transition-all duration-300 ${collapsed ? "opacity-100 scale-100" : "opacity-0 scale-0 pointer-events-none"
                        }`}
                >
                    <div className="w-10 h-10 rounded-xl bg-[#279DDC]/10 flex items-center justify-center text-[#279DDC]">
                        <GraduationCap size={24} />
                    </div>
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-1.5 shadow-sm text-gray-500 hover:text-[#279DDC] hover:border-[#279DDC]/50 transition-colors z-10"
                >
                    {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden
              ${isActive
                                ? "bg-[#279DDC]/5 text-[#279DDC]"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }
            `}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#279DDC] rounded-r-full" />
                                )}
                                <item.icon
                                    size={22}
                                    className={`transition-colors shrink-0 ${collapsed ? "mx-auto" : ""} ${isActive ? "text-[#279DDC]" : "text-slate-400 group-hover:text-slate-600"}`}
                                />

                                <span
                                    className={`font-medium text-sm whitespace-nowrap transition-all duration-300 origin-left ${collapsed ? "w-0 opacity-0 scale-90" : "w-auto opacity-100 scale-100 ml-1"
                                        }`}
                                >
                                    {item.label}
                                </span>

                                {/* Tooltip for collapsed state */}
                                {collapsed && (
                                    <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                                        {item.label}
                                    </div>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={handleLogout}
                    className={`
            flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors group relative overflow-hidden
            ${collapsed ? "justify-center" : ""}
          `}
                >
                    <LogOut size={22} className="shrink-0" />
                    <span
                        className={`font-medium text-sm whitespace-nowrap transition-all duration-300 ${collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                            }`}
                    >
                        Keluar
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
