import React from 'react';
import { API_BASE } from '../config';
export default function Resources(){
  async function handleUpload(e){
    const f = e.target.files[0];
    if(!f) return;
    const fd = new FormData();
    fd.append('file', f);
    const r = await fetch(`${API_BASE}/process-image`, { method:'POST', body: fd });
    const j = await r.json();
    alert('Processed: ' + JSON.stringify(j, null, 2));
  }
  return (
    <div>
      <h2 className="text-2xl font-semibold">Resources & Demo</h2>
      <div className="card mt-4">
        <label className="block text-sm text-slate-300">Upload image for demo EXIF/ELA</label>
        <input type="file" onChange={handleUpload} className="mt-2" />
        <p className="mt-2 text-xs text-slate-400">Note: backend must be deployed for this feature to work</p>
      </div>
    </div>
  );
}
