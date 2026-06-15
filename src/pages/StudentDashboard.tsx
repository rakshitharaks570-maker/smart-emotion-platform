import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, BookOpen, BarChart3, Award, Brain, Clock, 
  Smile, SmilePlus, ChevronRight, X, AlertCircle, 
  CheckCircle2, Compass, ShieldAlert 
} from 'lucide-react';

interface StudentDashboardProps {
  studentName: string;
  progress: number;
  currentEmotion: string;
  emotionLog: { time: string; emotion: string }[];
  quizScores: { subject: string; score: number; date: string }[];
  onSelectEmotion: (emotion: string) => void;
}

export default function StudentDashboard({
  studentName,
  progress,
  currentEmotion,
  emotionLog,
  quizScores,
  onSelectEmotion
}: StudentDashboardProps) {
  const navigate = useNavigate();
  const [showReport, setShowReport] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScoreResult, setQuizScoreResult] = useState<number | null>(null);

  const emotionsList = [
    { name: 'Focused', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', icon: '🎯' },
    { name: 'Happy', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', icon: '😊' },
    { name: 'Confused', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', icon: '🤔' },
    { name: 'Bored', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20', icon: '🥱' }
  ];

  const quizQuestions = [
    {
      question: "Which neural network architecture is primarily used for facial expression recognition in real-time video streams?",
      options: [
        "Recurrent Neural Networks (RNN)",
        "Convolutional Neural Networks (CNN)",
        "Generative Adversarial Networks (GAN)",
        "Transformers (BERT)"
      ],
      correct: 1
    }
  ];

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === quizQuestions[0].correct;
    setQuizScoreResult(isCorrect ? 100 : 0);
    setQuizSubmitted(true);
  };

  // Calculate circular SVG progress values
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 text-slate-200">
      {/* Welcome & Call-To-Action Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900/60 to-purple-900/60 border border-slate-700/40 p-6 md:p-8 backdrop-blur-md shadow-lg">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none hidden md:block">
          <Compass className="w-full h-full text-indigo-400 p-6" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
            Student Space
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{studentName}</span>!
          </h1>
          <p className="text-slate-300 mt-2 text-sm md:text-base leading-relaxed">
            Ready to explore? The adaptive system is listening to your cognitive patterns. Let's make learning personalized and engaging today.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/learning')}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Learning
            </button>
            <button
              onClick={() => setShowQuiz(true)}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-medium rounded-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Take Quick Quiz
            </button>
            <button
              onClick={() => setShowReport(true)}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-medium rounded-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <BarChart3 className="h-4 w-4" />
              My Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Core Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress Gauge */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center justify-between shadow-xl">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Learning Progress</p>
            <h3 className="text-3xl font-extrabold text-white">{progress}%</h3>
            <p className="text-xs text-slate-400">2 of 3 chapters completed</p>
          </div>
          <div className="relative flex items-center justify-center">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                className="stroke-purple-500"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-sm font-semibold text-purple-300">{progress}%</span>
          </div>
        </div>

        {/* Current Emotion Display */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Cognitive State</p>
              <h3 className="text-2xl font-extrabold text-white flex items-center gap-2 mt-1">
                {currentEmotion} 
                <span className="text-3xl">
                  {emotionsList.find(e => e.name === currentEmotion)?.icon || '💡'}
                </span>
              </h3>
            </div>
            <span className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 border border-indigo-500/20">
              <Brain className="w-5 h-5 animate-pulse" />
            </span>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-800/60">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Simulate State Change</p>
            <div className="flex gap-1.5 flex-wrap">
              {emotionsList.map((em) => (
                <button
                  key={em.name}
                  onClick={() => onSelectEmotion(em.name)}
                  className={`text-xs px-2.5 py-1 rounded-md border transition-all cursor-pointer font-medium ${
                    currentEmotion === em.name 
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 scale-105 shadow-sm' 
                      : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {em.icon} {em.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Streak / Achievements Card */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex items-center gap-5 shadow-xl">
          <div className="p-4 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-2xl text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
            <Award className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Daily Streaks</p>
            <h3 className="text-2xl font-extrabold text-white">5 Days Active</h3>
            <p className="text-xs text-amber-400/90 font-medium">⭐ 1500 XP Gained</p>
          </div>
        </div>
      </div>

      {/* Recommended Lessons */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-400" />
            Your Study Syllabus
          </h2>
          <span className="text-xs text-purple-400 font-semibold flex items-center gap-0.5 hover:underline cursor-pointer">
            View All Syllabus <ChevronRight className="w-4 h-4" />
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-950/30 border border-slate-800/60 rounded-xl hover:border-slate-700/80 transition-all">
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold text-sm">
                01
              </span>
              <div>
                <h4 className="font-semibold text-slate-200 text-sm md:text-base">Intro to Deep Facial Feature Analysis</h4>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3.5 h-3.5" /> 15 mins • Computer Vision
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md font-semibold">
              Completed
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/30 border border-slate-800/60 rounded-xl hover:border-slate-700/80 transition-all">
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center font-bold text-sm">
                02
              </span>
              <div>
                <h4 className="font-semibold text-slate-200 text-sm md:text-base">Emotion AI: Dynamic Classroom Tuning</h4>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3.5 h-3.5" /> 20 mins • Adaptive Systems
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-md font-semibold animate-pulse">
              In Progress
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950/30 border border-slate-800/60 rounded-xl opacity-60">
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 border border-slate-700/50 flex items-center justify-center font-bold text-sm">
                03
              </span>
              <div>
                <h4 className="font-semibold text-slate-400 text-sm md:text-base">Privacy & Ethics in Emotion Classification</h4>
                <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3.5 h-3.5" /> 10 mins • Security
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 text-xs bg-slate-800/50 border border-slate-700 text-slate-500 rounded-md font-semibold">
              Locked
            </span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE MODAL: Quiz */}
      {showQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl p-6 relative">
            <button 
              onClick={() => { setShowQuiz(false); setQuizSubmitted(false); setSelectedAnswer(null); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Interactive Lesson Quiz</h3>
            </div>

            {!quizSubmitted ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-300 font-medium leading-relaxed">
                  {quizQuestions[0].question}
                </p>
                <div className="space-y-2.5">
                  {quizQuestions[0].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedAnswer(idx)}
                      className={`w-full text-left p-3.5 rounded-lg border text-sm transition-all cursor-pointer ${
                        selectedAnswer === idx 
                          ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-sm' 
                          : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <span className="inline-block w-6 text-xs font-bold text-slate-500 uppercase">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleQuizSubmit}
                  disabled={selectedAnswer === null}
                  className={`w-full py-2.5 mt-2 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                    selectedAnswer === null 
                      ? 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white cursor-pointer shadow-lg'
                  }`}
                >
                  Submit Quiz Answers
                </button>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                {quizScoreResult === 100 ? (
                  <div className="inline-flex p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full mb-2">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                ) : (
                  <div className="inline-flex p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full mb-2">
                    <ShieldAlert className="w-12 h-12" />
                  </div>
                )}
                
                <h4 className="text-xl font-bold text-white">
                  {quizScoreResult === 100 ? 'Excellent Job! 100%' : 'Keep Reviewing! 0%'}
                </h4>
                <p className="text-sm text-slate-400 max-w-sm mx-auto">
                  {quizScoreResult === 100 
                    ? 'You answered the CNN question correctly. This is critical for facial features recognition.' 
                    : 'The correct answer is CNN (Convolutional Neural Network) because of their spatial feature extraction capabilities.'}
                </p>
                
                <button
                  onClick={() => { setShowQuiz(false); setQuizSubmitted(false); setSelectedAnswer(null); }}
                  className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg text-sm transition-all cursor-pointer"
                >
                  Close Quiz Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* INTERACTIVE MODAL: Report/Analytics */}
      {showReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowReport(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Student Analytics & Engagement Report</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-xl">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Active Time</span>
                <span className="text-2xl font-bold text-white mt-1 block">4.5 Hours</span>
                <span className="text-xs text-purple-400 font-medium">🚀 12% higher than class average</span>
              </div>
              <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-xl">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Average Emotion</span>
                <span className="text-2xl font-bold text-emerald-400 mt-1 block">Focused (72%)</span>
                <span className="text-xs text-slate-400">Calculated over last 5 sessions</span>
              </div>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="bg-slate-950/50 border border-slate-800/80 p-4 rounded-xl mb-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Cognitive State Flow (Historical Logs)</p>
              
              <div className="h-48 relative flex items-end">
                {/* Visual Chart */}
                <svg className="w-full h-full" viewBox="0 0 500 150">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="50" y1="20" x2="480" y2="20" stroke="#1e293b" strokeDasharray="3" />
                  <line x1="50" y1="60" x2="480" y2="60" stroke="#1e293b" strokeDasharray="3" />
                  <line x1="50" y1="100" x2="480" y2="100" stroke="#1e293b" strokeDasharray="3" />
                  <line x1="50" y1="130" x2="480" y2="130" stroke="#334155" />

                  {/* Y Axis Labels */}
                  <text x="10" y="25" fill="#64748b" className="text-[10px] font-semibold">100%</text>
                  <text x="10" y="65" fill="#64748b" className="text-[10px] font-semibold">50%</text>
                  <text x="10" y="105" fill="#64748b" className="text-[10px] font-semibold">25%</text>
                  <text x="10" y="135" fill="#64748b" className="text-[10px] font-semibold">0%</text>

                  {/* Filled Area */}
                  <path
                    d="M 50 130 L 100 80 L 180 50 L 260 95 L 340 40 L 420 30 L 480 35 L 480 130 Z"
                    fill="url(#chartGlow)"
                  />
                  
                  {/* Chart Line */}
                  <path
                    d="M 50 130 L 100 80 L 180 50 L 260 95 L 340 40 L 420 30 L 480 35"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Nodes */}
                  <circle cx="100" cy="80" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                  <circle cx="180" cy="50" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                  <circle cx="260" cy="95" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                  <circle cx="340" cy="40" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                  <circle cx="420" cy="30" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                  <circle cx="480" cy="35" r="4" fill="#a78bfa" stroke="#1e1b4b" strokeWidth="2" />
                </svg>
              </div>
              <div className="flex justify-between pl-12 pr-4 text-[10px] text-slate-500 font-bold uppercase mt-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

            {/* Recent Logs Table */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Recent Emotion logs</p>
              <div className="max-h-36 overflow-y-auto border border-slate-800 rounded-lg">
                <table className="w-full text-xs text-left text-slate-400">
                  <thead className="bg-slate-950/60 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-2">Timestamp</th>
                      <th className="px-4 py-2">Emotion Class</th>
                      <th className="px-4 py-2">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {emotionLog.slice(-5).reverse().map((log, idx) => (
                      <tr key={idx} className="hover:bg-slate-950/30">
                        <td className="px-4 py-2">{log.time}</td>
                        <td className="px-4 py-2 font-medium text-slate-200">
                          {log.emotion}
                        </td>
                        <td className="px-4 py-2 text-purple-400">92%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
