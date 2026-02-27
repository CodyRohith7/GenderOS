import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { Calendar, TrendingUp, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';

// Mock History Data - In a real app, this would come from the backend API
const detailedHistoryData = [
    { date: 'Jan 15', care: 85, stress: 72, risk: 20, note: 'Initial Assessment' },
    { date: 'Jan 22', care: 82, stress: 68, risk: 18, note: 'Started tracking chores' },
    { date: 'Jan 29', care: 78, stress: 65, risk: 15, note: 'Partner conversation' },
    { date: 'Feb 05', care: 75, stress: 60, risk: 12, note: 'Weekly sync established' },
    { date: 'Feb 12', care: 72, stress: 58, risk: 10, note: 'Outsourced cleaning' },
    { date: 'Feb 19', care: 68, stress: 55, risk: 8, note: 'Current Status' },
];

export default function HistoryView() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                        Comprehensive Activity Log
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">Timeline of your key metrics and milestones.</p>
                </div>
                <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold">
                    Last 30 Days
                </div>
            </div>

            {/* Main Trend Graph */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">Score Trends</h4>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={detailedHistoryData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorCare" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <CartesianGrid vertical={false} stroke="#f1f5f9" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                            />
                            <Area type="monotone" dataKey="care" name="Unpaid Care" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorCare)" />
                            <Area type="monotone" dataKey="stress" name="Norm Pressure" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Assessment History Logs */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold text-slate-900">Assessment Logs</h3>
                </div>
                <div className="divide-y divide-slate-100">
                    {detailedHistoryData.slice().reverse().map((log, idx) => (
                        <div key={idx} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                                    {log.date.split(' ')[0]}<br />{log.date.split(' ')[1]}
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-900 text-sm">{log.note}</h5>
                                    <div className="flex gap-3 mt-1">
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full bg-red-500"></div> Care: {log.care}
                                        </span>
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full bg-amber-500"></div> Stress: {log.stress}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${log.risk < 15 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {log.risk < 15 ? 'Low Risk' : 'Medium Risk'}
                                </span>
                                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-600 transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
