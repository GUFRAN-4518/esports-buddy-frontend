import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import RoleBadge from './RoleBadge';
import { AuthContext } from '../contexts/AuthContext';
import { GAME_CONFIG } from '../config/gameConfig';
import toast from 'react-hot-toast';

export default function CaptainControls({ team }) {
  const { user } = useContext(AuthContext);
  const activeDashboardGame = user?.profiles?.find(p => p.inGameUid && p.inGameUid.trim() !== '')?.game || 'Free Fire';
  const availableRoles = GAME_CONFIG[activeDashboardGame]?.roles || [];
  const [role, setRole] = useState(availableRoles[0] || '');
  const [description, setDescription] = useState('');
  const [applications, setApplications] = useState([]);
  const [activePosts, setActivePosts] = useState([]);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null
  });

  const fetchData = async () => {
    try {
      const postsRes = await api.get('/posts');
      const teamPosts = postsRes.data.posts.filter(p => p.team._id === team._id);
      setActivePosts(teamPosts);

      if (teamPosts.length > 0) {
        const appsPromises = teamPosts.map(post => api.get(`/applications/post/${post._id}`));
        const appsResponses = await Promise.all(appsPromises);

        const combinedApps = appsResponses.flatMap((res, index) =>
          res.data.map(app => ({ ...app, appliedForRole: teamPosts[index].requiredRole }))
        );

        setApplications(combinedApps);
      }
      else {
        setApplications([]);
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };
  useEffect(() => {
    fetchData();
  }, [team._id]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await api.post('/posts', {
        teamId: team._id,
        game: activeDashboardGame,
        requiredRole: role,
        description
      });
      toast.success('Post created successfully');
      fetchData();
      setDescription('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
    }
  };

  const executeDeletePost = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      toast.success('Post deleted successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete post');
    }
  };

  const handleDeletePost = (postId) => {
    setConfirmModal({
      isOpen: true,
      title: 'REMOVE POST',
      message: 'Are you sure you want to remove this recruitment post?',
      onConfirm: () => executeDeletePost(postId)
    });
  };

  const handleStatus = async (appId, status) => {
    try {
      await api.put(`/applications/${appId}/status`, { status });
      toast.success('Status updated successfully')
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };


  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-widest border-l-4 border-yellow-500 pl-4">Captain Controls</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-6">
          <form onSubmit={handleCreatePost} className="bg-[#0b0f19]/80 p-6 rounded-lg border border-slate-700/50 hover:border-yellow-500/50 transition-colors">
            <h4 className="font-bold text-yellow-500 mb-6 uppercase tracking-widest text-lg">CREATE RECRUITMENT POST</h4>
            <select
              className="w-full mb-4 p-3 bg-[#151a28] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-yellow-500 uppercase"
              value={role} onChange={(e) => setRole(e.target.value)}
            >
              {availableRoles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <textarea
              placeholder="REQUIREMENTS (e.g., K/D > 3.0, ACTIVE DAILY)" required
              className="w-full mb-6 p-3 bg-[#151a28] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-yellow-500 h-28 resize-none"
              value={description} onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit" className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-[#0b0f19] font-bold tracking-widest text-lg uppercase py-3 rounded hover:shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:scale-[1.02] transition-all duration-300">
              Post Recruitment
            </button>
          </form>

          {activePosts.length > 0 && (
            <div className="bg-[#0b0f19]/80 p-6 rounded-lg border border-slate-700/50">
              <h4 className="font-bold text-sky-400 mb-4 uppercase tracking-widest text-lg">Your Recruitment Posts</h4>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {activePosts.map(post => (
                  <div key={post._id} className="p-4 bg-[#151a28] border border-slate-700 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <RoleBadge role={post.requiredRole} />
                      <button
                        onClick={() => handleDeletePost(post._id)}
                        className="text-red-500 text-sm font-bold uppercase tracking-widest hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-sm text-slate-300 italic h-12 overflow-y-auto custom-scrollbar">"{post.description}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#0b0f19]/80 p-6 rounded-lg border border-slate-700/50">
          <h4 className="font-bold text-sky-400 mb-6 uppercase tracking-widest text-lg">Pending Applications</h4>
          {applications.length === 0 ? (
            <div className="flex items-center justify-center h-40 border border-dashed border-slate-700 rounded">
              <p className="text-slate-500 font-mono tracking-widest uppercase">No incoming transmissions.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {applications.filter(app => app.status === 'pending').map((app) => {
                const applicantProfile = app.applicant?.profiles?.[0];

                return (
                  <div key={app._id} className="p-4 bg-[#151a28] border border-slate-700 rounded-lg flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-white text-lg tracking-wide">{app.applicant?.username}</span>
                        <div className="text-xs font-bold uppercase tracking-widest mt-1 text-slate-400">
                          Applied For: <span className="text-yellow-400">{app.appliedForRole}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Player Role</span>
                        <RoleBadge role={applicantProfile?.primaryRole} />
                      </div>
                    </div>

                    <div className="mt-2 mb-2 p-3 bg-[#0b0f19] border border-slate-700/50 rounded-md space-y-1">
                      <p className="text-sm font-mono text-sky-400 flex items-center gap-2">
                        <span className="text-slate-500 text-xs tracking-widest uppercase">IN-GAME UID:</span>
                        {applicantProfile?.inGameUid || 'CLASSIFIED'}
                      </p>
                      <p className="text-sm text-slate-300 flex items-center gap-2">
                        <span className="text-slate-400 text-xs tracking-widest uppercase">CONTACT:</span>
                        {app.applicant?.email || 'HIDDEN'}
                      </p>
                    </div>

                    <div className="mt-3 space-y-3">
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">About the Player</p>
                        <p className="text-sm text-slate-300 bg-[#0b0f19] p-3 rounded border border-slate-700/50 italic whitespace-pre-wrap">
                          "{app.message}"
                        </p>
                      </div>

                      {app.videoUrl && (
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 border-t border-slate-700/50 pt-3">Gameplay Footage</p>
                          <a
                            href={app.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sky-400 bg-sky-500/10 border border-sky-500/30 px-4 py-2 mt-2 ml-1 rounded text-xm font-bold uppercase tracking-widest hover:bg-sky-500 hover:text-white transition-all duration-300"
                          >
                            ▶ Watch Gameplay
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3 mt-4 pt-4 border-t border-slate-700/50">
                      <button onClick={() => handleStatus(app._id, 'accepted')} className="flex-1 bg-green-500/10 text-green-400 border border-green-500/50 py-2 rounded uppercase tracking-widest font-bold hover:bg-green-500 hover:text-white hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all">Accept</button>
                      <button onClick={() => handleStatus(app._id, 'rejected')} className="flex-1 bg-red-500/10 text-red-400 border border-red-500/50 py-2 rounded uppercase tracking-widest font-bold hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all">Reject</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-9999 min-h-dvh flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#151a28] border border-red-500/50 rounded-xl p-6 md:p-8 w-full max-w-md shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-in fade-in zoom-in-95 duration-200 items-center mt-96 md:mt-0">

            <div className="items-center gap-3 mb-4 text-center">
              <h2 className="text-xl md:text-2xl font-bold text-red-500 uppercase tracking-widest">
                {confirmModal.title}
              </h2>
            </div>

            <p className="text-slate-300 text-sm font-medium tracking-wide mb-8 leading-relaxed">
              {confirmModal.message}
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  confirmModal.onConfirm();
                  setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null });
                }}
                className="flex-1 bg-red-500/10 text-red-400 border border-red-500/50 font-bold tracking-widest text-xs md:text-sm uppercase py-3 rounded hover:bg-red-500 hover:text-white transition-all shadow-[0_0_15px_rgba(239,68,68,0.2)]"
              >
                CONFIRM
              </button>
              <button
                onClick={() => setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null })}
                className="flex-1 bg-slate-800 border border-slate-700 text-white font-bold tracking-widest text-xs md:text-sm uppercase py-3 rounded hover:bg-slate-700 transition-all"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}