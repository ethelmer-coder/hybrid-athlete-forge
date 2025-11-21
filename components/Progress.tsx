import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { TrendingUp, Activity, Calendar, Trophy, Footprints, Dumbbell, Zap } from 'lucide-react';

// Mock data for history (simulating last 6 weeks)
const weeklyStats = [
  { name: 'Week 1', runKm: 15, strengthSessions: 3, avgRpe: 6.5 },
  { name: 'Week 2', runKm: 18, strengthSessions: 4, avgRpe: 7.0 },
  { name: 'Week 3', runKm: 22, strengthSessions: 3, avgRpe: 7.5 },
  { name: 'Week 4', runKm: 12, strengthSessions: 2, avgRpe: 5.0 }, // Deload
  { name: 'Week 5', runKm: 25, strengthSessions: 4, avgRpe: 8.0 },
  { name: 'Current', runKm: 28, strengthSessions: 4, avgRpe: 8.5 },
];

const zoneDistribution = [
  { name: 'Zone 1 (Recovery)', value: 15, color: '#94a3b8' },
  { name: 'Zone 2 (Endurance)', value: 45, color: '#3b82f6' },
  { name: 'Zone 3 (Tempo)', value: 20, color: '#fbbf24' },
  { name: 'Zone 4 (Threshold)', value: 15, color: '#f97316' },
  { name: 'Zone 5 (Max)', value: 5, color: '#ef4444' },
];

const StatCard = ({ icon: Icon, label, value, trend, trendUp }: any) => (
  <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 bg-slate-700 rounded-lg text-emerald-400">
        <Icon className="w-5 h-5" />
      </div>
      <div className={`flex items-center text-xs font-medium px-2 py-1 rounded ${trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
        {trend}
      </div>
    </div>
    <p className="text-slate-400 text-sm mb-1">{label}</p>
    <h3 className="text-2xl font-bold text-white">{value}</h3>
  </div>
);

export const Progress: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white">Training Progress</h2>
        <p className="text-slate-400 mt-1">Analytics based on your recent training blocks.</p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={Footprints} 
          label="Monthly Run Volume" 
          value="120 km" 
          trend="+12% vs last mo" 
          trendUp={true} 
        />
        <StatCard 
          icon={Dumbbell} 
          label="Strength Sessions" 
          value="16" 
          trend="Consistent" 
          trendUp={true} 
        />
        <StatCard 
          icon={Zap} 
          label="Avg Intensity (RPE)" 
          value="7.2" 
          trend="+0.5 vs last mo" 
          trendUp={true} 
        />
        <StatCard 
          icon={Trophy} 
          label="Est. 5k PB" 
          value="22:15" 
          trend="-45s improvement" 
          trendUp={true} 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Volume Chart */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" /> Volume & Frequency
            </h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyStats} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#3b82f6" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Run (km)', angle: -90, position: 'insideLeft', style: { fill: '#3b82f6' } }} />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={12} tickLine={false} axisLine={false} label={{ value: 'Lifts', angle: 90, position: 'insideRight', style: { fill: '#10b981' } }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="runKm" name="Run Distance (km)" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={50} />
                <Line yAxisId="right" type="monotone" dataKey="strengthSessions" name="Strength Sessions" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Intensity Distribution */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-400" /> Heart Rate Distribution
            </h3>
          </div>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={zoneDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {zoneDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent PRs / Milestones */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-400" /> Recent Milestones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {[
             { title: 'First 10k Run', date: '2 days ago', icon: '🏃‍♂️' },
             { title: 'Deadlift 100kg', date: 'Last week', icon: '🏋️‍♂️' },
             { title: '4 Week Streak', date: 'Today', icon: '🔥' }
           ].map((milestone, idx) => (
             <div key={idx} className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 hover:border-emerald-500/30 transition-colors">
               <span className="text-2xl">{milestone.icon}</span>
               <div>
                 <p className="font-bold text-white">{milestone.title}</p>
                 <p className="text-xs text-slate-500">{milestone.date}</p>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
