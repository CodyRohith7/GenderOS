import React from 'react';
import { Shield, Lock, Phone, Heart, Clock, Scale } from 'lucide-react';

export default function WomensToolkit({ onBack }: { onBack: () => void }) {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-left-4">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="text-slate-500 hover:text-slate-900 transition-colors">
                    ← Back to Dashboard
                </button>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 text-rose-950 p-10 rounded-3xl relative overflow-hidden border border-rose-100">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-4xl font-bold mb-4">Women's Safety & Toolkit</h2>
                    <p className="text-rose-900 text-lg leading-relaxed">
                        Your invisible labor is often overlooked, but it is the backbone of society.
                        We provide tools to <span className="text-rose-600 font-bold">quantify your care work</span> and amplify your voice.
                    </p>
                </div>
                <div className="absolute top-0 right-0 p-10 opacity-5">
                    <Heart className="w-64 h-64 text-rose-600" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tool 1: Safety */}
                <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-rose-200 rounded-xl flex items-center justify-center mb-4 text-rose-800">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-rose-950 mb-2">Safety Plan Generator</h3>
                    <p className="text-rose-800 text-sm mb-4">
                        A discreet tool to generate personalized safety protocols for campus movements and emergency contacts.
                    </p>
                    <button className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-rose-200/50 shadow-lg">
                        Design Plan
                    </button>
                </div>

                {/* Tool 2: Fair Play */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 text-indigo-600">
                        <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Invisible Labor Audit</h3>
                    <p className="text-slate-500 text-sm mb-4">
                        Based on "Fair Play" methodology. Track hours spent on emotional and cognitive labor to visualize the gap.
                    </p>
                    <button className="text-indigo-600 font-semibold text-sm hover:underline">Start Audit →</button>
                </div>
            </div>

            {/* Additional Resources */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Scale className="w-5 h-5 text-slate-500" />
                    Resource Library
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <a href="#" className="block p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <span className="text-xs font-bold text-rose-500 uppercase tracking-wide">Guide</span>
                        <h4 className="font-bold text-slate-900 mt-1">Negotiating Household Tasks</h4>
                    </a>
                    <a href="#" className="block p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">Legal</span>
                        <h4 className="font-bold text-slate-900 mt-1">Campus Safety Rights</h4>
                    </a>
                    <a href="#" className="block p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-wide">Health</span>
                        <h4 className="font-bold text-slate-900 mt-1">Mental Load & Stress</h4>
                    </a>
                </div>
            </div>
        </div>
    );
}
