import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ExerciseList from "./pages/Exercises/ExerciseList";
import ExerciseForm from "./pages/Exercises/ExerciseForm";
import TryoutList from "./pages/Tryout/TryoutList";
import TryoutForm from "./pages/Tryout/TryoutForm";
import './App.css';

import DashboardLayout from "./components/DashboardLayout";
import { Toaster } from "react-hot-toast";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Exercises Routes */}
          <Route path="exercises" element={<ExerciseList />} />
          <Route path="exercises/new" element={<ExerciseForm />} />
          <Route path="exercises/:id" element={<ExerciseForm />} />

          {/* Tryout Routes */}
          <Route path="tryout" element={<TryoutList />} />
          <Route path="tryout/new" element={<TryoutForm />} />
          <Route path="tryout/:id" element={<TryoutForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
