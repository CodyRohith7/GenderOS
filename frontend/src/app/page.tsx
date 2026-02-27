'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SurveyChat from '../components/SurveyChat';
import Dashboard from '../components/Dashboard';
import { Shield, Sparkles, TrendingUp, Users } from 'lucide-react';
// import { Score } from '../lib/types';

export default function Home() {
  const [view, setView] = useState<'landing' | 'survey' | 'dashboard'>('landing');
  const [scores, setScores] = useState<any>(null);

  const handleSurveyComplete = async (responses: Record<string, any>) => {
    try {
      // Attempt to get real analysis from backend
      try {
        const res = await fetch('http://localhost:8000/scores/compute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ responses }),
        });

        if (res.ok) {
          const data = await res.json();
          // Add dummy ID/timestamp for UI compatibility if needed
          const realScores = {
            id: Date.now(),
            user_id: 1, // Mock user ID
            ...data,
            timestamp: new Date().toISOString()
          };
          setScores(realScores);
          setView('dashboard');
          return;
        }
      } catch (err) {
        console.warn("Backend API not reachable, falling back to mock logic.", err);
      }

      // Fallback Mock Logic
      setTimeout(() => {
        const seed = Object.keys(responses).length + JSON.stringify(responses).length;
        const randomScore = (base: number, variance: number) => {
          return Math.min(100, Math.max(0, Math.floor(base + (Math.random() * variance) - (variance / 2))));
        };

        const mockScores = {
          id: Date.now(),
          user_id: 1,
          unpaid_care_score: randomScore(75, 20),
          norm_pressure_score: randomScore(60, 25),
          safety_risk_score: randomScore(15, 10),
          opportunity_gap_score: randomScore(40, 30),
          derived_risk_tier: Math.random() > 0.5 ? 'Medium' : 'High',
          timestamp: new Date().toISOString()
        };
        setScores(mockScores);
        setView('dashboard');
      }, 1500);

    } catch (e) {
      console.error(e);
    }
  };

  const handleRetakeSurvey = () => {
    setView('survey');
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div
            onClick={() => setView('landing')}
            className="cursor-pointer text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-700"
          >
            GenderOS
          </div>
          <div className="space-x-6 text-sm font-medium">
            <button onClick={() => setView('landing')} className="text-slate-600 hover:text-blue-700 transition-colors">Home</button>
            <Link href="/admin" className="text-slate-600 hover:text-blue-700 transition-colors">Institutional View</Link>
          </div>
        </div>
      </nav>

      {view === 'landing' && (
        <div className="animate-in fade-in duration-700">
          {/* Hero Section */}
          <div className="relative overflow-hidden bg-slate-50 pt-16 pb-32">
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-bold tracking-wide">
                v1.0 Public Beta
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
                Rewrite the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Hidden Rules</span><br /> of Gender.
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 mb-10 max-w-3xl mx-auto leading-relaxed">
                The world's first OS to quantify and rebalance unpaid care, norm pressure, and safety risks using AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setView('survey')}
                  className="bg-blue-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" /> Start Diagnostic
                </button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                    <TrendingUp className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Quantify Labor</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Make invisible work visible. Measure unpaid care load and compare it with community benchmarks.
                  </p>
                </div>
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6">
                    <Users className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Challenge Norms</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Identify where "Provider Pressure" or "Nice Girl Syndrome" is holding you back.
                  </p>
                </div>
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                    <Shield className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Safety First</h3>
                  <p className="text-slate-600 leading-relaxed">
                    AI-powered risk detection for coercion and safety, with instant resource connection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'survey' && (
        <div className="container mx-auto px-6 py-12 animate-in slide-in-from-bottom-5 duration-500">
          <div className="max-w-2xl mx-auto mb-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Diagnostic Chat</h2>
            <p className="text-slate-600">This is safe, anonymous, and powered by GenderOS locally.</p>
          </div>
          <SurveyChat onComplete={handleSurveyComplete} />
        </div>
      )}

      {view === 'dashboard' && scores && (
        <div className="animate-in fade-in duration-700 bg-slate-50 min-h-screen">
          <Dashboard scores={scores} onRetake={handleRetakeSurvey} />
        </div>
      )}
    </main>
  );
}
