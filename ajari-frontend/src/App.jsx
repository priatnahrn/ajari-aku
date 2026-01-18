import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast"; // ✅ import Toaster di sini

import Home from "./pages/home";
import Register from "./features/auth/Register";
import Login from "./features/auth/Login";
import ForgotPassword from "./features/auth/ForgotPassword";
import Langganan from "./pages/Langganan";
import Blog from "./pages/Blog";
import TryOut from "./pages/TryOut";
import About from "./pages/About";
import LengkapiProfil from "./features/auth/LengkapiProfil";
import Dashboard from "./features/dashboard/Dashboard";
import MateriPage from "./features/materi/MateriPembelajaran";
import MateriDetail from "./features/materi/MateriDetail";
import Riwayat from "./pages/Riwayat";
import Latihan from "./pages/Latihan";
import LatihanDetail from "./pages/LatihanDetail";
import QuizResult from "./pages/QuizResult"; // 🆕
import QuizSession from "./pages/QuizSession"; // 🆕
import { AuthProvider, useAuth } from "./context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* ✅ Pasang toaster di luar Routes biar global */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "12px",
              background: "#fff",
              color: "#0f172a",
              fontWeight: "600",
              boxShadow: "0 4px 14px rgba(39,157,220,0.15)",
            },
            success: {
              iconTheme: {
                primary: "#279DDC",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
          }}
        />

        {/* Semua route kamu */}
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/lupa-password" element={<ForgotPassword />} />
          <Route path="/langganan" element={<Langganan />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/tryout" element={<TryOut />} />
          <Route path="/tentang" element={<About />} />

          {/* 🔒 Halaman yang perlu login */}
          <Route
            path="/lengkapi-profil"
            element={
              <ProtectedRoute>
                <LengkapiProfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materi"
            element={
              <ProtectedRoute>
                <MateriPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/materi/:id"
            element={
              <ProtectedRoute>
                <MateriDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/materi/:id/sub/:subId"
            element={
              <ProtectedRoute>
                <MateriDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/riwayat-tryout"
            element={
              <ProtectedRoute>
                <Riwayat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/riwayat-latihan"
            element={
              <ProtectedRoute>
                <Riwayat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/latihan-soal"
            element={
              <ProtectedRoute>
                <Latihan />
              </ProtectedRoute>
            }
          />
          <Route
            path="/latihan-soal/kategori/:categoryId"
            element={
              <ProtectedRoute>
                <Latihan />
              </ProtectedRoute>
            }
          />


          <Route
            path="/latihan-soal/paket/:id"
            element={
              <ProtectedRoute>
                <LatihanDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/latihan-soal/sesi/:id"
            element={
              <ProtectedRoute>
                <QuizSession />
              </ProtectedRoute>
            }
          />
          <Route
            path="/latihan-soal/hasil/:id"
            element={
              <ProtectedRoute>
                <QuizResult />
              </ProtectedRoute>
            }
          />

          {/* Tryout Routes */}
          <Route
            path="/tryout/start/:id"
            element={
              <ProtectedRoute>
                <LatihanDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tryout/sesi/:id"
            element={
              <ProtectedRoute>
                <QuizSession />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tryout/hasil/:id"
            element={
              <ProtectedRoute>
                <QuizResult />
              </ProtectedRoute>
            }
          />

          {/* 🚧 Fallback ke home */}
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
