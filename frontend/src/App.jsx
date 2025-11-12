import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Overview from './pages/Overview';
import Features from './pages/Features';
import Resources from './pages/Resources';

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800/40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-forensys-blue" aria-hidden>
              <rect x="1" y="1" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M6 12h12M12 6v12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <div>
              <div className="font-semibold text-lg">ForenSys</div>
              <div className="text-xs text-slate-400">Automated OS & Multimedia Analysis Toolkit</div>
            </div>
          </Link>
          <nav className="hidden md:flex gap-3 items-center">
            <Link to="/overview" className="text-slate-200/90 hover:text-white text-sm">Project</Link>
            <Link to="/features" className="text-slate-200/90 hover:text-white text-sm">Features</Link>
            <Link to="/resources" className="text-slate-200/90 hover:text-white text-sm">Resources</Link>
            <a href="#" className="ml-4 px-3 py-2 rounded bg-forensys-blue text-slate-900 text-sm">Download Repo</a>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/overview" element={<Overview/>}/>
          <Route path="/features" element={<Features/>}/>
          <Route path="/resources" element={<Resources/>}/>
        </Routes>
      </main>
      <footer className="mt-16 border-t border-slate-800/40">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="font-semibold">ForenSys</div>
            <div className="text-slate-400 text-sm mt-2">MIT License • Research & prototype toolkit</div>
          </div>
          <div className="text-sm text-slate-400">References: NIST SP 800-86 · ISO 27037</div>
        </div>
      </footer>
    </div>
  );
}
