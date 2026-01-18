import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

import Breadcrumbs from "./Breadcrumbs";
import { useLocation } from "react-router-dom";

const DashboardLayout = () => {
    const location = useLocation();
    // Exercise Form handles its own breadcrumbs inside the sticky header
    // Route paths: /exercises/new and /exercises/:id
    const hideGlobalBreadcrumbs = location.pathname === "/exercises/new" || /^\/exercises\/[^/]+$/.test(location.pathname);

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0">
                <Header />
                <div className="flex-1 overflow-auto p-8">
                    {!hideGlobalBreadcrumbs && <Breadcrumbs />}
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
