/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Gavel, 
  FileText, 
  Package, 
  Settings, 
  Search, 
  Plus, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft,
  Truck,
  UserPlus,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './AppContext';
import { cn } from './lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { format } from 'date-fns';

// --- Sidebar ---
const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'parties', icon: Users, label: 'Parties' },
    { id: 'auctions', icon: Gavel, label: 'Auctions (Boli)' },
    { id: 'ledger', icon: FileText, label: 'Ledger (Khata)' },
    { id: 'inventory', icon: Package, label: 'Bardana' },
  ];

  return (
    <div className="w-64 h-screen glass border-r flex flex-col p-4 fixed left-0 top-0 z-50">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Gavel className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Mandi<span className="text-indigo-400">Flow</span></h1>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              activeTab === item.id 
                ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-sm" 
                : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 glass-card rounded-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <span className="text-xs font-bold">AS</span>
          </div>
          <div>
            <p className="text-xs font-semibold">Arat Service</p>
            <p className="text-[10px] text-zinc-500">Premium Account</p>
          </div>
        </div>
        <button className="w-full text-center text-[10px] text-indigo-400 hover:underline">Support & Help</button>
      </div>
    </div>
  );
};

// --- Dashboard ---
const Dashboard = () => {
  const { auctions } = useApp();
  
  const stats = [
    { label: "Today's Sales", value: "Rs. 125,400", trend: "+12.5%", color: "text-emerald-400" },
    { label: "Pending Receivables", value: "Rs. 45,000", trend: "-5.2%", color: "text-rose-400" },
    { label: "Total Inward", value: "850 Bags", trend: "+85", color: "text-indigo-400" },
    { label: "Net Profit", value: "Rs. 15,400", trend: "+8.1%", color: "text-amber-400" },
  ];

  const data = auctions.slice(0, 7).reverse().map(a => ({
    name: format(new Date(a.date), 'MMM dd'),
    sales: a.totalAmount / 100,
    profit: (a.totalAmount * 0.06) / 100
  }));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-5 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="w-12 h-12" />
            </div>
            <p className="text-sm font-medium text-zinc-400 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold mb-2">{stat.value}</h3>
            <div className={cn("text-xs font-bold flex items-center gap-1", stat.color)}>
              {stat.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownLeft className="w-3 h-3" />}
              {stat.trend} <span className="text-zinc-500 font-normal ml-1">from yesterday</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Daily Sales & Commission Trend</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span className="text-xs text-zinc-400 transition-colors">Sales (x100)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-200"></div>
                <span className="text-xs text-zinc-400">Profit (x100)</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="90%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#6366f1" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
              <Area type="monotone" dataKey="profit" stroke="#a5b4fc" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 rounded-3xl">
          <h3 className="text-lg font-bold mb-6">Recent Activities</h3>
          <div className="space-y-4">
            {auctions.slice(0, 5).map((a, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-800/30 transition-colors cursor-pointer border border-transparent hover:border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">New Boli Entry</p>
                  <p className="text-[10px] text-zinc-500">#{a.id} • {format(new Date(a.date), 'hh:mm a')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-400">Rs. {a.totalAmount.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 rounded-xl text-xs font-semibold border border-zinc-800 hover:bg-zinc-800 transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Auction Module ---
const Auction = ({ onViewInvoice }: { onViewInvoice: (a: any) => void, key?: string }) => {
  const { auctions, addAuction, parties, items } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({
    supplierId: '',
    customerId: '',
    itemId: '',
    bags: 0,
    weightPerBag: 50,
    trashWeight: 0,
    ratePerKg: 0,
    loadingCharges: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalWeight = (formData.bags * formData.weightPerBag) - formData.trashWeight;
    const totalAmount = totalWeight * formData.ratePerKg;
    const commission = totalAmount * 0.06;
    const labor = formData.bags * 10;
    const marketFee = totalAmount * 0.01;

    addAuction({
      id: `a${Date.now()}`,
      date: new Date().toISOString(),
      ...formData,
      commissionPercent: 6,
      laborCharges: labor,
      marketFee,
      totalWeight,
      totalAmount,
      netSupplierAmount: totalAmount - (commission + labor + marketFee),
      netCustomerAmount: totalAmount + formData.loadingCharges,
    });
    setShowAdd(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Daily Auction Entries (Boli)</h2>
          <p className="text-zinc-500 text-sm">Record new sales and manage daily auction flow</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
        >
          <Plus className="w-5 h-5" />
          Add New Entry
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAdd(false)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl glass-card rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Gavel className="w-6 h-6 text-indigo-400" />
                New Auction Entry
              </h3>
              
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Supplier (Farmer)</label>
                  <select 
                    required
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    value={formData.supplierId}
                    onChange={(e) => setFormData({...formData, supplierId: e.target.value})}
                  >
                    <option value="">Select Supplier</option>
                    {parties.filter(p => p.type === 'supplier').map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Customer (Retailer)</label>
                  <select 
                    required
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    value={formData.customerId}
                    onChange={(e) => setFormData({...formData, customerId: e.target.value})}
                  >
                    <option value="">Select Customer</option>
                    {parties.filter(p => p.type === 'customer').map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Item Name</label>
                  <select 
                    required
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    value={formData.itemId}
                    onChange={(e) => setFormData({...formData, itemId: e.target.value})}
                  >
                    <option value="">Select Item</option>
                    {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Bags (Bori)</label>
                  <input 
                    type="number" required
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    onChange={(e) => setFormData({...formData, bags: parseInt(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Rate per KG</label>
                  <input 
                    type="number" required
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    onChange={(e) => setFormData({...formData, ratePerKg: parseInt(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Weight per Bag</label>
                  <input 
                    type="number" defaultValue={50}
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    onChange={(e) => setFormData({...formData, weightPerBag: parseInt(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Trash (Kaat)</label>
                  <input 
                    type="number" defaultValue={0}
                    className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    onChange={(e) => setFormData({...formData, trashWeight: parseInt(e.target.value)})}
                  />
                </div>

                <div className="col-span-2 pt-4 flex gap-4">
                  <button 
                    type="button" onClick={() => setShowAdd(false)}
                    className="flex-1 py-3 border border-zinc-800 rounded-xl font-bold hover:bg-zinc-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20"
                  >
                    Save Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="glass-card rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900/50 text-zinc-400 uppercase text-[10px] font-bold tracking-widest border-b border-zinc-800">
            <tr>
              <th className="px-6 py-4 text-left">Date & ID</th>
              <th className="px-6 py-4 text-left">Party (Supp / Cust)</th>
              <th className="px-6 py-4 text-left">Item Info</th>
              <th className="px-6 py-4 text-right">Weight (KG)</th>
              <th className="px-6 py-4 text-right">Rate</th>
              <th className="px-6 py-4 text-right">Total Amount</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {auctions.map((item) => (
              <tr key={item.id} id={`auction-${item.id}`} className="hover:bg-indigo-500/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <p className="font-semibold">{format(new Date(item.date), 'dd MMM')}</p>
                  <p className="text-[10px] text-indigo-400 font-mono">#{item.id}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium">{parties.find(p => p.id === item.supplierId)?.name || 'Unknown'}</p>
                  <p className="text-xs text-zinc-500">🔄 {parties.find(p => p.id === item.customerId)?.name || 'Unknown'}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium text-emerald-400">{items.find(i => i.id === item.itemId)?.name || 'Unknown'}</p>
                  <p className="text-xs text-zinc-500">{item.bags} Bags</p>
                </td>
                <td className="px-6 py-4 text-right font-mono font-medium">{item.totalWeight}</td>
                <td className="px-6 py-4 text-right font-mono text-zinc-400">{item.ratePerKg}</td>
                <td className="px-6 py-4 text-right">
                  <p className="font-bold">Rs. {Math.round(item.totalAmount).toLocaleString()}</p>
                  <p className="text-[10px] text-zinc-500">Comm: 6%</p>
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <button 
                    onClick={() => onViewInvoice(item)}
                    className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-indigo-400" title="View Bill"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-rose-400" title="Delete">
                    <Settings className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// --- Party Management ---
const Parties = () => {
  const { parties } = useApp();
  const [filter, setFilter] = useState<'all' | 'supplier' | 'customer'>('all');

  const filteredParties = parties.filter(p => filter === 'all' || p.type === filter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Party Directory</h2>
        <div className="flex p-1 glass-card rounded-xl">
          {(['all', 'supplier', 'customer'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={cn(
                "px-4 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all",
                filter === type ? "bg-indigo-600 text-white shadow-md" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {type}s
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredParties.map((party) => (
          <div key={party.id} className="glass-card p-6 rounded-3xl relative overflow-hidden group">
            <div className={cn(
              "absolute top-0 right-0 w-16 h-16 opacity-10 -mr-6 -mt-6 rounded-full",
              party.type === 'supplier' ? 'bg-emerald-500' : 'bg-indigo-500'
            )}></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                party.type === 'supplier' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'
              )}>
                <Users className="w-6 h-6" />
              </div>
              <div className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                party.type === 'supplier' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-indigo-500/20 text-indigo-400'
              )}>
                {party.type}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-1 tracking-tight">{party.name}</h3>
            <p className="text-sm text-zinc-500 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
              {party.location} • {party.phone}
            </p>

            <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 flex justify-between items-center group-hover:border-indigo-500/30 transition-colors">
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Current Ledger</p>
                <p className={cn(
                  "text-lg font-mono font-bold",
                  party.balance >= 0 ? "text-emerald-400" : "text-rose-400"
                )}>
                  {party.balance >= 0 ? 'Cr.' : 'Dr.'} Rs. {Math.abs(party.balance).toLocaleString()}
                </p>
              </div>
              <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-all hover:scale-110 active:scale-90 shadow-md">
                <ArrowUpRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
        <button className="h-full min-h-[220px] flex flex-col items-center justify-center gap-4 border-2 border-dashed border-zinc-800 rounded-3xl hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all text-zinc-500 hover:text-indigo-400 group">
          <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8" />
          </div>
          <span className="font-semibold">Add New Party</span>
        </button>
      </div>
    </motion.div>
  );
};

// --- Bardana (Crates/Bags) Tracking ---
const BardanaModule = () => {
  const { bardana, addBardanaLog, deleteBardanaLog, parties, items } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [itemFilter, setItemFilter] = useState('');
  const [formData, setFormData] = useState({
    partyId: '',
    itemId: '',
    type: 'sent' as 'sent' | 'received',
    count: 0,
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBardanaLog({
      id: `b${Date.now()}`,
      date: new Date().toISOString(),
      ...formData,
    });
    setShowAdd(false);
  };

  const handleDelete = () => {
    if (confirmDelete) {
      deleteBardanaLog(confirmDelete);
      setConfirmDelete(null);
    }
  };

  const getNetBalance = (partyId: string) => {
    return bardana
      .filter(b => b.partyId === partyId)
      .reduce((acc, curr) => curr.type === 'sent' ? acc + curr.count : acc - curr.count, 0);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Bardana (Crates & Bags)</h2>
          <p className="text-zinc-500 text-sm">Track empty containers sent to or received from parties</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20"
        >
          <Plus className="w-5 h-5" />
          Log Movement
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAdd(false)} className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg glass-card rounded-3xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Package className="w-6 h-6 text-indigo-400" />
                Log Bardana Movement
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Party</label>
                    <select 
                      required className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                      value={formData.partyId} onChange={(e) => setFormData({...formData, partyId: e.target.value})}
                    >
                      <option value="">Select Party</option>
                      {parties.map(p => <option key={p.id} value={p.id}>{p.name} ({p.type})</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Item (Optional)</label>
                    <select 
                      className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                      value={formData.itemId} onChange={(e) => setFormData({...formData, itemId: e.target.value})}
                    >
                      <option value="">Select Item</option>
                      {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Type</label>
                    <select 
                      required className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                      value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value as 'sent' | 'received'})}
                    >
                      <option value="sent">Sent to Party (+)</option>
                      <option value="received">Received from Party (-)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Quantity</label>
                    <input 
                      type="number" required className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                      onChange={(e) => setFormData({...formData, count: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Description / Bag Type</label>
                  <input 
                    type="text" className="w-full bg-zinc-900 border border-zinc-800 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    placeholder="e.g. Jute Bags, Plastic Crates..."
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-3 border border-zinc-800 rounded-xl font-bold hover:bg-zinc-800 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">Save Log</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {confirmDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConfirmDelete(null)} className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm glass-card rounded-3xl p-8 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Are you sure?</h3>
              <p className="text-zinc-500 text-sm mb-8">This action cannot be undone. This log entry will be permanently removed.</p>
              <div className="flex gap-4">
                <button onClick={() => setConfirmDelete(null)} className="flex-1 py-3 border border-zinc-800 rounded-xl font-bold hover:bg-zinc-800 transition-colors">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-3 bg-rose-600 rounded-xl font-bold hover:bg-rose-500 transition-colors shadow-lg shadow-rose-500/20">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 glass-card rounded-xl border-zinc-800">
            <Search className="w-4 h-4 text-zinc-500" />
            <select 
              className="bg-transparent text-xs font-bold text-zinc-300 outline-none cursor-pointer pr-4 uppercase tracking-wider"
              value={itemFilter}
              onChange={(e) => setItemFilter(e.target.value)}
            >
              <option value="">All Items</option>
              {items.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
          <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest hidden sm:block">
            {bardana.filter(b => !itemFilter || b.itemId === itemFilter).length} Logs Found
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden border border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-900/50 text-zinc-400 uppercase text-[10px] font-bold tracking-widest border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-left">Party</th>
                <th className="px-6 py-4 text-left">Item</th>
                <th className="px-6 py-4 text-left">Type</th>
                <th className="px-6 py-4 text-right">Quantity</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {bardana
                .filter(log => !itemFilter || log.itemId === itemFilter)
                .map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 text-zinc-400">{format(new Date(log.date), 'dd MMM yyyy')}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{parties.find(p => p.id === log.partyId)?.name}</p>
                    <p className="text-[10px] text-zinc-500">{log.description}</p>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {items.find(i => i.id === log.itemId)?.name || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                      log.type === 'sent' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-emerald-500/20 text-emerald-400'
                    )}>
                      {log.type}
                    </span>
                  </td>
                  <td className={cn(
                    "px-6 py-4 text-right font-mono font-bold",
                    log.type === 'sent' ? 'text-indigo-400' : 'text-emerald-400'
                  )}>
                    {log.type === 'sent' ? '+' : '-'}{log.count}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setConfirmDelete(log.id)}
                      className="p-2 hover:bg-rose-500/10 text-zinc-500 hover:text-rose-500 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest px-2">Net Balance by Party</h3>
          {parties.map(party => {
            const balance = getNetBalance(party.id);
            if (balance === 0) return null;
            return (
              <div key={party.id} className="glass-card p-4 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{party.name}</p>
                  <p className="text-[10px] text-zinc-500 capitalize">{party.type}</p>
                </div>
                <div className="text-right">
                  <p className={cn("text-lg font-mono font-bold", balance > 0 ? "text-indigo-400" : "text-emerald-400")}>
                    {balance}
                  </p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">Bags Pending</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Layout ---
const AppInner = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedAuction, setSelectedAuction] = useState<any>(null);
  const { searchTerm, setSearchTerm, parties, items } = useApp();

  const InvoiceModal = ({ auction, onClose }: { auction: any, onClose: () => void }) => {
    const supplier = parties.find(p => p.id === auction.supplierId);
    const customer = parties.find(p => p.id === auction.customerId);
    const item = items.find(i => i.id === auction.itemId);

    return (
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md" onClick={onClose}></motion.div>
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="relative w-full max-w-4xl bg-white text-zinc-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          {/* Supplier View */}
          <div className="flex-1 p-8 border-r border-zinc-100">
            <div className="flex justify-between items-start mb-8">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Supplier Bill</span>
              <p className="text-xs text-zinc-400 font-mono">Invoice #{auction.id}-S</p>
            </div>
            <h2 className="text-2xl font-black mb-1">{supplier?.name}</h2>
            <p className="text-sm text-zinc-500 mb-8">{supplier?.location}</p>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Gross Sale ({auction.totalWeight} KG @ {auction.ratePerKg})</span>
                <span className="font-bold">Rs. {auction.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-rose-600">
                <span>Commission (6%)</span>
                <span>- Rs. {Math.round(auction.totalAmount * 0.06).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-rose-600">
                <span>Labor Charges</span>
                <span>- Rs. {auction.laborCharges.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-rose-600">
                <span>Market Fee (1%)</span>
                <span>- Rs. {Math.round(auction.marketFee).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="pt-6 border-t-2 border-dashed border-zinc-200">
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px]">Net Payable</span>
                <span className="text-3xl font-black text-emerald-600">Rs. {Math.round(auction.netSupplierAmount).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Buyer View */}
          <div className="flex-1 p-8 bg-zinc-50">
            <div className="flex justify-between items-start mb-8">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Buyer Bill</span>
              <p className="text-xs text-zinc-400 font-mono">Invoice #{auction.id}-B</p>
            </div>
            <h2 className="text-2xl font-black mb-1">{customer?.name}</h2>
            <p className="text-sm text-zinc-500 mb-8">{customer?.location}</p>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Item Cost ({item?.name})</span>
                <span className="font-bold">Rs. {auction.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-indigo-600">
                <span>Loading Charges</span>
                <span>+ Rs. {auction.loadingCharges.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-400">
                <span>Weight Deduction</span>
                <span>{auction.trashWeight} KG</span>
              </div>
            </div>

            <div className="pt-6 border-t-2 border-dashed border-indigo-200">
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-400 uppercase tracking-widest text-[10px]">Net Receivable</span>
                <span className="text-3xl font-black text-indigo-600">Rs. {Math.round(auction.netCustomerAmount).toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="mt-12 w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-black transition-colors"
            >
              Print & Close
            </button>
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-transparent text-zinc-100 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 relative">
        <header className="flex items-center justify-between mb-10">
          <div className="relative w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Quick search (Parties, Items, Invoices...)" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-zinc-600"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-zinc-600 font-mono border border-zinc-800 px-1.5 py-0.5 rounded pointer-events-none">
              ⌘ K
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Mandi Live</span>
            </div>
            <div className="h-10 w-10 flex items-center justify-center glass-card rounded-xl relative cursor-pointer hover:bg-zinc-800 transition-all">
              <Package className="w-5 h-5 text-zinc-400" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-zinc-950">
                3
              </div>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && <Dashboard key="dashboard" />}
          {activeTab === 'parties' && <Parties key="parties" />}
          {activeTab === 'auctions' && <Auction key="auctions" onViewInvoice={setSelectedAuction} />}
          {activeTab === 'ledger' && (
            <div key="ledger" className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center">
                <FileText className="w-8 h-8 text-zinc-700" />
              </div>
              <h3 className="text-xl font-bold">Party Ledgers (Khata)</h3>
              <p className="text-zinc-500 max-w-xs">Detailed debit/credit transaction history for all supply and retail parties.</p>
            </div>
          )}
          {activeTab === 'inventory' && <BardanaModule key="inventory" />}
        </AnimatePresence>

        <AnimatePresence>
          {selectedAuction && (
            <InvoiceModal auction={selectedAuction} onClose={() => setSelectedAuction(null)} />
          )}
        </AnimatePresence>

        <footer className="mt-20 pt-8 border-t border-zinc-800 flex justify-between items-center text-[11px] text-zinc-600 font-medium uppercase tracking-[0.2em]">
          <div>© 2024 MandiFlow Systems Ltd.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
