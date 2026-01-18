import { useState, useEffect } from "react";
import { getDashboardData } from "../services/api";
import { Users, BookOpen, Layers, CheckCircle, TrendingUp, AlertCircle, Clock } from "lucide-react";

/**
 * Helper to get time ago
 */
const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " tahun";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " bulan";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " hari";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " jam";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " menit";
    return Math.floor(seconds) + " detik";
};

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentUsers, setRecentUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getDashboardData();
                if (response.data && response.data.adminStats) {
                    setStats(response.data.adminStats.overview);
                    setRecentUsers(response.data.adminStats.recentUsers);
                } else if (response.data && response.data.user) {
                    // Fallback if not admin role, show basic stats if available
                    // But for this admin panel, we expect adminStats
                    setStats({
                        totalUsers: 0,
                        totalMateri: 0,
                        totalChapters: 0,
                        totalQuizzes: 0,
                        totalAttempts: 0,
                        activeUsers: 0
                    });
                } else {
                    setError("Data dashboard tidak tersedia");
                }
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
                setError("Gagal memuat data dashboard. Pastikan Anda login sebagai Admin.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#279DDC]"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
                <AlertCircle />
                <p>{error}</p>
            </div>
        );
    }

    const statCards = [
        {
            title: "Total Pengguna",
            value: stats?.totalUsers || 0,
            icon: Users,
            color: "text-blue-600",
        },
        {
            title: "Materi Aktif",
            value: stats?.totalMateri || 0,
            icon: BookOpen,
            color: "text-emerald-600",
        },
        {
            title: "Total Chapter",
            value: stats?.totalChapters || 0,
            icon: Layers,
            color: "text-purple-600",
        },
        {
            title: "Total Kuis",
            value: stats?.totalQuizzes || 0,
            icon: CheckCircle,
            color: "text-orange-600",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                <p className="text-slate-500">Ringkasan aktivitas platform hari ini</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 transition-all hover:border-[#279DDC]/50">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg border border-gray-100 bg-gray-50`}>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <span className="text-slate-500 text-xs font-medium border border-gray-200 px-2.5 py-1 rounded-full">Total</span>
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
                        <p className="text-slate-500 text-sm">{stat.title}</p>
                    </div>
                ))}
            </div>

            {/* Recent Users Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">Pengguna Terbaru</h2>
                    <button className="text-[#279DDC] text-sm font-medium hover:underline">Lihat Semua</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200 text-slate-600 text-xs uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-4">Nama Lengkap</th>
                                <th className="px-6 py-4">Email</th>
                                <th className="px-6 py-4">Bergabung</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {recentUsers.length > 0 ? (
                                recentUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">{user.fullName}</td>
                                        <td className="px-6 py-4 text-slate-600">{user.email}</td>
                                        <td className="px-6 py-4 text-slate-500 flex items-center gap-2">
                                            <Clock size={14} />
                                            {timeAgo(user.createdAt)} yang lalu
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                        Belum ada pengguna baru.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

