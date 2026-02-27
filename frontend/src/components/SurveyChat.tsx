'use client';

import React, { useState, useEffect, useRef } from 'react';
import { surveyQuestions, Question } from '../data/surveyQuestions';
// import { motion } from 'framer-motion'; // Will enable once installed

interface Message {
    id: string;
    sender: 'bot' | 'user';
    text: string;
}

interface SurveyChatProps {
    onComplete: (responses: Record<string, any>) => void;
}

export default function SurveyChat({ onComplete }: SurveyChatProps) {
    const [messages, setMessages] = useState<Message[]>([
        { id: 'start', sender: 'bot', text: "Hi! I'm GenderOS. Let's understand your daily life. This is safe and anonymous." }
    ]);
    const [currentQuestionId, setCurrentQuestionId] = useState<string | null>('q1');
    const [responses, setResponses] = useState<Record<string, any>>({});
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getAdaptiveText = (q: Question) => {
        if (!q.variations) return q.text;

        const gender = responses['q2'] as string;
        const age = responses['q1'] as string;

        for (const v of q.variations) {
            if (v.gender && v.gender === gender) return v.text;
            if (v.age && v.age === age) return v.text;
        }
        return q.text;
    };

    useEffect(() => {
        if (currentQuestionId === 'end') {
            const timer = setTimeout(() => {
                setMessages(prev => [...prev, { id: 'finish', sender: 'bot', text: "Thanks! Analyzing your data now..." }]);
                onComplete(responses);
            }, 1000);
            return () => clearTimeout(timer);
        }

        const question = surveyQuestions.find(q => q.id === currentQuestionId);
        if (question) {
            const text = getAdaptiveText(question);
            const timer = setTimeout(() => {
                setMessages(prev => [...prev, { id: question.id, sender: 'bot', text: text }]);
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [currentQuestionId]);

    const handleOptionSelect = (option: string) => {
        setMessages(prev => [...prev, { id: 'user-' + Date.now(), sender: 'user', text: option }]);
        handleResponse(option);
    };

    const handleResponse = (answer: string | number) => {
        if (!currentQuestionId) return;

        const newResponses = { ...responses, [currentQuestionId]: answer };
        setResponses(newResponses);

        const currentQ = surveyQuestions.find(q => q.id === currentQuestionId);
        let nextId = currentQ?.next as string || 'end';

        // --- BRANCHING LOGIC ---
        // Special logic for Q8 -> Branches based on Q2 (Gender)
        if (currentQuestionId === 'q8') {
            const gender = newResponses['q2']; // Make sure Q2 is the ID for Gender
            if (gender === 'Man') {
                nextId = 'q9';
            } else if (gender === 'Woman') {
                nextId = 'q19';
            } else {
                // Fallback for Non-binary/Other/Prefer not to say -> Go to Common Questions
                nextId = 'q28';
            }
        }

        // Manual override for end of branches to ensure they rejoin common flow
        if (currentQuestionId === 'q18' && nextId === 'q28') nextId = 'q28'; // Explicit check, though logic helps
        if (currentQuestionId === 'q27' && nextId === 'q28') nextId = 'q28';

        if (nextId) {
            setCurrentQuestionId(nextId);
        }
    };

    const handleSend = () => {
        if (!inputText.trim()) return;
        setMessages(prev => [...prev, { id: 'user-' + Date.now(), sender: 'user', text: inputText }]);
        setInputText('');
        handleResponse(inputText); // Allows free text submission
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSend();
    };

    const currentQ = surveyQuestions.find(q => q.id === currentQuestionId);

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 scrollbar-thin scrollbar-thumb-gray-200">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm md:text-base leading-relaxed shadow-sm transition-all ${msg.sender === 'user'
                                ? 'bg-blue-600 text-white rounded-br-none'
                                : 'bg-white text-slate-800 rounded-bl-none border border-gray-100'
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.02)] flex flex-col gap-3">

                {/* Options / Scale Area */}
                {currentQ?.type === 'choice' || currentQ?.type === 'boolean' ? (
                    <div className="flex flex-wrap gap-2 justify-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {currentQ.options?.map(opt => (
                            <button
                                key={opt}
                                onClick={() => handleOptionSelect(opt)}
                                className="px-5 py-2 bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 rounded-full border border-slate-200 hover:border-indigo-200 transition-all font-medium text-sm shadow-sm active:scale-95"
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                ) : currentQ?.type === 'scale' ? (
                    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex justify-between text-xs text-gray-500 px-1 font-medium tracking-wide uppercase">
                            <span>Not at all</span>
                            <span>Extremely</span>
                        </div>
                        <div className="flex justify-between gap-1">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                <button
                                    key={num}
                                    onClick={() => handleOptionSelect(String(num))}
                                    className="flex-1 h-10 bg-slate-50 hover:bg-blue-600 hover:text-white rounded-lg border border-slate-200 text-slate-600 font-bold transition-all text-sm"
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : null}

                {/* Text Input - Always Visible (or at least for most types if desired, but user asked for BOTH) */}
                <div className="flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={currentQ ? "Type your answer..." : "..."}
                        className="flex-1 px-5 py-3.5 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 placeholder-slate-400 bg-slate-50 focus:bg-white"
                        disabled={!currentQ}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3.5 rounded-full transition-all w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
