import { useState, useEffect } from "react";
import { Bell, Search, User, ChevronDown } from "lucide-react";

const Header = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Get user data from localStorage
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
            {/* Search Bar (Optional decoration for now) */}
            <div className="flex items-center gap-2 text-gray-400 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 w-64 md:w-80">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Cari sesuatu..."
                    className="bg-transparent border-none outline-none text-sm w-full text-gray-600 placeholder-gray-400"
                />
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6">
                {/* Notifications */}
                <button className="relative text-gray-500 hover:text-[#279DDC] transition-colors">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-gray-800 leading-tight">
                            {user?.fullName || "Admin User"}
                        </p>
                        <p className="text-xs text-gray-500 font-medium">
                            {user?.role === "SUPER_ADMIN" ? "Super Admin" : "Administrator"}
                        </p>
                    </div>

                    <button className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                            {user?.photoUrl ? (
                                <img src={user.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={18} className="text-gray-500" />
                            )}
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
