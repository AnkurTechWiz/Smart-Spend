import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ExpenseProvider } from "./context/ExpenseContext";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ExpensePage from "./pages/ExpensePage";
import UploadPage from "./pages/UploadPage";
import ChatbotPage from "./pages/ChatbotPage";

import "./index.css";

const ProtectedLayout = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <ExpenseProvider>
      <div className="flex h-screen bg-background relative overflow-hidden">
        {/* Aurora Ambient Background Effect */}
        <div className="absolute inset-0 bg-mesh-glow opacity-30 animate-aurora-shift pointer-events-none"></div>

        {/* Floating Glass Sidebar */}
        <div className="z-20 p-4 shrink-0 h-full flex flex-col">
          <Sidebar />
        </div>

        <div className="flex-1 flex flex-col min-w-0 z-10 h-full overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto px-4 md:px-8 pb-8 pt-4">
            <Outlet />
          </main>
        </div>
      </div>
    </ExpenseProvider>
  );
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

const App = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignupPage />
              </PublicRoute>
            }
          />
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/expenses" element={<ExpensePage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/chat" element={<ChatbotPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
