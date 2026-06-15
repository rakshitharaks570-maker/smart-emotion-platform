import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, CameraOff, Brain, Sparkles, AlertTriangle, 
  HelpCircle, CheckCircle, Lightbulb, Play, Pause, ChevronRight, HelpCircle as HelpIcon
} from 'lucide-react';

interface LearningProps {
  currentEmotion: string;
  onSelectEmotion: (emotion: string) => void;
  onAddEmotionLog: (emotion: string) => void;
}

export default function Learning({ currentEmotion, onSelectEmotion, onAddEmotionLog }: LearningProps) {
  const [useWebcam, setUseWebcam] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'sandbox'>('content');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  // Webcam stream management
  useEffect(() => {
    let stream: MediaStream | null = null;
    
    if (useWebcam) {
      navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play().catch(err => console.log("Play failed", err));
          }
        })
        .catch((err) => {
          console.error("Error accessing webcam: ", err);
          setUseWebcam(false);
          alert("Webcam access denied or unavailable. Falling back to simulated AI avatar scanner.");
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [useWebcam]);

  // Canvas facial mesh scanner loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;
    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick++;

      // 1. Draw Face Scanner Bounding Box
      const boxWidth = 140;
      const boxHeight = 160;
      const boxX = (width - boxWidth) / 2;
      const boxY = (height - boxHeight) / 2 - 10;

      // Pulse color based on emotion
      let scanColor = 'rgba(139, 92, 246, 0.8)'; // Purple
      if (currentEmotion === 'Focused') scanColor = 'rgba(52, 211, 153, 0.8)'; // Emerald
      if (currentEmotion === 'Confused') scanColor = 'rgba(96, 165, 250, 0.8)'; // Blue
      if (currentEmotion === 'Bored') scanColor = 'rgba(251, 113, 133, 0.8)'; // Rose

      ctx.strokeStyle = scanColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 15]);
      ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);
      ctx.setLineDash([]);

      // Draw Scanner corners
      const cornerLen = 12;
      ctx.strokeStyle = scanColor;
      ctx.lineWidth = 3;
      
      // Top Left
      ctx.beginPath();
      ctx.moveTo(boxX, boxY + cornerLen); ctx.lineTo(boxX, boxY); ctx.lineTo(boxX + cornerLen, boxY);
      ctx.stroke();

      // Top Right
      ctx.beginPath();
      ctx.moveTo(boxX + boxWidth, boxY + cornerLen); ctx.lineTo(boxX + boxWidth, boxY); ctx.lineTo(boxX + boxWidth - cornerLen, boxY);
      ctx.stroke();

      // Bottom Left
      ctx.beginPath();
      ctx.moveTo(boxX, boxY + boxHeight - cornerLen); ctx.lineTo(boxX, boxY + boxHeight); ctx.lineTo(boxX + cornerLen, boxY + boxHeight);
      ctx.stroke();

      // Bottom Right
      ctx.beginPath();
      ctx.moveTo(boxX + boxWidth, boxY + boxHeight - cornerLen); ctx.lineTo(boxX + boxWidth, boxY + boxHeight); ctx.lineTo(boxX + boxWidth - cornerLen, boxY + boxHeight);
      ctx.stroke();

      // 2. Scanline overlay
      const scanY = boxY + ((Math.sin(tick * 0.04) + 1) / 2) * boxHeight;
      ctx.strokeStyle = scanColor.replace('0.8', '0.4');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(boxX, scanY);
      ctx.lineTo(boxX + boxWidth, scanY);
      ctx.stroke();

      // 3. Simulated Landmark dots
      ctx.fillStyle = scanColor;
      const dotRadius = 2.5;

      // Eyes
      ctx.beginPath(); ctx.arc(boxX + 45, boxY + 60, dotRadius, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(boxX + boxWidth - 45, boxY + 60, dotRadius, 0, Math.PI * 2); ctx.fill();
      
      // Eyebrows (draw expression curves based on emotion)
      ctx.strokeStyle = scanColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (currentEmotion === 'Confused') {
        // Angled brows
        ctx.moveTo(boxX + 35, boxY + 50); ctx.lineTo(boxX + 50, boxY + 46);
        ctx.moveTo(boxX + boxWidth - 35, boxY + 50); ctx.lineTo(boxX + boxWidth - 50, boxY + 46);
      } else if (currentEmotion === 'Bored') {
        // Flat droopy brows
        ctx.moveTo(boxX + 35, boxY + 48); ctx.lineTo(boxX + 52, boxY + 50);
        ctx.moveTo(boxX + boxWidth - 35, boxY + 48); ctx.lineTo(boxX + boxWidth - 52, boxY + 50);
      } else {
        // Standard curved brows
        ctx.arc(boxX + 45, boxY + 53, 8, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(boxX + boxWidth - 45, boxY + 53, 8, Math.PI, 0);
      }
      ctx.stroke();

      // Nose
      ctx.beginPath(); ctx.arc(boxX + boxWidth/2, boxY + 90, dotRadius, 0, Math.PI * 2); ctx.fill();

      // Mouth
      ctx.beginPath();
      if (currentEmotion === 'Happy') {
        // Smile curve
        ctx.arc(boxX + boxWidth/2, boxY + 110, 15, 0, Math.PI);
      } else if (currentEmotion === 'Confused') {
        // Wavy line
        ctx.moveTo(boxX + boxWidth/2 - 12, boxY + 120);
        ctx.quadraticCurveTo(boxX + boxWidth/2 - 6, boxY + 116, boxX + boxWidth/2, boxY + 120);
        ctx.quadraticCurveTo(boxX + boxWidth/2 + 6, boxY + 124, boxX + boxWidth/2 + 12, boxY + 120);
      } else if (currentEmotion === 'Bored') {
        // Droop down
        ctx.arc(boxX + boxWidth/2, boxY + 130, 10, Math.PI, 0);
      } else {
        // Straight focused line
        ctx.moveTo(boxX + boxWidth/2 - 12, boxY + 118);
        ctx.lineTo(boxX + boxWidth/2 + 12, boxY + 118);
      }
      ctx.stroke();

      // 4. Mesh network lines (futuristic glow)
      ctx.strokeStyle = scanColor.replace('0.8', '0.15');
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(boxX + 45, boxY + 60); ctx.lineTo(boxX + boxWidth/2, boxY + 90);
      ctx.lineTo(boxX + boxWidth - 45, boxY + 60);
      ctx.lineTo(boxX + boxWidth/2, boxY + 53);
      ctx.lineTo(boxX + 45, boxY + 60);
      ctx.moveTo(boxX + boxWidth/2, boxY + 90); ctx.lineTo(boxX + boxWidth/2, boxY + 118);
      ctx.lineTo(boxX + 45, boxY + 60);
      ctx.moveTo(boxX + boxWidth/2, boxY + 118); ctx.lineTo(boxX + boxWidth - 45, boxY + 60);
      ctx.stroke();

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [currentEmotion, useWebcam]);

  // Log simulation updates when user manual clicks
  const triggerSimulation = (emo: string) => {
    onSelectEmotion(emo);
    onAddEmotionLog(emo);
  };

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto text-slate-200">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
            Active Study Room
          </span>
          <h1 className="text-2xl font-extrabold text-white mt-1.5 tracking-wide">
            Dynamic Convolutional Neural Networks
          </h1>
          <p className="text-slate-400 text-xs mt-0.5">Lesson 2.1: Spatial Covariance & Kernels</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-950/60 p-1 rounded-lg border border-slate-800">
          <button 
            onClick={() => setActiveTab('content')}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'content' ? 'bg-purple-600/30 border border-purple-500/30 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Study Material
          </button>
          <button 
            onClick={() => setActiveTab('sandbox')}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'sandbox' ? 'bg-purple-600/30 border border-purple-500/30 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Practice Sandbox
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Lesson Content */}
        <div className="lg:col-span-7 space-y-6">
          {activeTab === 'content' ? (
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
              {/* Lesson Text */}
              <div className="prose prose-invert max-w-none text-slate-300 text-sm md:text-base leading-relaxed space-y-4">
                <p>
                  At its core, a **Convolutional Neural Network (CNN)** acts as a grid filter scanner. Instead of looking at an entire image at once, it breaks it down into small overlapping square blocks called <strong>receptive fields</strong>.
                </p>
                <p>
                  This scan is done using a matrix grid called a <strong>kernel</strong> (or filter). The kernel slides across the input matrix, calculating dot products to extract spatial features like edges, curves, and contours.
                </p>

                {/* Mock Equation visualization */}
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex justify-center items-center py-5">
                  <code className="text-purple-300 font-mono text-xs md:text-sm">
                    S(i,j) = (I * K)(i,j) = ∑_m ∑_n I(i-m, j-n) K(m, n)
                  </code>
                </div>

                <p>
                  When the kernel moves, the step size it takes is defined as the <strong>stride</strong>. If we want to capture finer details, we use a stride of 1. If we want to shrink the dimension space, we use a larger stride.
                </p>
              </div>

              {/* Dynamic Interactive Simulator inside content */}
              <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Stride & Output Dimension Simulator
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-900/60 p-3 rounded-lg text-center border border-slate-800/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Stride = 1</span>
                    <span className="text-sm font-extrabold text-blue-400 mt-1 block">14 x 14 Grid</span>
                    <span className="text-[10px] text-slate-400">High Fidelity</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-lg text-center border border-slate-800/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Stride = 2</span>
                    <span className="text-sm font-extrabold text-purple-400 mt-1 block">7 x 7 Grid</span>
                    <span className="text-[10px] text-slate-400">Fast Downscaling</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-lg text-center border border-slate-800/60">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Padding = Same</span>
                    <span className="text-sm font-extrabold text-emerald-400 mt-1 block">16 x 16 Grid</span>
                    <span className="text-[10px] text-slate-400">Preserves Edges</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                Interactive Convolution Sandbox
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tune the filter parameters below to observe how convolutional layers extract activation maps from facial imagery.
              </p>

              {/* Slider widgets */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
                    <span>Kernel Filter Matrix Size</span>
                    <span className="text-purple-400">3 x 3 Pixels</span>
                  </div>
                  <input type="range" min="3" max="7" step="2" defaultValue="3" className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
                    <span>Scan Speed / Stride</span>
                    <span className="text-blue-400">1 Pixel / Step</span>
                  </div>
                  <input type="range" min="1" max="3" defaultValue="1" className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                </div>
              </div>

              {/* Simulation Box visual */}
              <div className="h-40 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
                {/* Simulated scan lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:10px_10px] opacity-20" />
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-purple-500 to-blue-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    K
                  </div>
                  <span className="text-xs text-slate-400">Extracting Feature Map...</span>
                </div>
              </div>
            </div>
          )}

          {/* CRITICAL FEATURE: Adaptive Content Box */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Ambient background accent depending on emotion */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-15 ${
              currentEmotion === 'Focused' ? 'bg-emerald-500' :
              currentEmotion === 'Confused' ? 'bg-blue-500' :
              currentEmotion === 'Bored' ? 'bg-rose-500' : 'bg-purple-500'
            }`} />

            <div className="flex items-center gap-2 mb-4">
              <span className={`p-1.5 rounded-lg border ${
                currentEmotion === 'Focused' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                currentEmotion === 'Confused' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                currentEmotion === 'Bored' ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
                'bg-purple-500/10 border-purple-500/20 text-purple-400'
              }`}>
                <Sparkles className="w-4.5 h-4.5" />
              </span>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Adaptive AI Helper
              </h3>
            </div>

            {/* ADAPTIVE RENDER BLOCKS */}
            {currentEmotion === 'Focused' && (
              <div className="space-y-3 animate-fade-in">
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-emerald-300 font-semibold text-xs flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                  Optimal Focus State Detected. Delivering Advanced Extension Module.
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We noticed you are highly focused! Here is a deep dive on <strong>Spatial Covariance in Convolutional Networks</strong>:
                </p>
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs font-mono text-slate-400 space-y-1">
                  <p className="text-purple-300 font-semibold mb-1">// Advanced Math Formulation</p>
                  <p>Cov(X_i, X_j) = E[(X_i - μ_i)(X_j - μ_j)]</p>
                  <p>Filters preserve translational equivariance, meaning f(g(x)) = g(f(x)) under spatial translations g.</p>
                </div>
              </div>
            )}

            {currentEmotion === 'Confused' && (
              <div className="space-y-3 animate-fade-in">
                <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl text-blue-300 font-semibold text-xs flex items-center gap-2">
                  <HelpCircle className="w-4.5 h-4.5 shrink-0" />
                  Cognitive Pause Detected. Providing Simplified Visual Breakdown.
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  It looks like you're pausing here. No worries! Let's break this down step-by-step:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs">
                    <span className="font-bold text-blue-400 block mb-1">💡 Analogy</span>
                    Think of a filter as a sliding magnifying glass. It scans your page looking only for specific words.
                  </div>
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs">
                    <span className="font-bold text-blue-400 block mb-1">📝 Tip</span>
                    Strides are step sizes. Stride of 1 means moving letter by letter. Stride of 2 means skipping every second letter.
                  </div>
                </div>
              </div>
            )}

            {currentEmotion === 'Bored' && (
              <div className="space-y-3 animate-fade-in">
                <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-xl text-rose-300 font-semibold text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4.5 h-4.5 shrink-0 animate-bounce" />
                  Fatigue Warning. Activating Re-Engagement Mini-Challenge.
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Mind feeling a bit fatigued? Let's refresh with a quick trivia question:
                </p>
                <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-3">
                  <p className="text-xs font-semibold text-white">
                    What does padding do in a Convolutional layer?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button 
                      onClick={() => alert("Correct! Padding preserves borders.")}
                      className="p-2 bg-slate-900 border border-slate-800 hover:border-purple-500 rounded-lg text-[11px] text-slate-400 hover:text-white text-left transition-all cursor-pointer"
                    >
                      A. Prevents matrix border shrinkage
                    </button>
                    <button 
                      onClick={() => alert("Incorrect. Speed is controlled by Stride/hardware.")}
                      className="p-2 bg-slate-900 border border-slate-800 hover:border-purple-500 rounded-lg text-[11px] text-slate-400 hover:text-white text-left transition-all cursor-pointer"
                    >
                      B. Increases calculation speed
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentEmotion === 'Happy' && (
              <div className="space-y-2 animate-fade-in">
                <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl text-amber-300 font-semibold text-xs flex items-center gap-2">
                  <Lightbulb className="w-4.5 h-4.5 shrink-0" />
                  Positive Learning Pace. Maintaining Standard Flow.
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Great job! Let's keep moving. Next, we will cover the **activation layers (ReLU)** which introduce non-linearity into our network mappings.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Emotion Detection Feed */}
        <div className="lg:col-span-5 space-y-6">
          {/* Webcam Panel */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-purple-400" />
                Live Webcam Scan
              </h3>
              
              {/* Webcam Toggle */}
              <button
                onClick={() => setUseWebcam(!useWebcam)}
                className={`text-xs px-3 py-1 rounded-md border flex items-center gap-1.5 transition-all cursor-pointer font-medium ${
                  useWebcam 
                    ? 'bg-rose-500/10 border-rose-500/20 text-rose-400 hover:bg-rose-500/20' 
                    : 'bg-purple-600/10 border-purple-500/30 text-purple-300 hover:bg-purple-600/20'
                }`}
              >
                {useWebcam ? (
                  <>
                    <CameraOff className="w-3.5 h-3.5" />
                    Turn Off Feed
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5" />
                    Enable Camera
                  </>
                )}
              </button>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
              {useWebcam ? (
                <video
                  ref={videoRef}
                  muted
                  playsInline
                  className="w-full h-full object-cover transform -scale-x-100"
                />
              ) : (
                /* Fallback animated UI profile scanner */
                <div className="text-center space-y-3 py-6 relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-purple-500/40 flex items-center justify-center p-1.5 animate-[spin_12s_linear_infinite]">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                      <Brain className="w-8 h-8 text-purple-400" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-300">Avatar Simulation Active</p>
                    <p className="text-[10px] text-slate-500">Enable camera for live biometric feedback</p>
                  </div>
                </div>
              )}

              {/* Canvas Overlay */}
              <canvas
                ref={canvasRef}
                width="320"
                height="180"
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
              />
            </div>

            {/* Detected Emotion Badge */}
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Classified Expression</span>
                <p className="text-base font-extrabold text-white flex items-center gap-1.5 mt-0.5">
                  {currentEmotion === 'Focused' && '🎯 Focused'}
                  {currentEmotion === 'Happy' && '😊 Happy'}
                  {currentEmotion === 'Confused' && '🤔 Confused'}
                  {currentEmotion === 'Bored' && '🥱 Bored'}
                </p>
              </div>
              <div className="text-right space-y-1">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Confidence</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        currentEmotion === 'Focused' ? 'bg-emerald-400 w-[95%]' :
                        currentEmotion === 'Confused' ? 'bg-blue-400 w-[84%]' :
                        currentEmotion === 'Bored' ? 'bg-rose-400 w-[78%]' : 'bg-purple-400 w-[90%]'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-extrabold text-slate-300">
                    {currentEmotion === 'Focused' && '95%'}
                    {currentEmotion === 'Confused' && '84%'}
                    {currentEmotion === 'Bored' && '78%'}
                    {currentEmotion === 'Happy' && '90%'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Simulation Toggle Widget */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Simulate Emotion Response</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Force a state transition to verify the adaptive helper content updates.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => triggerSimulation('Focused')}
                className={`py-2 px-3 border text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  currentEmotion === 'Focused' 
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-sm shadow-emerald-500/10 scale-102' 
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                🎯 Focused
              </button>
              <button
                onClick={() => triggerSimulation('Confused')}
                className={`py-2 px-3 border text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  currentEmotion === 'Confused' 
                    ? 'bg-blue-500/10 border-blue-500/40 text-blue-400 shadow-sm shadow-blue-500/10 scale-102' 
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                🤔 Confused
              </button>
              <button
                onClick={() => triggerSimulation('Bored')}
                className={`py-2 px-3 border text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  currentEmotion === 'Bored' 
                    ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-sm shadow-rose-500/10 scale-102' 
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                🥱 Bored
              </button>
              <button
                onClick={() => triggerSimulation('Happy')}
                className={`py-2 px-3 border text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  currentEmotion === 'Happy' 
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-sm shadow-amber-500/10 scale-102' 
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                😊 Happy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
