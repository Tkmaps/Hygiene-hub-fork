
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 2000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 1890 },
  { name: 'Sat', revenue: 2390 },
  { name: 'Sun', revenue: 3490 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="p-4 md:p-10 space-y-10 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Dashboard Overview</h1>
          <p className="text-slate-500 text-lg">Good morning, here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <button className="h-12 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <span className="material-symbols-outlined text-lg">calendar_today</span>
            Last 30 Days
          </button>
          <button className="h-12 px-6 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
            <span className="material-symbols-outlined text-lg">add</span>
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Sales', value: '$12,450', change: '+12%', icon: 'payments', color: 'text-primary', bg: 'bg-blue-50' },
          { label: 'Active Orders', value: '45', change: '+5%', icon: 'shopping_bag', color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Low Stock', value: '3 Items', change: '+2', icon: 'warning', color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Revenue', value: '$45,200', change: '0%', icon: 'account_balance', color: 'text-purple-500', bg: 'bg-purple-50' }
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className={`text-xs font-black px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <h4 className="text-3xl font-black">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold">Revenue Analytics</h3>
              <p className="text-sm text-slate-500">Revenue trends over the last 7 days</p>
            </div>
            <span className="text-emerald-600 font-bold">+12% vs last week</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1392ec" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1392ec" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <Tooltip 
                   contentStyle={{backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                   itemStyle={{color: '#1392ec', fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#1392ec" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold mb-8">Inventory Health</h3>
          <div className="space-y-8 flex-1">
             {[
               { name: 'UltraSoft TP (12pk)', health: 12, color: 'bg-red-500' },
               { name: 'Luxury Cotton Weave', health: 45, color: 'bg-orange-500' },
               { name: 'Hand Sanitizer (500ml)', health: 8, color: 'bg-red-500' },
               { name: 'Recycled Tissue Bulk', health: 88, color: 'bg-emerald-500' }
             ].map(item => (
               <div key={item.name} className="space-y-2">
                 <div className="flex justify-between text-sm font-bold">
                   <span>{item.name}</span>
                   <span className={item.health < 20 ? 'text-red-500' : 'text-slate-500'}>{item.health}%</span>
                 </div>
                 <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                   <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: `${item.health}%` }} />
                 </div>
               </div>
             ))}
          </div>
          <button className="w-full mt-10 h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all">
            Manage Inventory
          </button>
        </div>
      </div>
    </div>
  );
};
