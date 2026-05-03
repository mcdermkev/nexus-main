'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Shield, Mail, User as UserIcon, ToggleLeft, ToggleRight, X } from 'lucide-react';
import { toast } from 'sonner';
import { mintUser, toggleUserStatus } from '@/app/admin/users/actions';

type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'sales' | 'developer';
  is_active: boolean;
  created_at: string;
};

export default function UserManagement({ initialUsers }: { initialUsers: Profile[] }) {
  const [users, setUsers] = useState<Profile[]>(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    full_name: '',
    role: 'developer' as const,
  });

  const roles = ['admin', 'sales', 'developer'] as const;

  const handleMintUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await mintUser(formData);
      toast.success('Clearance Granted: User Minted.', {
        description: `Magic link sent to ${formData.email}`
      });
      setIsModalOpen(false);
      setFormData({ email: '', full_name: '', role: 'developer' });
      // Reload page to reflect changes
      window.location.reload();
    } catch (error: any) {
      toast.error('Failed to mint user', { description: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggle = async (user: Profile) => {
    try {
      await toggleUserStatus(user.id, user.is_active);
      toast.success(`User ${user.is_active ? 'Revoked' : 'Activated'}`);
      window.location.reload();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'sales': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    }
  };

  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Command <span className="text-red-500">Center</span></h1>
          <p className="text-zinc-500 font-medium">Manage nexus users and clearance levels.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white font-bold uppercase tracking-widest text-sm transition-all hover:scale-105 hover:bg-red-500 shadow-lg shadow-red-600/20"
        >
          <UserPlus size={18} />
          Mint New User
        </button>
      </header>

      {/* User Table */}
      <div className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-black/20">
              <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">User</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Clearance Level</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500">Status</th>
              <th className="p-6 text-xs font-black uppercase tracking-widest text-zinc-500 text-right">Access</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getRoleColor(user.role)}`}>
                      <UserIcon size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-white">{user.full_name}</p>
                      <p className="text-sm text-zinc-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getRoleColor(user.role)}`}>
                    <Shield size={12} />
                    {user.role}
                  </span>
                </td>
                <td className="p-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${user.is_active ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                    {user.is_active ? 'ACTIVE' : 'REVOKED'}
                  </span>
                </td>
                <td className="p-6 text-right">
                  <button 
                    onClick={() => handleToggle(user)}
                    className={`transition-colors ${user.is_active ? 'text-emerald-500 hover:text-emerald-400' : 'text-red-500 hover:text-red-400'}`}
                  >
                    {user.is_active ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mint Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 relative z-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tighter italic">Mint New <span className="text-red-500">User</span></h2>
                  <p className="text-zinc-500 text-sm font-medium mt-1">Grant clearance to the Nexus ecosystem.</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleMintUser} className="space-y-6 relative z-10">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Full Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                      <input 
                        required
                        type="text"
                        value={formData.full_name}
                        onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 transition-colors"
                        placeholder="Master Architect"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                      <input 
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 transition-colors"
                        placeholder="user@nexus.ai"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Clearance Level</label>
                    <div className="relative">
                      <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                      <select 
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-red-500/50 transition-colors appearance-none cursor-pointer"
                      >
                        {roles.map(role => (
                          <option key={role} value={role} className="bg-zinc-900 capitalize">{role}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full bg-white text-black font-black uppercase tracking-widest py-5 rounded-2xl transition-all hover:bg-zinc-200 active:scale-[0.98] disabled:opacity-50 mt-4"
                >
                  {isSubmitting ? 'Minting...' : 'Initialize User Activation'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
