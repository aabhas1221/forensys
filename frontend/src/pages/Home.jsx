import React from 'react';
import { Link } from 'react-router-dom';
export default function Home(){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl font-bold">ForenSys — Automated OS & Multimedia Analysis</h1>
        <p className="mt-4 text-slate-300">Collect. Analyze. Correlate. Report. Forensic integrity built in.</p>
        <div className="mt-6 flex gap-3">
          <a href="#" className="px-4 py-2 rounded-lg bg-forensys-blue text-slate-900 font-medium">Download Repo</a>
          <Link to="/overview" className="px-4 py-2 rounded-lg border border-slate-700 text-slate-200">Project Overview</Link>
        </div>
        <div className="mt-8 card">
          <h3 className="font-semibold">Success criteria</h3>
          <ul className="mt-3 text-sm text-slate-300 space-y-1">
            <li>&lt; 10 minutes processing for typical dataset (100GB, 1000 images)</li>
            <li>SHA-256 cryptographic verification</li>
            <li>NIST-aligned coverage</li>
          </ul>
        </div>
      </div>
      <div className="card">
        <h3 className="font-semibold">Pipeline</h3>
        <ol className="mt-3 text-sm text-slate-300 space-y-2">
          <li>1) Acquisition — write-blocked imaging with SHA-256</li>
          <li>2) OS Parsing — MFT, Registry, Event logs, Browser artifacts</li>
          <li>3) Media Analysis — EXIF extraction, ELA, copy-move flags</li>
          <li>4) Correlation — unified timeline</li>
          <li>5) Reporting — PDF/HTML/JSON</li>
        </ol>
      </div>
    </section>
  );
}
