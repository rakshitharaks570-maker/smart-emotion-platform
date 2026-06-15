import React, { useState } from 'react';
import { 
  Users, Brain, GraduationCap, Award, Search, 
  AlertCircle, Send, TrendingUp, Filter, CheckCircle2, ChevronRight 
} from 'lucide-react';

interface StudentData {
  id: string;
  name: string;
  email: string;
  progress: number;
  lastActive: string;
  currentEmotion: string;
  avgQuizScore: number;
  status: 'active' | 'idle' | 'offline';
}

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);

  // Mock Students data
  const students: StudentData[] = [
    { id: '1', name: 'Alex Carter', email: 'alex.carter@student.com', progress: 65, lastActive: '2 mins ago', currentEmotion: 'Focused', avgQuizScore: 85, status: 'active' },
    { id: '2', name: 'Jordan Patel', email: 'jordan.patel@student.com', progress: 42, lastActive: '10 mins ago', currentEmotion: 'Confused', avgQuizScore: 70, status: 'active' },
    { id: '3', name: 'Taylor Reed', email: 'taylor.reed@student.com', progress: 90, lastActive: 'Yesterday', currentEmotion: 'Happy', avgQuizScore: 95, status: 'idle' },
    { id: '4', name: 'Casey Morgan', email: 'casey.morgan@student.com', progress: 15, lastActive: '15 mins ago', currentEmotion: 'Bored', avgQuizScore: 60, status: 'active' },
    { id: '5', name: 'Morgan Taylor', email: 'morgan.t@student.com', progress: 0, lastActive: '3 days ago', currentEmotion: 'Focused', avgQuizScore: 0, status: 'offline' }
  ];

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalStudents: students.length,
    activeNow: students.filter(s => s.status === 'active').length,
    classroomFocus: 78,
    avgClassScore: 78,
  };

  const handleSendTip = (name: string) => {
    alert(`A re-engagement prompt and interactive review challenge has been dispatched to ${name}.`);
  };

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 text-slate-200">
      {/* Page Header */}
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
          Admin Control Center
        </span>
        <h1 className="text-2xl font-extrabold text-white mt-1.5 tracking-wide">
          Classroom Analytics Console
        </h1>
        <p className="text-slate-400 text-xs mt-0.5">Monitor student cognitive states, progress metrics, and quiz parameters</p>
      </div>

      {/* Classroom Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Students</span>
            <span className="text-2xl font-extrabold text-white mt-0.5 block">{stats.totalStudents}</span>
            <span className="text-[10px] text-blue-400 font-medium">● {stats.activeNow} Active Session Users</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Classroom Focus</span>
            <span className="text-2xl font-extrabold text-white mt-0.5 block">{stats.classroomFocus}%</span>
            <span className="text-[10px] text-emerald-400 font-medium">📈 +4.2% Focus Growth</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Average Quiz Score</span>
            <span className="text-2xl font-extrabold text-white mt-0.5 block">{stats.avgClassScore}%</span>
            <span className="text-[10px] text-slate-400">Class threshold target 80%</span>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex items-center gap-4 shadow-xl">
          <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Syllabus Progress</span>
            <span className="text-2xl font-extrabold text-white mt-0.5 block">54%</span>
            <span className="text-[10px] text-amber-400 font-medium">On track for Schedule</span>
          </div>
        </div>
      </div>

      {/* Analytics Reports & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Custom SVG Donut Chart */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl shadow-xl lg:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">
              Aggregate Classroom Cognitive Profile
            </h3>
            
            {/* SVG Donut */}
            <div className="flex justify-center items-center relative py-6">
              <svg className="w-44 h-44" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#0f172a" strokeWidth="12" />
                
                {/* Focused: 60% (circumference = 238.76, 60% = 143.25) */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#34d399" strokeWidth="12" 
                  strokeDasharray="238.76" strokeDashoffset="95.5" strokeLinecap="round" />

                {/* Confused: 15% (15% = 35.81) */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#60a5fa" strokeWidth="12" 
                  strokeDasharray="238.76" strokeDashoffset="59.7" transform="rotate(216 50 50)" strokeLinecap="round" />

                {/* Bored: 15% */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#fb7185" strokeWidth="12" 
                  strokeDasharray="238.76" strokeDashoffset="59.7" transform="rotate(270 50 50)" strokeLinecap="round" />

                {/* Happy: 10% (10% = 23.87) */}
                <circle cx="50" cy="50" r="38" fill="transparent" stroke="#fbbf24" strokeWidth="12" 
                  strokeDasharray="238.76" strokeDashoffset="214.9" transform="rotate(324 50 50)" strokeLinecap="round" />
              </svg>
              
              <div className="absolute text-center">
                <span className="text-2xl font-extrabold text-white">78%</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Avg Focus</span>
              </div>
            </div>
          </div>

          {/* Legends */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-400 shrink-0" />
              <span className="text-slate-400">Focused (60%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-blue-400 shrink-0" />
              <span className="text-slate-400">Confused (15%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-rose-400 shrink-0" />
              <span className="text-slate-400">Bored (15%)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-400 shrink-0" />
              <span className="text-slate-400">Happy/Neutral (10%)</span>
            </div>
          </div>
        </div>

        {/* Custom SVG Bar Chart */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl shadow-xl lg:col-span-7 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Classroom Lesson Completion Rates (Chapters)
          </h3>

          <div className="h-44 relative flex items-end justify-between px-4">
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:100%_40px] opacity-10" />

            <div className="flex flex-col items-center gap-2 w-12">
              <div className="w-8 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg h-36 relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-blue-400">90%</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase">Chap 1</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-12">
              <div className="w-8 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg h-24 relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-blue-400">65%</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase">Chap 2</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-12">
              <div className="w-8 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg h-12 relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-blue-400">30%</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase">Chap 3</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-12">
              <div className="w-8 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg h-6 relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] font-bold text-blue-400">15%</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase">Chap 4</span>
            </div>
          </div>
          
          <div className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl text-xs text-slate-400 leading-relaxed">
            🚀 Chapter 1 shows the highest completion velocity (90%), with Chapter 2 tracking on schedule for all students.
          </div>
        </div>
      </div>

      {/* Student Roster Table */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white tracking-wide">
            Student Roster & Realtime State
          </h2>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student or email..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950/50 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-xs"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto border border-slate-850 rounded-xl">
          <table className="w-full text-xs text-left text-slate-400">
            <thead className="bg-slate-950/60 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-800">
              <tr>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Syllabus Progress</th>
                <th className="px-6 py-3">Current Emotion</th>
                <th className="px-6 py-3">Avg Quiz Score</th>
                <th className="px-6 py-3">Last Active</th>
                <th className="px-6 py-3 text-right">Adaptive Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredStudents.map((student) => (
                <tr 
                  key={student.id} 
                  className="hover:bg-slate-950/20 transition-all cursor-pointer"
                  onClick={() => setSelectedStudent(student)}
                >
                  <td className="px-6 py-4 flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${
                      student.status === 'active' ? 'bg-emerald-400' :
                      student.status === 'idle' ? 'bg-amber-400' : 'bg-slate-600'
                    }`} />
                    <div>
                      <span className="font-semibold text-slate-200 block">{student.name}</span>
                      <span className="text-[10px] text-slate-500">{student.email}</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: `${student.progress}%` }} />
                      </div>
                      <span className="font-semibold text-slate-300">{student.progress}%</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      student.currentEmotion === 'Focused' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' :
                      student.currentEmotion === 'Confused' ? 'text-blue-400 bg-blue-500/10 border-blue-500/20 animate-pulse' :
                      student.currentEmotion === 'Bored' ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' :
                      'text-amber-400 bg-amber-500/10 border-amber-500/20'
                    }`}>
                      {student.currentEmotion}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-semibold text-slate-300">
                    {student.avgQuizScore}%
                  </td>

                  <td className="px-6 py-4 text-slate-500 font-medium">
                    {student.lastActive}
                  </td>

                  <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    {student.currentEmotion === 'Bored' || student.currentEmotion === 'Confused' ? (
                      <button
                        onClick={() => handleSendTip(student.name)}
                        className="py-1 px-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded font-semibold text-[10px] flex items-center gap-1 ml-auto cursor-pointer shadow-md active:scale-95 transition-all"
                      >
                        <Send className="w-3 h-3" />
                        Send Support
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Stable State</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Student detailed snapshot */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedStudent(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <span className="text-xl font-bold">×</span>
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white">
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{selectedStudent.name}</h3>
                <p className="text-xs text-slate-500">{selectedStudent.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2.5 text-xs text-slate-400">
                <p className="flex justify-between"><span>Engagement Status:</span> <span className="font-semibold text-slate-200">{selectedStudent.status}</span></p>
                <p className="flex justify-between"><span>Last Classroom Activity:</span> <span className="font-semibold text-slate-200">{selectedStudent.lastActive}</span></p>
                <p className="flex justify-between"><span>Average Quiz Performance:</span> <span className="font-semibold text-purple-400">{selectedStudent.avgQuizScore}%</span></p>
                <p className="flex justify-between"><span>Chapter 2 Progress Rate:</span> <span className="font-semibold text-slate-200">{selectedStudent.progress}%</span></p>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => {
                    alert(`Direct learning chat initialized with ${selectedStudent.name}.`);
                    setSelectedStudent(null);
                  }}
                  className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-lg text-xs transition-all cursor-pointer text-center"
                >
                  Initiate Direct Chat
                </button>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg text-xs transition-all cursor-pointer"
                >
                  Close Snapshot
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
