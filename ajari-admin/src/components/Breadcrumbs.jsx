import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split("/").filter((x) => x);

    const routeNameMap = {
        "dashboard": "Dashboard",
        "exercises": "Latihan Soal",
        "new": "Buat Paket",
        "create": "Buat Paket",
        "edit": "Edit Paket",
        "users": "Pengguna",
        "settings": "Pengaturan"
    };

    // Don't show on dashboard root since it's the home
    if (pathnames.length === 0) return null;

    return (
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6 font-inter">
            <Link to="/dashboard" className="flex items-center hover:text-slate-700 transition-colors">
                <Home size={14} />
            </Link>

            {pathnames.length > 0 && <ChevronRight size={12} className="text-slate-400" />}

            {pathnames.map((name, index) => {
                const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
                const isLast = index === pathnames.length - 1;
                const displayName = routeNameMap[name] || name;

                // If it's an ID (long string/number), show specific text or skip
                // Simple heuristic: if it looks like a long ID, maybe show "Detail" or keep logic simple
                if (name.length > 20) return null;

                return (
                    <div key={name} className="flex items-center gap-2">
                        {isLast ? (
                            <span className="text-[#279DDC] font-bold">{displayName}</span>
                        ) : (
                            <Link
                                to={routeTo}
                                className="hover:text-slate-700 transition-colors"
                            >
                                {displayName}
                            </Link>
                        )}
                        {!isLast && <ChevronRight size={12} className="text-slate-400" />}
                    </div>
                );
            })}
        </div>
    );
};

export default Breadcrumbs;
