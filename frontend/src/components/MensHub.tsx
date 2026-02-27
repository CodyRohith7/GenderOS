import React from 'react';
import { Share2, Activity, Users, MessageCircle, Moon, BarChart } from 'lucide-react';

export default function MensHub({ onBack }: { onBack: () => void }) {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="text-slate-500 hover:text-slate-900 transition-colors">
                    ← Back to Dashboard
                </button>
            </div>

            <div className="bg-slate-900 text-white p-10 rounded-3xl relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-4xl font-bold mb-4">Men's Insight Hub</h2>
                    <p className="text-slate-300 text-lg leading-relaxed">
                        Data shows <span className="text-blue-400 font-bold">71%</span> of men feel immense pressure to be the sole provider,
                        often at the cost of emotional connection. This space is designed to help you decode those norms.
                    </p>
                </div>
                <div className="absolute top-0 right-0 p-10 opacity-10">
                    <Users className="w-64 h-64" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tool 1 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                        <Activity className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Burnout Self-Check</h3>
                    <p className="text-slate-500 mb-4 text-sm">
                        A private, 2-minute assessment to quantify your "Provider Stress" levels vs. actual financial requirements.
                    </p>
                    <button className="text-blue-600 font-semibold text-sm hover:underline">Start Assessment →</button>
                </div>

                {/* Tool 2 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-100 transition-colors">
                        <MessageCircle className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">"Real Talk" Scripts</h3>
                    <p className="text-slate-500 mb-4 text-sm">
                        Templates to initiate conversations about emotional labor and mental load without feeling awkward.
                    </p>
                    <button className="text-purple-600 font-semibold text-sm hover:underline">View Scripts →</button>
                </div>
            </div>

            {/* Peer Data Section */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <BarChart className="w-5 h-5 text-slate-500" />
                    Community Pulse
                </h3>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-slate-700">Men prioritizing "Time over Money"</span>
                            <span className="font-bold text-slate-900">42% (Rising)</span>
                        </div>
                        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-800 w-[42%]"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-slate-700">Paternity leave utilization</span>
                            <span className="font-bold text-slate-900">18% (Low)</span>
                        </div>
                        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-400 w-[18%]"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
