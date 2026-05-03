"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/lib/sales-enablement/authStore';
import AgentDashboard from '@/components/sales/AgentDashboard';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Calculator, 
  LogOut, 
  ArrowLeft,
  Briefcase,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Lock,
  User as UserIcon,
  Mail,
  Building2,
  Sparkles,
  Shield,
  Settings
} from 'lucide-react';
import ExecutiveProposal from '@/components/sales/ExecutiveProposal';
import LeadProfileView from '@/components/sales/LeadProfileView';
import CommandPalette from '@/components/sales/CommandPalette';
import LeadPipeline from '@/components/sales/LeadPipeline';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import ProposalsView from '@/components/sales/proposals/ProposalsView';
import { getSystemLogs } from '@/app/actions/logs';
import { Bell } from 'lucide-react';

const MOCK_AGENT = {
  id: 'agent-123',
  username: 'nexus_agent_01',
  fullName: 'John Sterling',
  email: 'j.sterling@nexusai.com',
  role: 'admin' as const,
  passwordSetupRequired: false
};

// --- SUB-COMPONENTS ---

const LoginPage = () => {
  const { setAgent } = useAuthStore();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'sales' | 'developer'>('admin');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      if (user === 'nexus_agent_01' && pass === 'nexus2026') {
        setAgent({
          ...MOCK_AGENT,
          role: selectedRole
        });
      } else {
        alert('Invalid credentials. Use nexus_agent_01 / nexus2026 for demo.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-morphism p-10 rounded-[2rem] border border-white/10 relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/20">
            <Lock size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter mb-2">AGENT PORTAL</h1>
          <p className="text-zinc-500 text-sm font-medium">Nexus AI 1099 Enablement Suite</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Username</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input 
                type="text" 
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="nexus_agent_..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <input 
                type="password" 
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all font-medium"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Clearance Level (Role)</label>
            <div className="relative">
              <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              <select 
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as any)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500/50 transition-all font-medium appearance-none cursor-pointer"
              >
                <option value="admin" className="bg-zinc-900">Admin (Full Access)</option>
                <option value="sales" className="bg-zinc-900">Sales (Agent View)</option>
                <option value="developer" className="bg-zinc-900">Developer (Bounty View)</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all shadow-xl shadow-white/5 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? 'Authenticating...' : 'Enter Dashboard'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest leading-relaxed">
            Restricted Access • Unauthorized entry will be logged <br />
            Nexus AI Security Protocol v4.2
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const CRMHome = ({ onNavigate, onSelectLead, leadStatus, isDemoMode }: { onNavigate: (view: string) => void, onSelectLead: (id: string) => void, leadStatus: Record<string, string>, isDemoMode: boolean }) => {
  const { agent } = useAuthStore();
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const data = await getSystemLogs(5);
      setLogs(data);
    };
    fetchLogs();
    
    // Poll for new logs every 10 seconds
    const interval = setInterval(fetchLogs, 10000);
    return () => clearInterval(interval);
  }, []);
  
  // Mock Stats - Only show if Demo Mode is active
  const stats = isDemoMode ? [
    { label: 'Active Leads', value: '12', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Closed Deals', value: '4', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Pipeline Value', value: '$142k', icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Pending Quotes', value: '7', icon: FileText, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ] : [
    { label: 'Active Leads', value: '0', icon: Users, color: 'text-zinc-500', bg: 'bg-zinc-500/10' },
    { label: 'Closed Deals', value: '0', icon: CheckCircle2, color: 'text-zinc-500', bg: 'bg-zinc-500/10' },
    { label: 'Pipeline Value', value: '$0', icon: TrendingUp, color: 'text-zinc-500', bg: 'bg-zinc-500/10' },
    { label: 'Pending Quotes', value: '0', icon: FileText, color: 'text-zinc-500', bg: 'bg-zinc-500/10' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight">WELCOME BACK, {agent?.fullName.toUpperCase()}</h2>
          <p className="text-zinc-500 font-medium">Here's your sales performance overview.</p>
        </div>
        <button 
          onClick={() => onNavigate('quoting')}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          <Calculator size={18} />
          New AI Quote
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-morphism p-6 rounded-2xl border border-white/5"
          >
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon size={20} />
            </div>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Leads */}
        <div className="glass-morphism rounded-[2rem] border border-white/5 overflow-hidden">
          <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <Users size={16} className="text-blue-400" />
              Active Leads
            </h3>
            <button className="text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-widest">View Pipeline</button>
          </div>
          <div className="p-4 space-y-2">
            {!isDemoMode ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto border border-white/5">
                  <Users size={24} className="text-zinc-600" />
                </div>
                <p className="text-zinc-500 text-xs font-black uppercase tracking-widest italic">
                  No Active Leads. Import a CSV to begin.
                </p>
              </div>
            ) : (
              [
                { id: 'acme', company: 'Acme Corp', industry: 'Logistics', status: 'Quoted', val: '$28k' },
                { id: 'globex', company: 'Global Dynamics', industry: 'FinTech', status: 'New', val: '$45k' },
                { id: 'starlight', company: 'Starlight Retail', industry: 'E-commerce', status: 'Meeting', val: '$12k' },
              ].map((lead, i) => (
                <div 
                  key={i} 
                  onClick={() => {
                    onSelectLead(lead.id);
                    onNavigate('lead-profile');
                  }}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center font-black text-xs">
                      {lead.company[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm group-hover:text-blue-400 transition-colors">{lead.company}</h4>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">{lead.industry}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-sm">{lead.val}</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-black">
                      {leadStatus[lead.id] || lead.status}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Outstanding Proposals */}
        <div className="glass-morphism rounded-[2rem] border border-white/5 overflow-hidden">
          <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <FileText size={16} className="text-purple-400" />
              Outstanding Proposals
            </h3>
            <button className="text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-widest">View All</button>
          </div>
          <div className="p-4 space-y-2">
            {!isDemoMode ? (
              <div className="py-20 text-center">
                <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest italic">
                  No Proposals Drafted
                </p>
              </div>
            ) : (
              [
                { id: 'Q-9281', client: 'Acme Corp', date: '2h ago', tier: 'Build' },
                { id: 'Q-9275', client: 'Cyberdyne', date: '1d ago', tier: 'Pilot' },
                { id: 'Q-9260', client: 'Wayne Ent.', date: '3d ago', tier: 'Enterprise' },
              ].map((prop, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm group-hover:text-purple-400 transition-colors">{prop.client}</h4>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">{prop.id} • {prop.tier}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Clock size={14} />
                    <span className="text-[10px] font-black uppercase">{prop.date}</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Notification Matrix / System Logs */}
      <div className="glass-morphism rounded-[2rem] border border-white/5 overflow-hidden">
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
            <Bell size={16} className="text-emerald-400" />
            System Activity Log
          </h3>
        </div>
        <div className="p-4 space-y-2 max-h-[300px] overflow-y-auto">
          {logs.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest italic">
                No recent activity.
              </p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-1">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">
                    {new Date(log.created_at).toLocaleString()} • {log.event_type.replace('_', ' ')}
                  </p>
                  <p className="text-sm font-medium text-white leading-relaxed">
                    {log.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN PORTAL CONTAINER ---

export default function SalesPortal({ 
  children, 
  initialView = 'dashboard' 
}: { 
  children?: React.ReactNode, 
  initialView?: string 
}) {
  const { agent, logout } = useAuthStore();
  const [activeView, setActiveView] = useState(initialView);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [leadStatus, setLeadStatus] = useState<Record<string, string>>({});
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [payoffState, setPayoffState] = useState<{ modules: string[], leadId: string } | null>(null);

  const handleViewChange = (view: string) => {
    if (view !== 'proposal') {
      setPayoffState(null);
    }
    setActiveView(view);
  };

  const handleCommandPayoff = (cmd: string) => {
    if (cmd.toLowerCase().includes('acme') && cmd.toLowerCase().includes('quote')) {
      setPayoffState({
        modules: ['base', 'process-pilot'],
        leadId: 'acme'
      });
      handleViewChange('proposal');
      toast.success("Payoff Executed", {
        description: "Routing to Architectural Estimator for Acme Corp.",
      });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!agent) {
    return <LoginPage />;
  }

  const allMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'sales', 'developer'] },
    { id: 'pipeline', label: 'My Leads', icon: Users, roles: ['admin', 'sales'] },
    { id: 'proposals', label: 'Proposals Archive', icon: FileText, roles: ['admin', 'sales'] },
    { id: 'quoting', label: 'AI Quote Tool', icon: Calculator, roles: ['admin', 'sales'] },
    { id: 'proposal_builder', label: 'Architectural Estimator', icon: Sparkles, roles: ['admin'] },
    { id: 'bounties', label: 'Bounty Board', icon: Briefcase, roles: ['admin', 'developer'] },
    { id: 'admin', label: 'Command Center', icon: Shield, roles: ['admin'], isLink: true, href: '/admin/users' },
  ];

  const menuItems = allMenuItems.filter(item => item.roles.includes(agent.role));

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="h-screen bg-[#0a0a0a] border-r border-white/5 flex flex-col z-50 relative"
      >
        <div className="p-6 flex items-center gap-4 border-b border-white/5">
          <div className="min-w-[40px] h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Briefcase size={20} className="text-white" />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-black text-lg tracking-tighter"
            >
              NEXUS <span className="text-blue-500">CRM</span>
            </motion.span>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            if (item.id === 'bounties') {
              return (
                <Link
                  key={item.id}
                  href="/bounties"
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${
                    activeView === item.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                      : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={20} />
                  {isSidebarOpen && <span className="text-sm font-bold">{item.label}</span>}
                </Link>
              );
            }
            if (item.isLink && item.href) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${
                    activeView === item.id 
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                      : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={20} />
                  {isSidebarOpen && <span className="text-sm font-bold">{item.label}</span>}
                </Link>
              );
            }
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (window.location.pathname !== '/sales') {
                    window.location.href = '/sales';
                  } else {
                    handleViewChange(item.id);
                  }
                }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${
                  activeView === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                {isSidebarOpen && <span className="text-sm font-bold">{item.label}</span>}
              </button>
            );
          })}
          
          <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
            {isSidebarOpen && (
              <Link 
                href="/proposals"
                className={`w-full group relative overflow-hidden bg-gradient-to-r p-[1px] rounded-xl transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] block ${activeView === 'proposals' ? 'from-blue-600 to-purple-600' : 'from-zinc-800 to-zinc-800 hover:from-blue-600 hover:to-purple-600'}`}
              >
                <div className={`bg-[#0a0a0a] group-hover:bg-transparent transition-colors py-3 px-4 rounded-xl flex items-center gap-4 ${activeView === 'proposals' ? 'bg-transparent' : ''}`}>
                  <Sparkles size={20} className={`transition-colors ${activeView === 'proposals' ? 'text-white' : 'text-blue-400 group-hover:text-white'}`} />
                  <span className={`text-sm font-black uppercase tracking-tight ${activeView === 'proposals' ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>Proposals Vault</span>
                </div>
              </Link>
            )}
            
            {!isSidebarOpen && (
              <Link 
                href="/proposals"
                className={`w-full flex justify-center p-3.5 rounded-xl transition-all shadow-lg ${activeView === 'proposals' ? 'bg-blue-600 text-white shadow-blue-600/20' : 'bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white shadow-blue-600/5'}`}
              >
                <Sparkles size={20} />
              </Link>
            )}

            <Link 
              href="/"
              onClick={() => {
                const store = useStore.getState();
                store.setViewMode('portfolio');
                store.setActiveDemo(null);
              }}
              className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-zinc-500 hover:bg-white/5 hover:text-white transition-all group"
            >
              <ArrowLeft size={20} />
              {isSidebarOpen && <span className="text-sm font-bold">Back to Demo</span>}
            </Link>

            {isSidebarOpen && (
              <div className="px-4 py-4 mt-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-2">Omni-Command</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-400">Press Cmd + K</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                </div>
              </div>
            )}
          </div>
        </nav>

          <div className="p-4 border-t border-white/5 space-y-4">
            {isSidebarOpen && (
              <div className="px-4 py-2 flex items-center justify-between glass-morphism rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <Sparkles size={14} className={isDemoMode ? "text-amber-400" : "text-zinc-600"} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Demo Mode</span>
                </div>
                <button 
                  onClick={() => setIsDemoMode(!isDemoMode)}
                  className={`w-8 h-4 rounded-full relative transition-colors ${isDemoMode ? 'bg-amber-500' : 'bg-zinc-800'}`}
                >
                  <motion.div 
                    animate={{ x: isDemoMode ? 16 : 2 }}
                    className="absolute top-1 w-2 h-2 bg-white rounded-full"
                  />
                </button>
              </div>
            )}

            <div className={`flex items-center gap-4 px-4 py-4 rounded-2xl bg-white/5 ${!isSidebarOpen && 'justify-center'}`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-900 flex items-center justify-center border border-white/10 shrink-0">
                <UserIcon size={18} className="text-zinc-400" />
              </div>
              {isSidebarOpen && (
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold truncate">{agent.fullName}</p>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest truncate">1099 Agent</p>
                </div>
              )}
              {isSidebarOpen && (
                <button 
                  onClick={logout}
                  className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <LogOut size={18} />
                </button>
              )}
            </div>
          {!isSidebarOpen && (
            <button 
              onClick={logout}
              className="mt-2 w-full flex justify-center p-3 text-zinc-500 hover:text-red-400 transition-colors"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </motion.aside>

      {/* Main Area */}
      <main className="flex-1 h-screen overflow-y-auto relative">
        {/* Header */}
        <header className="h-20 border-b border-white/5 bg-[#050505]/50 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
               className="p-2 hover:bg-white/5 rounded-lg transition-colors"
             >
               <LayoutDashboard size={20} className="text-zinc-400" />
             </button>
             <div className="h-6 w-px bg-white/10 mx-2" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
               {activeView.toUpperCase()} / OVERVIEW
             </span>
          </div>
          
          <div className="flex items-center gap-6">
            {isDemoMode && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
              >
                <Sparkles size={12} className="text-amber-500 animate-pulse" />
                <span className="text-[9px] font-black text-amber-500 uppercase tracking-[0.2em]">Demo Sandbox Active - No Live Data</span>
              </motion.div>
            )}

            <div className="hidden md:flex flex-col items-end leading-none">
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">System Status</span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {isDemoMode ? 'Simulated Sync' : 'Live Sync Active'}
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CRMHome 
                  onNavigate={setActiveView} 
                  onSelectLead={setSelectedLeadId}
                  leadStatus={leadStatus}
                  isDemoMode={isDemoMode}
                />
              </motion.div>
            )}

            {activeView === 'lead-profile' && selectedLeadId === 'acme' && (
              <motion.div
                key="lead-profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LeadProfileView 
                  onBack={() => setActiveView('dashboard')}
                  onBuildQuote={() => setActiveView('proposal')}
                  status={leadStatus['acme']}
                  onStatusUpdate={(newStatus) => setLeadStatus(prev => ({ ...prev, acme: newStatus }))}
                  isDemoMode={isDemoMode}
                />
              </motion.div>
            )}

            {activeView === 'quoting' && (
              <motion.div
                key="quoting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AgentDashboard />
              </motion.div>
            )}

            {activeView === 'pipeline' && (
              <motion.div
                key="pipeline"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LeadPipeline />
              </motion.div>
            )}

            {activeView === 'proposals' && (
              <motion.div
                key="proposals"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <ProposalsView />
              </motion.div>
            )}

            {(activeView === 'proposal' || activeView === 'proposal_builder') && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ExecutiveProposal 
                  initialModules={payoffState?.modules} 
                  isPulsing={!!payoffState}
                  isDemoMode={isDemoMode}
                />
              </motion.div>
            )}
            
            {children && (
              <motion.div
                key="children"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <CommandPalette 
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        isDemoMode={isDemoMode}
        currentView={activeView}
        onExecutePayoff={handleCommandPayoff}
      />
    </div>
  );
}
