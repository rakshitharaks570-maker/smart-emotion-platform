import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import StudentDashboard from './pages/StudentDashboard.tsx';
import Learning from './pages/Learning.tsx';
import EmotionDetection from './pages/EmotionDetection.tsx';
import AdminDashboard from './pages/AdminDashboard.tsx';
import { Brain, GraduationCap, Shield, LogOut, Compass, Settings2 } from 'lucide-react';

interface User {
  name: string;
  email: string;
  role: 'student' | 'admin';
}

function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Shared state for student session
  const [currentEmotion, setCurrentEmotion] = useState<string>('Focused');
  const [progress, setProgress] = useState<number>(65);
  const [emotionLog, setEmotionLog] = useState<{ time: string; emotion: string }[]>([
    { time: '09:05:12', emotion: 'Focused' },
    { time: '09:08:44', emotion: 'Focused' },
    { time: '09:10:02', emotion: 'Confused' },
    { time: '09:12:15', emotion: 'Focused' },
    { time: '09:15:30', emotion: 'Happy' },
  ]);

  const [quizScores, setQuizScores] = useState<{ subject: string; score: number; date: string }[]>([
    { subject: 'Neural Nets', score: 100, date: '2026-06-05' },
    { subject: 'Computer Vision', score: 85, date: '2026-06-03' },
  ]);

  const handleLogin = (role: 'student' | 'admin', email: string, name: string) => {
    setUser({ role, email, name });
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const handleRegister = (email: string, name: string) => {
    setUser({ role: 'student', email, name });
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  const addEmotionLog = (emotion: string) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setEmotionLog(prev => [...prev, { time: timeStr, emotion }]);
  };

  const clearLogs = () => {
    setEmotionLog([]);
  };

  // Header should only be visible when the user is logged in
  const showHeader = user && ['/dashboard', '/learning', '/emotion-detect', '/admin'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans select-none antialiased">
      {/* Dynamic Background Glows */}
      <div className="fixed inset-0 bg-radial from-slate-950 via-slate-900 to-indigo-950 z-0 pointer-events-none" />

      {/* Global Header Navigation Bar */}
      {showHeader && (
        <header className="sticky top-0 z-40 w-full bg-slate-950/60 backdrop-blur-md border-b border-slate-900 shadow-md">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            {/* Logo Group */}
            <div 
              onClick={() => navigate(user.role === 'admin' ? '/admin' : '/dashboard')} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="p-2 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-lg text-white group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-sm md:text-base bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent tracking-tight">
                  Smart Learn
                </span>
                <span className="text-[10px] text-slate-500 font-bold block -mt-1 uppercase tracking-wider">Emotion-Based</span>
              </div>
            </div>

            {/* Links and Nav Controls */}
            <nav className="flex items-center gap-1.5 md:gap-3 text-xs md:text-sm">
              {user.role === 'student' ? (
                <>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className={`px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                      location.pathname === '/dashboard' 
                        ? 'bg-purple-600/15 border border-purple-500/20 text-purple-300' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Compass className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </button>

                  <button
                    onClick={() => navigate('/learning')}
                    className={`px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                      location.pathname === '/learning' 
                        ? 'bg-purple-600/15 border border-purple-500/20 text-purple-300' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span className="hidden sm:inline">Study Room</span>
                  </button>

                  <button
                    onClick={() => navigate('/emotion-detect')}
                    className={`px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                      location.pathname === '/emotion-detect' 
                        ? 'bg-purple-600/15 border border-purple-500/20 text-purple-300' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Settings2 className="w-4 h-4" />
                    <span className="hidden sm:inline">AI Config</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => navigate('/admin')}
                  className={`px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                    location.pathname === '/admin' 
                      ? 'bg-purple-600/15 border border-purple-500/20 text-purple-300' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin Analytics</span>
                </button>
              )}

              {/* User Dropdown Profiling / Logout */}
              <div className="flex items-center gap-2 pl-3 md:pl-5 border-l border-slate-900">
                <div className="text-right hidden md:block">
                  <span className="text-xs font-bold text-slate-300 block">{user.name}</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block -mt-0.5">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 bg-slate-900 hover:bg-slate-850 hover:text-rose-400 text-slate-500 border border-slate-800 rounded-lg transition-all cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </div>
        </header>
      )}

      {/* Main Core Container */}
      <main className="flex-1 relative z-10 w-full overflow-hidden">
        <Routes>
          {/* Guest routes */}
          <Route 
            path="/login" 
            element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace /> : <Register onRegister={handleRegister} />} 
          />

          {/* Student Protected routes */}
          <Route 
            path="/dashboard" 
            element={
              user && user.role === 'student' ? (
                <StudentDashboard
                  studentName={user.name}
                  progress={progress}
                  currentEmotion={currentEmotion}
                  emotionLog={emotionLog}
                  quizScores={quizScores}
                  onSelectEmotion={(emo) => {
                    setCurrentEmotion(emo);
                    addEmotionLog(emo);
                  }}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/learning" 
            element={
              user && user.role === 'student' ? (
                <Learning
                  currentEmotion={currentEmotion}
                  onSelectEmotion={setCurrentEmotion}
                  onAddEmotionLog={addEmotionLog}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/emotion-detect" 
            element={
              user && user.role === 'student' ? (
                <EmotionDetection
                  emotionLog={emotionLog}
                  currentEmotion={currentEmotion}
                  onClearLogs={clearLogs}
                  onSelectEmotion={setCurrentEmotion}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Admin Protected routes */}
          <Route 
            path="/admin" 
            element={
              user && user.role === 'admin' ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Redirect anything else to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>

      {/* Footer Info bar */}
      <footer className="py-4 bg-slate-950/20 border-t border-slate-950 relative z-10 text-center text-[10px] font-semibold text-slate-600 uppercase tracking-wider">
        Smart Emotion-Based Learning Platform © 2026 • Realtime Affective Computing Prototype
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
