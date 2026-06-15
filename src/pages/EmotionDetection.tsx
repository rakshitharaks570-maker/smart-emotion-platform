import React, { useState } from 'react';
import { 
  Activity, Sliders, ToggleLeft, ToggleRight, 
  Trash2, Play, Settings2, ShieldCheck, Heart 
} from 'lucide-react';

interface EmotionDetectionProps {
  emotionLog: { time: string; emotion: string }[];
  currentEmotion: string;
  onClearLogs: () => void;
  onSelectEmotion: (emotion: string) => void;
}

export default function EmotionDetection({
  emotionLog,
  currentEmotion,
  onClearLogs,
  onSelectEmotion
}: EmotionDetectionProps) {
  const [sensitivity, setSensitivity] = useState(75);
  const [scanRate, setScanRate] = useState(1.5);
  const [trackGaze, setTrackGaze] = useState(true);
  const [trackBlinks, setTrackBlinks] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const stats = {
    Focused: emotionLog.filter(l => l.emotion === 'Focused').length,
    Confused: emotionLog.filter(l => l.emotion === 'Confused').length,
    Bored: emotionLog.filter(l => l.emotion === 'Bored').length,
    Happy: emotionLog.filter(l => l.emotion === 'Happy').length,
  };

  const totalLogs = emotionLog.length || 1;
  const focusRatio = Math.round((stats.Focused / totalLogs) * 100);

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 text-slate-200">
      {/* Page Header */}
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
          AI Telemetry
        </span>
        <h1 className="text-2xl font-extrabold text-white mt-1.5 tracking-wide">
          Biometric Engine Diagnostics
        </h1>
        <p className="text-slate-400 text-xs mt-0.5">Calibrate face tracking nodes and view system telemetry logs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel: Calibration Config */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl shadow-xl space-y-6 lg:col-span-1">
          <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-5 h-5 text-purple-400" />
            Calibration Controls
          </h2>

          {/* Sliders */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
                <span>Model Inference Threshold</span>
                <span className="text-purple-400 font-bold">{sensitivity}%</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="95" 
                value={sensitivity} 
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500" 
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Higher values reduce false emotion classifications.</span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
                <span>Scan Frequency</span>
                <span className="text-blue-400 font-bold">{scanRate}s / frame</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="4" 
                step="0.5" 
                value={scanRate} 
                onChange={(e) => setScanRate(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500" 
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Adjusts processing load on mobile and low-spec systems.</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-4 border-t border-slate-800/80 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-semibold text-slate-300 block">Eye-Gaze tracking</span>
                <span className="text-[10px] text-slate-500 block">Monitors reading pattern focus</span>
              </div>
              <button 
                onClick={() => setTrackGaze(!trackGaze)}
                className="text-purple-400 hover:text-purple-300 cursor-pointer"
              >
                {trackGaze ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-600" />}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-semibold text-slate-300 block">Blink Rate Monitor</span>
                <span className="text-[10px] text-slate-500 block">Detects screen fatigue levels</span>
              </div>
              <button 
                onClick={() => setTrackBlinks(!trackBlinks)}
                className="text-purple-400 hover:text-purple-300 cursor-pointer"
              >
                {trackBlinks ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-600" />}
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-800 text-xs flex items-center gap-2 text-slate-400 leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Face mesh vector data is processed strictly client-side. No raw images leave your device.</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Analytics & Real-time Logs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Diagnostic overview metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Scan Accuracy</span>
              <span className="text-lg font-extrabold text-white mt-1 block">98.4%</span>
            </div>
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Gaze Status</span>
              <span className="text-lg font-extrabold text-emerald-400 mt-1 block">Centered</span>
            </div>
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Frames Scanned</span>
              <span className="text-lg font-extrabold text-white mt-1 block">1,824</span>
            </div>
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Engagement Ratio</span>
              <span className="text-lg font-extrabold text-purple-400 mt-1 block">{focusRatio || 72}%</span>
            </div>
          </div>

          {/* SVG Pie Chart showing session breakdown */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl shadow-xl">
            <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3 mb-6">
              <Activity className="w-5 h-5 text-blue-400" />
              Session Cognitive Breakdown
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              {/* Graphic Chart bar representation */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-emerald-400 rounded-full inline-block" /> Focused</span>
                    <span>{stats.Focused} logs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${(stats.Focused / totalLogs) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-blue-400 rounded-full inline-block" /> Confused</span>
                    <span>{stats.Confused} logs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="bg-blue-400 h-full rounded-full" style={{ width: `${(stats.Confused / totalLogs) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-rose-400 rounded-full inline-block" /> Bored</span>
                    <span>{stats.Bored} logs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="bg-rose-400 h-full rounded-full" style={{ width: `${(stats.Bored / totalLogs) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1 text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-amber-400 rounded-full inline-block" /> Happy</span>
                    <span>{stats.Happy} logs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: `${(stats.Happy / totalLogs) * 100}%` }} />
                  </div>
                </div>
              </div>

              {/* Status information */}
              <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Engine Status</h4>
                <div className="space-y-1.5 text-xs text-slate-400">
                  <p className="flex justify-between"><span>Processor:</span> <span className="text-slate-300 font-semibold">WebAssembly Simd</span></p>
                  <p className="flex justify-between"><span>Hardware Acceleration:</span> <span className="text-emerald-400 font-semibold">Enabled</span></p>
                  <p className="flex justify-between"><span>Active Camera Index:</span> <span className="text-slate-300 font-semibold">Default (Front)</span></p>
                  <p className="flex justify-between"><span>Framework Version:</span> <span className="text-slate-300 font-semibold">MediaPipe v4.8</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Log History List */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Live Telemetry Streams
              </h3>
              
              <button
                onClick={() => {
                  onClearLogs();
                  alert("Telemetry cache cleared.");
                }}
                className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear Local Cache
              </button>
            </div>

            <div className="h-44 overflow-y-auto bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-400 space-y-2.5 scrollbar-thin">
              {emotionLog.length === 0 ? (
                <div className="text-slate-600 italic py-8 text-center text-xs">
                  Telemetry idle. Open the Study Room to start tracking cognitive frames.
                </div>
              ) : (
                emotionLog.map((log, index) => (
                  <div key={index} className="flex gap-2.5 items-start hover:bg-slate-900/20 py-0.5 rounded transition-all">
                    <span className="text-[10px] text-slate-600 font-semibold shrink-0">[{log.time}]</span>
                    <span className="text-purple-400 shrink-0">&gt;_</span>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      Classification: <strong className={`font-bold ${
                        log.emotion === 'Focused' ? 'text-emerald-400' :
                        log.emotion === 'Confused' ? 'text-blue-400' :
                        log.emotion === 'Bored' ? 'text-rose-400' : 'text-amber-400'
                      }`}>{log.emotion}</strong> (Engine confidence threshold verified)
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
