'use client';

import React, { useEffect, useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { api } from '../lib/api';
// import { AnalyticsData } from '../lib/types'; // Using loose typing for MVP speed if needed, or define locally

interface MetricData {
    gender: string;
    score: number;
}

interface RiskData {
    name: string;
    value: number;
    color: string;
}

export default function InstitutionalDashboard() {
    const [loading, setLoading] = useState(true);
    const [careData, setCareData] = useState<MetricData[]>([]);
    const [riskData, setRiskData] = useState<RiskData[]>([]);

    const [lastUpdated, setLastUpdated] = useState<string>('');

    useEffect(() => {
        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        // Simulation of API fetch
        setTimeout(() => {
            setCareData([
                { gender: 'Female', score: 22.3 },
                { gender: 'Male', score: 8.1 }
            ]);
            setRiskData([
                { name: 'High Risk', value: 18, color: '#ef4444' },    // Red
                { name: 'Medium Risk', value: 45, color: '#f59e0b' },  // Amber
                { name: 'Low Risk', value: 120, color: '#10b981' }     // Emerald
            ]);
            setLoading(false);
        }, 800);
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="p-6 md:p-10 bg-slate-50 min-h-screen font-sans">
            <header className="mb-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Institutional Analytics</h1>
                        <p className="text-slate-500 mt-2 text-lg">Sanitized aggregate data for policy decision-making.</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-sm font-medium text-slate-600">
                        Last Updated: <span className="text-slate-900">Today, {lastUpdated}</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

                {/* Unpaid Care Gap - Bar Chart */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Unpaid Care Hours (Avg/Week)</h3>
                        <p className="text-slate-500 text-sm">Comparison of invisible labor load by gender.</p>
                    </div>

                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={careData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="gender" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 14, fontWeight: 500 }} width={60} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                                    {careData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.gender === 'Female' ? '#ec4899' : '#3b82f6'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-auto pt-6 border-t border-slate-100">
                        <div className="flex items-start gap-3 bg-red-50 p-4 rounded-xl border border-red-100">
                            <span className="text-2xl">🚨</span>
                            <div>
                                <h4 className="font-bold text-red-900 text-sm">Critical Disparity Alert</h4>
                                <p className="text-red-700 text-sm mt-1">
                                    Women perform <span className="font-bold">2.75x</span> more unpaid care work than men in this cohort.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Risk Distribution - Pie Chart */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Safety Risk Distribution</h3>
                        <p className="text-slate-500 text-sm">Current population risk stratification.</p>
                    </div>

                    <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8">
                        <div className="h-48 w-48 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={riskData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {riskData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            {/* Center Statistic */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold text-slate-800">183</span>
                                <span className="text-xs text-slate-500 font-medium uppercase">Total Users</span>
                            </div>
                        </div>

                        {/* Custom Legend */}
                        <div className="space-y-3 w-full md:w-auto">
                            {riskData.map((item) => (
                                <div key={item.name} className="flex items-center justify-between md:justify-start gap-4 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-sm font-medium text-slate-700">{item.name}</span>
                                    </div>
                                    <span className="font-bold text-slate-900">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="text-red-900 font-bold text-sm">Action Required</h4>
                                <p className="text-red-700 text-sm mt-1">18 users flagged High Risk. Protocol: Activate safety outreach team.</p>
                            </div>
                            <button className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded-md font-semibold transition-colors shadow-sm">
                                Dispatch Team
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Policy Recommendations */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">AI Policy Recommendations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                        <div className="flex justify-between items-start mb-4">
                            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Care Gap</span>
                            <span className="text-slate-300 group-hover:text-blue-200 transition-colors text-5xl font-black absolute -right-2 -top-2 opacity-20">01</span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-3">Subsidize Campus Daycare</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Data shows 60% of female drop-off correlates with childcare hours. Subsidizing care could retain 40+ students/year.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                        <div className="flex justify-between items-start mb-4">
                            <span className="bg-purple-50 text-purple-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Norm Pressure</span>
                            <span className="text-slate-300 group-hover:text-purple-200 transition-colors text-5xl font-black absolute -right-2 -top-2 opacity-20">02</span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-3">"Real Talk" Men's Workshops</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            71% of men report high "provider pressure". Launch counseling focused on masculinity norms and mental health.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
                        <div className="flex justify-between items-start mb-4">
                            <span className="bg-teal-50 text-teal-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Safety Flags</span>
                            <span className="text-slate-300 group-hover:text-teal-200 transition-colors text-5xl font-black absolute -right-2 -top-2 opacity-20">03</span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-3">Expand Shuttle Hours</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            High risk flags cluster around late-night library shifts. Extend shuttle service to 2 AM to reduce incidents.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
