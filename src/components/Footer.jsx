import { useState, useEffect, useRef } from 'react';
import api from '../services/api';

export default function Footer() {
    const [visitorCount, setVisitorCount] = useState(0);
    const hasFetched = useRef(false);

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;
        const fetchVisitorCount = async () => {
            try {
                const res = await api.get('/stats/visitors');
                setVisitorCount(res.data.count);
            } catch (error) {
                console.error("Failed to fetch visitor count", error);
                setVisitorCount(0);
            }
        };
        fetchVisitorCount();
    }, []);

    return (
        <footer className="bg-[#0b0f19] border-t border-slate-800 mt-auto relative z-10">
            <div className="container mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="flex items-center gap-3 bg-[#151a28] border border-slate-700/50 px-4 py-2 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                    <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Total Visitors: <span className="text-sky-400 text-sm">{visitorCount.toLocaleString()}</span>
                    </p>
                </div>

                <div className="flex items-center gap-2 text-[17px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Developed By</span>
                    <a
                        href="https://www.linkedin.com/in/gufran-ansari-7279ba303/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 text-white hover:text-sky-400 transition-colors duration-300"
                    >
                        Gufran
                        <svg
                            className="h-5 w-5 fill-current text-slate-400 group-hover:text-sky-400 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all duration-300"
                            viewBox="0 0 24 24"
                        >
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                    </a>
                </div>

            </div>
        </footer>
    );
}