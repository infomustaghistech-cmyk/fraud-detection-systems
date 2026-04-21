/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Chrome, 
  Bot, 
  Globe, 
  Zap, 
  Users, 
  Search, 
  ArrowUpRight, 
  Filter,
  CheckCircle2,
  Clock,
  Shield,
  Briefcase,
  Camera,
  FileUp,
  Cpu,
  Fingerprint,
  Network,
  Activity,
  History,
  Settings,
  AlertTriangle,
  Play,
  Square,
  ChevronRight,
  EyeOff,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'dashboard' | 'camera-bypass' | 'university-bot';
type TaskCategory = 'chrome-extension' | 'system' | 'bot' | 'all';

interface Task {
  id: string;
  title: string;
  description: string;
  category: Exclude<TaskCategory, 'all'>;
  budget: string;
  urgency: 'high' | 'medium' | 'low';
  tags: string[];
  postedAt: string;
}

const SAMPLE_TASKS: Task[] = [
  {
    id: '1',
    title: 'High-Performance Chrome Extension for Data Scraping',
    description: 'Bypass complex anti-bot measures and capture real-time data from financial portals. Must handle dynamic content and proxy rotation.',
    category: 'chrome-extension',
    budget: '$1500 - $3000',
    urgency: 'high',
    tags: ['Manifest V3', 'JavaScript', 'DOM API', 'Stealth'],
    postedAt: '2h ago'
  },
  {
    id: '2',
    title: 'Low-Level System Driver Development',
    description: 'Optimize kernel-level communication for custom hardware performance monitoring. Requires deep knowledge of memory management.',
    category: 'system',
    budget: '$5000+',
    urgency: 'high',
    tags: ['C++', 'Rust', 'Windows Driver Kit', 'Kernel'],
    postedAt: '5h ago'
  },
  {
    id: '3',
    title: 'Social Media Automation Bot (Multi-Platform)',
    description: 'Scalable cloud-based bot for managing multiple social accounts with human-like behavior. Must include image generation integration.',
    category: 'bot',
    budget: '$2000 - $4000',
    urgency: 'medium',
    tags: ['Node.js', 'Puppeteer', 'OAuth', 'AI'],
    postedAt: '1d ago'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [activeCategory, setActiveCategory] = useState<TaskCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Bot State
  const [isBotRunning, setIsBotRunning] = useState(false);
  const [botLogs, setBotLogs] = useState<string[]>([]);
  const [botProgress, setBotProgress] = useState(0);

  // Camera State
  const [cameraMode, setCameraMode] = useState<'real' | 'virtual'>('virtual');
  const [virtualFile, setVirtualFile] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cameraActive, setCameraActive] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function startCamera() {
      if (activeTab === 'camera-bypass' && cameraMode === 'real') {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setCameraActive(true);
          }
        } catch (err) {
          console.error("Error accessing camera:", err);
          setCameraActive(false);
        }
      }
    }

    if (cameraMode === 'real') {
      startCamera();
    } else {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setCameraActive(false);
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraMode, activeTab]);

  useEffect(() => {
    if (isBotRunning && botProgress < 100) {
      const timer = setTimeout(() => {
        setBotProgress(prev => Math.min(prev + 2, 100));
        const logs = [
          "Navigating to University Portal...",
          "Randomizing Fingerprint...",
          "Rotating Proxy Mesh...",
          "Decrypting Form Metadata...",
          "Simulating Human Input...",
          "Submitting Application Payload...",
          "Clearing Session Fingerprints..."
        ];
        if (Math.random() > 0.7) {
          setBotLogs(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev].slice(0, 5));
        }
      }, 500);
      return () => clearTimeout(timer);
    } else if (botProgress === 100) {
      setIsBotRunning(false);
    }
  }, [isBotRunning, botProgress]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVirtualFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredTasks = useMemo(() => {
    return SAMPLE_TASKS.filter(task => {
      const matchesCategory = activeCategory === 'all' || task.category === activeCategory;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           task.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              D
            </div>
            <span className="font-display font-bold text-xl tracking-tight uppercase">DevTask <span className="text-blue-500">Hub</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`hover:text-white transition-colors ${activeTab === 'dashboard' ? 'text-white' : ''}`}
            >
              Task Board
            </button>
            <button 
              onClick={() => setActiveTab('camera-bypass')}
              className={`hover:text-white transition-colors ${activeTab === 'camera-bypass' ? 'text-white border-b-2 border-blue-500 pb-1' : ''}`}
            >
              Virtual Camera
            </button>
            <button 
              onClick={() => setActiveTab('university-bot')}
              className={`hover:text-white transition-colors ${activeTab === 'university-bot' ? 'text-white border-b-2 border-blue-500 pb-1' : ''}`}
            >
              Univ. Bot
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-lg active:scale-95">
              Post Task
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <HeroSection />
              <div className="flex flex-col lg:flex-row gap-8">
                <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
                <TaskFeed filteredTasks={filteredTasks} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              </div>
            </motion.div>
          )}

          {activeTab === 'camera-bypass' && (
            <motion.div
              key="camera"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-12 text-center">
                <h1 className="text-4xl font-display font-bold mb-4 italic">Virtual Camera Bridge <span className="text-blue-500">v1.2.0</span></h1>
                <p className="text-zinc-400">Intercept `getUserMedia` calls and inject static local files to bypass verification systems.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-8 rounded-3xl space-y-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Settings className="w-5 h-5 text-blue-500" /> Injection Settings
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 block mb-2">Stream Source</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => setCameraMode('real')}
                          className={`py-3 rounded-xl text-sm font-bold flex flex-col items-center gap-2 transition-all border ${cameraMode === 'real' ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                        >
                          <Camera className="w-5 h-5" /> Live Device
                        </button>
                        <button 
                          onClick={() => setCameraMode('virtual')}
                          className={`py-3 rounded-xl text-sm font-bold flex flex-col items-center gap-2 transition-all border ${cameraMode === 'virtual' ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                        >
                          <EyeOff className="w-5 h-5" /> Virtual File
                        </button>
                      </div>
                    </div>

                    <div className={cameraMode === 'virtual' ? 'opacity-100 scale-100' : 'opacity-20 scale-95 pointer-events-none'}>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        className="hidden" 
                        accept="image/*"
                      />
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 block mb-2">Upload Identity Document</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed border-zinc-800 rounded-2xl p-8 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer ${virtualFile ? 'border-blue-500/30' : ''}`}
                      >
                        {virtualFile ? (
                          <div className="relative group">
                            <img src={virtualFile} alt="Virtual" className="max-h-32 mx-auto rounded-lg" />
                            <button 
                              onClick={(e) => { e.stopPropagation(); setVirtualFile(null); }}
                              className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 shadow-lg"
                            >
                              <X className="w-3 h-3 text-white" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <FileUp className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
                            <span className="text-xs font-medium text-zinc-400">Click to browse identity document</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                      <p className="text-xs text-red-100/80 leading-relaxed font-mono">
                        WARNING: Manifest V3 bridge active. Detection risks increased if framerate modulation is disabled.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl relative overflow-hidden aspect-video flex items-center justify-center">
                    {cameraMode === 'virtual' ? (
                      <div className="w-full h-full flex items-center justify-center">
                        {virtualFile ? (
                          <motion.img 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            src={virtualFile} 
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="text-center">
                            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                              <EyeOff className="w-8 h-8 text-blue-500" />
                            </div>
                            <p className="text-sm font-bold text-blue-400">VIRTUAL STREAM READY</p>
                            <p className="text-[10px] text-zinc-500 mt-1 font-mono uppercase">Upload file to begin injection</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-full h-full">
                         <video 
                          ref={videoRef} 
                          autoPlay 
                          playsInline 
                          className={`w-full h-full object-cover rounded-xl ${!cameraActive ? 'hidden' : ''}`} 
                        />
                        {!cameraActive && (
                          <div className="flex flex-col items-center justify-center h-full text-zinc-600">
                            <Camera className="w-12 h-12 mx-auto mb-4" />
                            <p className="text-sm">Initiating Live Feed...</p>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur rounded font-mono text-[10px] text-zinc-300 z-10">
                      REC // {cameraMode === 'virtual' ? 'VIRTUAL' : 'LIVE'} // OFFSET: 0.00ms
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-3xl space-y-4">
                    <h4 className="text-sm font-bold flex items-center gap-2">
                       <Activity className="w-4 h-4 text-blue-400" /> Logic Inspector
                    </h4>
                    <div className="bg-black rounded-xl p-4 font-mono text-[10px] text-zinc-500 h-32 overflow-y-auto space-y-1">
                      <p className="text-blue-500">› Proxying MediaStream...</p>
                      <p>› Intercepting navigator.mediaDevices.getUserMedia</p>
                      <p>› Blocking stream requests form: 'https://verify.corp'</p>
                      <p>› Injecting custom track (ID: v_0192)...</p>
                      <p className="text-zinc-600">› Applying human-motion noise filter...</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'university-bot' && (
            <motion.div
              key="bot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-12 text-center">
                <h1 className="text-4xl font-display font-bold mb-4 tracking-tighter">NeuroBot <span className="text-emerald-500 italic">Advanced Universal Applicant</span></h1>
                <p className="text-zinc-400 font-medium">Bypass anti-fraud detection systems and automate university freshman applications at scale.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                  <div className="glass-card p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="font-bold text-lg">Execution Environment</h3>
                      <div className="flex items-center gap-2">
                        {isBotRunning ? (
                          <button 
                            onClick={() => setIsBotRunning(false)}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-lg flex items-center gap-2"
                          >
                            <Square className="w-3 h-3 fill-current" /> Terminate Instance
                          </button>
                        ) : (
                          <button 
                            onClick={() => {
                              setIsBotRunning(true);
                              setBotProgress(0);
                              setBotLogs(["Initializing Neural Engine..."]);
                            }}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                          >
                            <Play className="w-3 h-3 fill-current" /> Launch Application Cycle
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2 text-zinc-500">
                          <span>Payload Deployment</span>
                          <span className={botProgress > 0 ? "text-emerald-400" : ""}>{botProgress}% Complete</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-emerald-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${botProgress}%` }}
                          />
                        </div>
                      </div>

                      <div className="bg-black/50 rounded-2xl p-6 font-mono text-xs h-64 overflow-y-auto space-y-2 border border-zinc-900">
                        {botLogs.length > 0 ? botLogs.map((log, i) => (
                          <div key={i} className="flex gap-4">
                            <span className="text-zinc-700">[{new Date().toLocaleTimeString()}]</span>
                            <span className={i === 0 ? "text-emerald-400" : "text-zinc-500"}>
                              {i === 0 ? "› " : "  "} {log}
                            </span>
                          </div>
                        )) : (
                          <div className="h-full flex items-center justify-center text-zinc-700 italic">
                            Waiting for execution...
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="glass-card p-6 rounded-3xl space-y-4 border-emerald-500/20">
                     <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-500 flex items-center gap-2">
                       <Shield className="w-4 h-4" /> Stealth Modules
                     </h4>
                     <div className="space-y-3">
                        <StealthChip icon={Fingerprint} label="Canvas Poisoning" status="Active" />
                        <StealthChip icon={Network} label="Residential Proxy Mesh" status="Rotational" />
                        <StealthChip icon={Cpu} label="Behavioral Simulation" status="Human" />
                        <StealthChip icon={History} label="WebRTC Mask" status="Enabled" />
                     </div>
                  </div>

                  <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Target Pipeline</h4>
                    <div className="space-y-2">
                       {['Stanford University', 'MIT', 'Harvard', 'Yale'].map(uni => (
                         <div key={uni} className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-xs">
                           <span className="font-medium">{uni}</span>
                           <CheckCircle2 className="w-4 h-4 text-zinc-700" />
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-12 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-sm">D</div>
            <span className="font-display font-bold text-lg uppercase">DevTask Hub</span>
          </div>
          <p className="text-xs text-zinc-600 uppercase tracking-[0.2em]">Secure // Professional // Urgent</p>
        </div>
      </footer>
    </div>
  );
}

function StealthChip({ icon: Icon, label, status }: { icon: any, label: string, status: string }) {
  return (
    <div className="flex items-center justify-between p-2 bg-black/20 rounded-lg group">
      <div className="flex items-center gap-2 text-[10px] font-bold">
        <Icon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-500 transition-colors" />
        <span className="text-zinc-400">{label}</span>
      </div>
      <span className="text-[10px] text-emerald-500 font-mono italic">{status}</span>
    </div>
  );
}

function HeroSection() {
  return (
    <header className="relative pt-12 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
          <Zap className="w-3 h-3 fill-current" />
          Immediate Hiring Priority
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight italic">
          Urgent Developers for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Mission-Critical Tasks</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Find serious Chrome extension experts, system engineers, and automation bot developers ready to start today.
        </p>
      </motion.div>
    </header>
  );
}

function Sidebar({ activeCategory, setActiveCategory }: any) {
  return (
    <aside className="w-full lg:w-64 space-y-8 shrink-0">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filter by Class
        </h3>
        <div className="space-y-1">
          {[
            { id: 'all', label: 'All Tasks', icon: Globe },
            { id: 'chrome-extension', label: 'Chrome Extensions', icon: Chrome },
            { id: 'system', label: 'System Dev', icon: Terminal },
            { id: 'bot', label: 'Automation Bots', icon: Bot },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                activeCategory === cat.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function TaskFeed({ filteredTasks, searchQuery, setSearchQuery }: any) {
  return (
    <section className="flex-1 space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900/30 p-2 rounded-xl border border-zinc-800/50">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search tasks, stacks, or skills..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none transition-all font-mono"
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filteredTasks.map((task: any, index: number) => (
          <motion.div
            layout
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl hover:border-blue-500/30 transition-all cursor-pointer relative"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-zinc-800 text-blue-400">
                  {task.category === 'chrome-extension' ? <Chrome className="w-5 h-5" /> :
                   task.category === 'system' ? <Terminal className="w-5 h-5" /> :
                   <Bot className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="text-lg font-bold">{task.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {task.postedAt}</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {task.category}</span>
                  </div>
                </div>
              </div>
              <div className="text-emerald-400 font-mono font-bold">{task.budget}</div>
            </div>
            <p className="text-zinc-500 text-sm mb-4">{task.description}</p>
            <div className="flex gap-2">
              {task.tags.map((tag: any) => (
                <span key={tag} className="px-2 py-0.5 bg-zinc-800 text-[10px] text-zinc-400 rounded uppercase tracking-tighter">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
        {filteredTasks.length === 0 && (
          <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
            <Search className="w-10 h-10 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500">No tasks found matching your criteria</p>
          </div>
        )}
      </div>
    </section>
  );
}
