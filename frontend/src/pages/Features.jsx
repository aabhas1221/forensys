import React from 'react';
export default function Features(){
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Features</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h4 className="font-semibold">Acquisition</h4>
          <p className="text-slate-300 text-sm mt-2">Write-blocked imaging, SHA-256 at acquisition, audit logs</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Multimedia</h4>
          <p className="text-slate-300 text-sm mt-2">EXIF extraction, basic ELA (demo), copy-move flags (server-side)</p>
        </div>
      </div>
    </div>
  );
}
