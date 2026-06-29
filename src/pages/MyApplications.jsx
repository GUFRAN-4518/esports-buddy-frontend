import { useState, useEffect } from 'react';
import api from '../services/api';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchMyApps = async () => {
      try {
        const { data } = await api.get('/applications/my-applications');
        setApplications(data);
      } catch (error) {
        console.error('Error fetching applications', error);
      }
    };
    fetchMyApps();
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8 uppercase tracking-widest border-l-4 border-sky-500 pl-4">My Applications</h2>

      <div className="space-y-4">
        {applications.length === 0 ? (
          <p className="text-slate-500 font-mono">No applications sent yet.</p>
        ) : (
          applications.filter(app => app.post !== null).map((app) => (
            <div key={app._id} className="p-5 bg-[#0b0f19] border border-slate-700 rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-bold text-white text-lg uppercase tracking-wide">{app.post?.team?.name || 'Deleted Post'}</h3>
                <p className="text-sm text-slate-400 mt-1">Applied for: <span className="text-yellow-400 font-bold uppercase">{app.post?.requiredRole}</span></p>
                <p className="text-sm text-slate-500 italic mt-2">"{app.message}"</p>
              </div>

              <div className="text-right">
                {app.status === 'pending' && <span className="text-slate-400 uppercase font-bold tracking-widest text-sm">Pending Review</span>}
                {app.status === 'accepted' && <span className="text-green-500 uppercase font-bold tracking-widest text-sm">Selected</span>}
                {app.status === 'rejected' && <span className="text-red-500 uppercase font-bold tracking-widest text-sm">Rejected</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}