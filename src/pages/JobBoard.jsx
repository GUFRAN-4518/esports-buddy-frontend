import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import RoleBadge from '../components/RoleBadge';
import GameBadge from '../components/GameBadge';
import { AuthContext } from '../contexts/AuthContext';
import { GAME_CONFIG } from '../config/gameConfig';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function JobBoard() {
  const [posts, setPosts] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState('All');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [applyModal, setApplyModal] = useState({ isOpen: false, post: null });
  const [appForm, setAppForm] = useState({ message: '', videoFile: null });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const queryParam = selectedGame !== 'All' ? `?game=${selectedGame}` : '';
      if (user) {
        const [postsRes, appsRes] = await Promise.all([
          api.get(`/posts${queryParam}`),
          api.get('/applications/my-applications')
        ]);
        setPosts(postsRes.data.posts);
        setMyApplications(appsRes.data);
      } else {
        const { data } = await api.get(`/posts${queryParam}`);
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [user, selectedGame]);

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    let uploadedVideoUrl = '';

    try {
      if (appForm.videoFile) {
        const formData = new FormData();
        formData.append('file', appForm.videoFile);
        formData.append('upload_preset', 'operative_vods');
        formData.append('resource_type', 'video');

        const cloudinaryRes = await fetch('https://api.cloudinary.com/v1_1/dd7foexd3/video/upload', {
          method: 'POST',
          body: formData
        });
        const cloudData = await cloudinaryRes.json();
        uploadedVideoUrl = cloudData.secure_url;
      }

      await api.post(`/applications/${applyModal.post._id}`, {
        message: appForm.message,
        videoUrl: uploadedVideoUrl
      });

      setApplyModal({ isOpen: false, post: null });
      setAppForm({ message: '', videoFile: null });
      await fetchData();
      toast.success('Application sent')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getButtonConfig = (post) => {
    if (!user) return { text: 'APPLY', style: 'hover:bg-slate-700 cursor-pointer text-white', disabled: false, requiresLogin: true };
    if (user.team) return { text: 'ALREADY DEPLOYED', style: 'opacity-40 cursor-not-allowed', disabled: true };

    const userGameProfile = user.profiles?.find(p => p.game === post.game);
    if (!userGameProfile) return { text: `MISSING ${post.game} PROFILE`, style: 'opacity-40 cursor-not-allowed', disabled: true };
    if (userGameProfile.primaryRole !== post.requiredRole) return { text: `REQUIRES ${post.requiredRole}`, style: 'opacity-40 cursor-not-allowed', disabled: true };

    const app = myApplications.find(a => (a.post?._id || a.post) === post._id);
    if (app) {
      if (app.status === 'accepted') return { text: 'YOU ARE SELECTED', style: 'bg-green-500/10 text-green-400 border-green-500/50 cursor-not-allowed', disabled: true };
      if (app.status === 'rejected') return { text: 'NOT SELECTED', style: 'bg-red-500/10 text-red-400 border-red-500/50 cursor-not-allowed', disabled: true };
      return { text: 'APPLICATION SENT', style: 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed', disabled: true };
    }

    return { text: 'APPLY NOW', style: 'hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600 hover:border-transparent text-white hover:shadow-[0_0_15px_rgba(56,189,248,0.4)]', disabled: false };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'UNKNOWN DATE';
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  };

  return (
    <div className="container mx-auto p-4 md:p-8 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 relative z-10 gap-4">
        <h1 className="text-2xl md:text-4xl font-bold text-white uppercase tracking-widest">
          Active <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">Recruitments</span>
        </h1>
      </div>

      <div className="flex overflow-x-auto items-center gap-3 pb-4 mb-6 custom-scrollbar relative z-10 w-full">

        <button
          onClick={() => setSelectedGame('All')}
          className={`whitespace-nowrap px-4 py-2 h-11 rounded font-bold uppercase tracking-widest transition-all text-[10px] ${selectedGame === 'All'
            ? 'bg-sky-500 text-white shadow-[0_0_15px_rgba(56,189,248,0.5)]'
            : 'bg-[#151a28] text-slate-400 border border-slate-700 hover:text-sky-400 hover:border-sky-500/50'
            }`}
        >
          All Games
        </button>

        {Object.keys(GAME_CONFIG).map(game => (
          <GameBadge
            key={game}
            game={game}
            onClick={() => setSelectedGame(game)}
            isActive={selectedGame === game}
          />
        ))}

      </div>

      {loading ? (
        <div className="text-center mt-20 text-xl md:text-2xl font-bold tracking-widest text-sky-400 animate-pulse uppercase">Scanning Job Board...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {posts?.map((post) => {
            const btn = getButtonConfig(post);
            return (
              <div key={post._id} className="bg-[#151a28]/80 backdrop-blur-sm p-5 md:p-6 rounded-xl border border-slate-700/50 hover:border-sky-500 shadow-lg hover:shadow-[0_0_25px_rgba(56,189,248,0.15)] transition-all duration-300 flex flex-col hover:-translate-y-2 group">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold tracking-wide text-white group-hover:text-sky-300 transition-colors">{post.team?.name || 'Unknown Team'}</h2>
                    <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Deployed: <span className="text-sky-500/80">{formatDate(post.createdAt)}</span></p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <GameBadge game={post.game} />
                    <RoleBadge role={post.requiredRole} />
                  </div>
                </div>

                <div className="flex-grow mt-2 text-sm text-slate-400">
                  <p className="text-slate-400 mb-6 font-medium tracking-wide h-16 md:h-20 overflow-y-auto custom-scrollbar">{post.description}</p>
                  <div className="mt-4 p-3 bg-[#0b0f19] border border-slate-700/50 rounded-md space-y-1">
                    <p className="text-[10px] md:text-xs tracking-wider text-slate-500 uppercase">Recruiter Info</p>
                    <p className="text-xs md:text-sm font-mono text-sky-400 flex items-center gap-2"><span className="text-slate-500">UID:</span> {post.createdBy?.profiles?.find(p => p.game === post.game)?.inGameUid || 'CLASSIFIED'}</p>
                    <p className="text-xs md:text-sm font-mono text-slate-300 flex items-center gap-2 mt-1"><span className="text-slate-500">EMAIL:</span> {post.createdBy?.email || 'CLASSIFIED'}</p>
                  </div>
                </div>

                <button
                  onClick={() => btn.requiresLogin ? navigate('/login') : setApplyModal({ isOpen: true, post })}
                  disabled={btn.disabled}
                  className={`w-full mt-6 bg-slate-800 border border-slate-600 font-bold uppercase tracking-widest py-3 rounded transition-all duration-300 text-xs md:text-sm ${btn.style}`}
                >
                  {btn.text}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {applyModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#151a28] border border-sky-500/50 rounded-xl p-6 md:p-8 w-full max-w-lg shadow-[0_0_30px_rgba(56,189,248,0.2)]">
            <h2 className="text-2xl font-bold text-white uppercase tracking-widest mb-2 text-center">Submit Application</h2>
            <p className="text-sky-400 text-sm font-bold uppercase tracking-widest mb-6 text-center">Target: {applyModal.post?.team?.name}</p>

            <form onSubmit={handleSubmitApplication} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Why should we pick you?</label>
                <textarea
                  required
                  placeholder="Tell us about yourself, your achievements, game rank, roles you play, tournament experience (if any), and why you'd be a good fit."
                  className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-sky-400 h-32 resize-none text-sm"
                  value={appForm.message}
                  onChange={(e) => setAppForm({ ...appForm, message: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Upload Gameplay (Optional)</label>
                <div className="p-4 border-2 border-dashed border-slate-700 rounded bg-[#0b0f19] text-center">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setAppForm({ ...appForm, videoFile: e.target.files[0] })}
                    className="text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-sky-500/20 file:text-sky-400 hover:file:bg-sky-500 hover:file:text-white transition-all cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6 pt-4 border-t border-slate-800">
                <button type="submit" disabled={isSubmitting} className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold tracking-widest text-sm uppercase py-3 rounded hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all disabled:opacity-50">
                  {isSubmitting ? 'UPLOADING...' : 'Submit'}
                </button>
                <button type="button" disabled={isSubmitting} onClick={() => setApplyModal({ isOpen: false, post: null })} className="flex-1 bg-slate-800 text-white font-bold tracking-widest text-sm uppercase py-3 rounded hover:bg-slate-700 transition-all disabled:opacity-50">
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}