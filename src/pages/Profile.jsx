import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { GAME_CONFIG } from '../config/gameConfig';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, login, logout, updateUserState } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState('');
  const [userProfile, setUserProfile] = useState({ game: '', inGameUid: '', primaryRole: '' });
  const [message, setMessage] = useState('');

  const [confirmModal, setConfirmModal] = useState({ 
    isOpen: false, 
    title: '', 
    message: '', 
    onConfirm: null 
  });

  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setUserProfile(user.profiles?.[0] || { game: 'Unknown', inGameUid: '', primaryRole: '' });
    }
  }, [user]);

  const handleProfileChange = (field, value) => {
    setUserProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/users/profile', { username, profiles: [userProfile] });      
      updateUserState(data);
      setMessage('Profile updated successfully!');
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const executeDeleteAccount = async () => {
    try {
      await api.delete('/users/profile');
      if (logout) await logout(); 
      toast.success('Account Deleted Successfully');
      navigate('/register'); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete account');
    }
  };

  const handleDeleteAccount = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Account?',
      message: 'CRITICAL WARNING: Are you sure you want to permanently delete your operative account? This action cannot be undone and all data will be purged.',
      onConfirm: executeDeleteAccount
    });
  };

  if (!user) return null;

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-2xl">
      <div className="flex justify-between items-center mb-8 border-l-4 border-sky-400 pl-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-widest">
          MY <span className="text-slate-500">PROFILE</span>
        </h1>
        
        {!isEditing && (
          <div className="flex gap-3">
            <button onClick={() => setIsEditing(true)} className="text-sky-400 border border-sky-400/30 bg-sky-400/10 hover:bg-sky-400 hover:text-white px-4 md:px-6 py-2 rounded uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all">
              Edit
            </button>
            <button onClick={handleDeleteAccount} className="text-red-500 border border-red-500/30 bg-red-500/10 hover:bg-red-500 hover:text-white px-4 md:px-6 py-2 rounded uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]">
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="bg-[#151a28]/80 backdrop-blur-md p-6 md:p-8 rounded-xl border border-slate-700/50 shadow-2xl">
        <div className="mb-6 pb-6 border-b border-slate-700/50 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">USERNAME</label>
            {isEditing ? (
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white outline-none focus:border-sky-400 font-bold tracking-wider" />
            ) : (
              <p className="w-full p-3 bg-[#0b0f19]/50 border border-slate-800 rounded text-slate-400 font-bold tracking-wide">{user.username}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Registered Email</label>
            <p className="w-full p-3 bg-[#0b0f19]/80 border border-slate-800/50 rounded text-slate-400 font-mono tracking-wide cursor-not-allowed opacity-70">
              {user.email}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Game</label>
            <p className="w-full p-3 bg-[#0b0f19]/80 border border-slate-800/50 rounded text-slate-400 font-mono tracking-wide cursor-not-allowed opacity-70">
              {userProfile.game}
            </p>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Role</label>
            {isEditing ? (
              <select value={userProfile.primaryRole} onChange={(e) => handleProfileChange('primaryRole', e.target.value)} className="w-full p-3 bg-[#151a28] border border-slate-700 rounded text-white outline-none focus:border-sky-400 uppercase font-bold text-xs md:text-sm tracking-wider">
                {GAME_CONFIG[userProfile.game]?.roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            ) : (
              <p className="w-full p-3 bg-[#0b0f19]/80 border border-slate-800/50 rounded text-slate-400 font-mono tracking-wide">{userProfile.primaryRole || 'N/A'}</p>
            )}
          </div>

          <div>
            <label className="block mt-3 text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">In-Game UID</label>
            {isEditing ? (
              <input type="text" value={userProfile.inGameUid} onChange={(e) => handleProfileChange('inGameUid', e.target.value)} placeholder="ENTER UID" className="w-full p-3 bg-[#151a28] border border-slate-700 rounded text-white outline-none focus:border-sky-400 font-mono text-xs md:text-sm tracking-widest placeholder:text-slate-600" />
            ) : (
              <p className="w-full p-3 bg-[#0b0f19]/80 border border-slate-800/50 rounded text-slate-400 font-mono tracking-wide">{userProfile.inGameUid || 'N/A'}</p>
            )}
          </div>
        </div>


        {isEditing && (
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-700/50">
            <button onClick={handleUpdate} type="button" className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold tracking-widest uppercase py-3 rounded hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all text-xs md:text-sm">
              Save Changes
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="flex-1 bg-slate-800/80 border border-slate-700 text-white font-bold tracking-widest uppercase py-3 rounded hover:bg-slate-700 transition-all text-xs md:text-sm">
              Cancel
            </button>
          </div>
        )}
        
        {message && <p className="text-green-400 text-center text-xs md:text-sm uppercase tracking-widest font-bold mt-6 animate-pulse">{message}</p>}
      </div>

      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#151a28] border border-red-500/50 rounded-xl p-6 md:p-8 w-full max-w-md shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-in fade-in zoom-in-95 duration-200">
            
            <div className="text-center items-center gap-3 mb-4">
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