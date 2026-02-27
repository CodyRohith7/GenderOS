'use client';

import React, { useState } from 'react';
import {
    RadialBarChart, RadialBar, Legend, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
    BarChart, Bar, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Score } from '../lib/types';
import { Share2, Clock, Map, Activity, Shield, Heart, Briefcase, TrendingUp, AlertTriangle, CheckCircle, Scale } from 'lucide-react';
import MensHub from './MensHub';
import WomensToolkit from './WomensToolkit';

import HistoryView from './HistoryView';

interface DashboardProps {
    scores: Score;
    onRetake: () => void;
}

export default function Dashboard({ scores, onRetake }: DashboardProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'resources' | 'mens-hub' | 'womens-toolkit'>('overview');
    const [showActions, setShowActions] = useState(false);

    // Data for Radial Chart
    const currentData = [
        { name: 'Unpaid Care', score: scores.unpaid_care_score, fill: '#ef4444' }, // Red
        { name: 'Norm Pressure', score: scores.norm_pressure_score, fill: '#f59e0b' }, // Amber
        { name: 'Safety Risk', score: scores.safety_risk_score, fill: '#10b981' }, // Emerald
        { name: 'Opp. Gap', score: scores.opportunity_gap_score, fill: '#3b82f6' }, // Blue
    ];

    // Mock History Data
    const historyData = [
        { date: 'Week 1', care: 85, stress: 70 },
        { date: 'Week 2', care: 82, stress: 68 },
        { date: 'Week 3', care: 78, stress: 65 },
        { date: 'Current', care: scores.unpaid_care_score, stress: scores.norm_pressure_score },
    ];

    // Mock Comparison Data
    const comparisonData = [
        { metric: 'Care Load', You: scores.unpaid_care_score, Avg: 45 },
        { metric: 'Safety', You: scores.safety_risk_score, Avg: 20 },
    ];

    // Data for Radar Chart (Multi-parameter comparison)
    const radarData = [
        { subject: 'Unpaid Care', A: scores.unpaid_care_score, B: 45, fullMark: 100 },
        { subject: 'Norm Pressure', A: scores.norm_pressure_score, B: 60, fullMark: 100 },
        { subject: 'Safety Risk', A: scores.safety_risk_score, B: 30, fullMark: 100 },
        { subject: 'Opp. Gap', A: scores.opportunity_gap_score, B: 50, fullMark: 100 },
        { subject: 'Mental Load', A: (scores.unpaid_care_score + scores.norm_pressure_score) / 2, B: 55, fullMark: 100 },
    ];

    const getRiskColor = (tier: string) => {
        switch (tier) {
            case 'High': return 'text-red-700 bg-red-50 border-red-200';
            case 'Medium': return 'text-amber-700 bg-amber-50 border-amber-200';
            default: return 'text-emerald-700 bg-emerald-50 border-emerald-200';
        }
    };

    const handleGenerateActionPlan = () => {
        setShowActions(true);
    };

    const handleResourceClick = (type: string) => {
        alert(`Navigating to ${type} Toolkit... (Content Placeholder)`);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 bg-slate-50 min-h-screen">
            {/* Header / Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">GenderOS Dashboard</h2>
                    <p className="text-slate-500 text-sm">Real-time analysis of your socio-economic indicators</p>
                </div>
                <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl">
                    {['overview', 'history', 'resources'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === tab
                                ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-black/5'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                    <button
                        onClick={onRetake}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-all text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 border-l border-slate-200 ml-2"
                    >
                        Retake Diagnostics
                    </button>
                </div>
            </div>

            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Top Row: Key Metrics Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: 'Unpaid Care', score: scores.unpaid_care_score, color: 'text-rose-600', bg: 'bg-rose-50', icon: Clock },
                            { title: 'Norm Pressure', score: scores.norm_pressure_score, color: 'text-amber-600', bg: 'bg-amber-50', icon: Scale },
                            { title: 'Safety Risk', score: scores.safety_risk_score, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: Shield },
                            { title: 'Opp. Gap', score: scores.opportunity_gap_score, color: 'text-blue-600', bg: 'bg-blue-50', icon: TrendingUp },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div>
                                    <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{item.title}</p>
                                    <h4 className={`text-2xl font-bold ${item.color} mt-1`}>{item.score}/100</h4>
                                </div>
                                <div className={`p-3 rounded-full ${item.bg}`}>
                                    <item.icon className={`w-6 h-6 ${item.color}`} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                        {/* LEFT COL: Radar Analysis */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-indigo-600" />
                                    Comparative Analysis
                                </h3>
                                <div className="flex gap-4 text-xs font-medium">
                                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-indigo-500 rounded-full"></div> You</div>
                                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-300 rounded-full"></div> Community Avg</div>
                                </div>
                            </div>
                            <div className="h-[350px] w-full bg-slate-50/50 rounded-xl border border-slate-100 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                        <PolarGrid stroke="#e2e8f0" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                        <Radar name="You" dataKey="A" stroke="#6366f1" strokeWidth={3} fill="#6366f1" fillOpacity={0.2} />
                                        <Radar name="Community" dataKey="B" stroke="#cbd5e1" strokeWidth={2} fill="#cbd5e1" fillOpacity={0.1} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                            itemStyle={{ color: '#1e293b', fontWeight: 600 }}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* RIGHT COL: AI Deep Dive */}
                        <div className="space-y-6">
                            {/* Deep Dive Box */}
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
                                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-teal-600" />
                                    AI Deep Dive
                                </h3>

                                <div className="space-y-4 flex-1">
                                    {/* Strengths */}
                                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-800 mb-2">
                                            <CheckCircle className="w-4 h-4" /> Safety Resilience
                                        </h4>
                                        <p className="text-xs text-emerald-700 leading-relaxed">
                                            Your safety score (92/100) is in the top 10% of users. Your campus environment and support network are strong assets.
                                        </p>
                                    </div>

                                    {/* Alert Area */}
                                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-rose-800 mb-2">
                                            <AlertTriangle className="w-4 h-4" /> High Burnout Risk
                                        </h4>
                                        <p className="text-xs text-rose-700 leading-relaxed">
                                            Unpaid care load (75/100) is 2.5x the community average. This is the primary driver of your "Norm Pressure".
                                        </p>
                                        <div className="mt-3 w-full bg-rose-200 rounded-full h-1.5">
                                            <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                                        </div>
                                    </div>

                                    {/* Opportunity */}
                                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-blue-800 mb-2">
                                            <TrendingUp className="w-4 h-4" /> Career Upside
                                        </h4>
                                        <p className="text-xs text-blue-700 leading-relaxed">
                                            Reducing care hours by 5h/week could potentially increase your "Opportunity Gap" score by 15 points.
                                        </p>
                                    </div>
                                </div>

                                {!showActions ? (
                                    <button
                                        onClick={handleGenerateActionPlan}
                                        className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-slate-200 active:scale-95"
                                    >
                                        Generate Tailored Plan
                                    </button>
                                ) : (
                                    <div className="mt-6 animate-in fade-in slide-in-from-bottom-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="font-bold text-slate-800 text-sm">Action Plan Ready</h4>
                                            <button onClick={() => setShowActions(false)} className="text-xs text-slate-400 hover:text-slate-600">Close</button>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex gap-3 items-center p-3 bg-slate-50 border border-slate-100 rounded-lg">
                                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">1</div>
                                                <span className="text-xs text-slate-700 font-medium">Log chore hours specific to "Cooking" vs "Cleaning".</span>
                                            </div>
                                            <div className="flex gap-3 items-center p-3 bg-slate-50 border border-slate-100 rounded-lg">
                                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">2</div>
                                                <span className="text-xs text-slate-700 font-medium">Use "Fair Play" cards this weekend.</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* HISTORY TAB */}
            {activeTab === 'history' && (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-purple-600" /> Progress Over Time
                    </h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={historyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Line type="monotone" dataKey="care" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-center text-gray-500 mt-4 text-sm">
                        Tracking your "Unpaid Care" (Red) and "Norm Pressure" (Orange) over 4 weeks.
                    </p>
                </div>
            )}

            {/* RESOURCES TAB (Men/Women Sections) */}
            {activeTab === 'resources' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Men's Section */}
                    <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Briefcase className="w-32 h-32" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Men's Insights & Tools</h3>
                        <p className="text-slate-300 mb-6">
                            Break free from "Provider Pressure". Tools to redistribute emotional labor and connect with peers.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3">
                                <div className="bg-blue-500/20 p-2 rounded-lg"><Activity className="w-4 h-4 text-blue-400" /></div>
                                <span className="text-sm font-medium">Burnout Self-Assessment</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="bg-purple-500/20 p-2 rounded-lg"><Share2 className="w-4 h-4 text-purple-400" /></div>
                                <span className="text-sm font-medium">Script: "Sharing the Mental Load"</span>
                            </li>
                        </ul>
                        <button
                            onClick={() => setActiveTab('mens-hub')}
                            className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl border border-white/10 transition-all font-semibold"
                        >
                            Explore Men's Hub
                        </button>
                    </div>

                    {/* Women's Section */}
                    <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-2xl shadow-sm border border-rose-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Heart className="w-32 h-32 text-rose-900" />
                        </div>
                        <h3 className="text-2xl font-bold text-rose-900 mb-4">Women's Safety & Care</h3>
                        <p className="text-rose-700 mb-6">
                            Quantify your invisible labor and access safety tools.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3">
                                <div className="bg-rose-200 p-2 rounded-lg"><Shield className="w-4 h-4 text-rose-700" /></div>
                                <span className="text-sm font-medium text-rose-900">Safety Plan Generator</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="bg-rose-200 p-2 rounded-lg"><Clock className="w-4 h-4 text-rose-700" /></div>
                                <span className="text-sm font-medium text-rose-900">Fair Play Time Audit</span>
                            </li>
                        </ul>
                        <button
                            onClick={() => setActiveTab('womens-toolkit')}
                            className="w-full bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-xl shadow-lg shadow-rose-200 transition-all font-semibold"
                        >
                            Open Women's Toolkit
                        </button>
                    </div>
                </div>
            )}

            {/* MEN'S HUB TAB */}
            {activeTab === 'mens-hub' && (
                <MensHub onBack={() => setActiveTab('resources')} />
            )}

            {/* WOMEN'S TOOLKIT TAB */}
            {activeTab === 'womens-toolkit' && (
                <WomensToolkit onBack={() => setActiveTab('resources')} />
            )}
        </div>
    );
}
