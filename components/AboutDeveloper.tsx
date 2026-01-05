import React from 'react';
import { ArrowLeft, User, Award, Linkedin, BookOpen, Layers } from 'lucide-react';

const AboutDeveloper: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="flex flex-col h-full bg-slate-950 overflow-y-auto relative">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
            
            <div className="relative w-full max-w-5xl mx-auto p-8 pt-16 z-10">
                <button onClick={onBack} className="absolute top-6 left-6 text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                    <ArrowLeft size={14}/> Return to Dashboard
                </button>
                
                {/* Header Profile Section */}
                <div className="flex flex-col md:flex-row gap-10 items-start mb-16 border-b border-slate-800 pb-12">
                    <div className="w-48 h-48 shrink-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center border-4 border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.15)] relative overflow-hidden group">
                        <User size={80} className="text-slate-600 group-hover:text-cyan-400 transition-colors duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">The Architect</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black mb-4 text-white font-['Rajdhani'] tracking-tight">
                            ANTONY MICHAELINE
                        </h1>
                        <h2 className="text-slate-400 text-xl font-medium mb-8 leading-relaxed max-w-2xl">
                            HR Leader bridging the gap between <span className="text-cyan-400 font-bold">Industrial‑Organizational Psychology</span> and <span className="text-cyan-400 font-bold">Ethical AI</span>.
                        </h2>
                        
                        <div className="flex flex-wrap gap-4">
                            <a href="#" className="flex items-center gap-2 bg-[#0077b5] hover:bg-[#006396] text-white px-5 py-3 rounded-lg font-bold transition-all shadow-lg hover:-translate-y-1">
                                <Linkedin size={20} /> LinkedIn (15k+)
                            </a>
                            <div className="flex items-center gap-2 bg-slate-800 text-slate-300 px-5 py-3 rounded-lg font-bold border border-slate-700">
                                <BookOpen size={20} className="text-purple-400"/> Dynamic Dialogues
                            </div>
                            <div className="flex items-center gap-2 bg-slate-800 text-slate-300 px-5 py-3 rounded-lg font-bold border border-slate-700">
                                <Layers size={20} className="text-green-400"/> ShiftAI.HR
                            </div>
                        </div>
                    </div>
                </div>

                {/* Biography Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-slate-300 leading-relaxed text-lg">
                    
                    {/* Main Bio */}
                    <div className="md:col-span-8 space-y-8">
                        <p>
                            <span className="text-white font-bold text-xl">Antony Michaeline</span> is an HR leader with experience across retention, employee experience, and business HR. His work blends HR governance, industrial‑organizational psychology, digitization, and the responsible use of AI in HR to help organizations strengthen engagement, improve workforce stability, and make informed people decisions.
                        </p>
                        <p>
                            He currently leads retention and employee experience initiatives, focusing on structured processes and data‑supported insights. In previous roles, he has served as the HR Head for multiple verticals, supporting diverse business units through transformation, talent programs, and operational HR leadership.
                        </p>
                        <p>
                            Antony’s career spans HR governance, talent retention, employee welfare, business HR, digitization, and university relations. His perspectives on employer branding and inclusion have been featured in People Matters and HR.com. He also contributes to the global HR community as a judge for the <span className="text-cyan-400 font-bold">Stevies, Brandon Hall, and Globee Awards</span>.
                        </p>
                    </div>

                    {/* Sidebar / Highlights */}
                    <div className="md:col-span-4 space-y-8">
                        <div className="bg-slate-900/50 p-6 rounded-xl border-l-4 border-cyan-500">
                            <h3 className="text-white font-bold uppercase tracking-widest mb-4 flex items-center">
                                <Award className="mr-2 text-cyan-500" /> Impact
                            </h3>
                            <p className="text-sm text-slate-400 mb-4">
                                With more than 15,000 followers on LinkedIn, Antony is an active voice in the HR and people‑analytics space.
                            </p>
                            <p className="text-sm text-slate-400">
                                He runs two awareness magazines—<strong>Dynamic Dialogues</strong> and <strong>ShiftAI.HR</strong>—followed by senior professionals including Directors, CHROs, and CEOs seeking insights on leadership and workforce trends.
                            </p>
                        </div>

                        <div className="bg-slate-900/50 p-6 rounded-xl border-l-4 border-purple-500">
                            <h3 className="text-white font-bold uppercase tracking-widest mb-4">Philosophy</h3>
                            <p className="text-sm text-slate-400 italic">
                                "Simplifying complex HR topics and creating practical tools that help HR teams operate with clarity and confidence."
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Statement */}
                <div className="mt-16 pt-8 border-t border-slate-800 text-center">
                    <p className="text-slate-500 max-w-3xl mx-auto">
                        His long‑term focus is on strengthening HR practice through thoughtful design, ethical technology adoption, and a deep understanding of human behavior.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutDeveloper;