import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import RoleBadge from '../components/RoleBadge';
import CaptainControls from '../components/CaptainControls';
import GameBadge from '../components/GameBadge';
import { GAME_CONFIG } from '../config/gameConfig';
import toast from 'react-hot-toast';

export default function Dashboard() {
    const { user, login } = useContext(AuthContext);
    const [team, setTeam] = useState(null);
    const [teamName, setTeamName] = useState('');
    const [loading, setLoading] = useState(true);
    const [showKick, setShowKick] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editTeamName, setEditTeamName] = useState('');
    const activeDashboardGame = user?.profiles?.find(p => p.inGameUid && p.inGameUid.trim() !== '')?.game || 'Free Fire';
    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: null
    });

    const fetchTeam = async () => {
        if (!user?.team) {
            setLoading(false);
            return;
        }
        try {
            const { data } = await api.get(`/teams/${user.team}`);
            setTeam(data);
            setEditTeamName(data.name);
        } catch (error) {
            console.error('Failed to fetch team', error);
            toast.error('Failed to sync team data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeam();
    }, [user]);

    const handleCreateTeam = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/teams', { name: teamName });

            const updatedUser = { ...user, team: data._id };
            localStorage.setItem('user', JSON.stringify(updatedUser));

            if (login) login(updatedUser); 

            setTeam(data);
            toast.success('Squad created successfully!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create team');
        }
    };

    const handleUpdateTeam = async () => {
        if (!editTeamName.trim()) {
            return toast.error('Team name cannot be empty'); 
        }
        try {
            const { data } = await api.put(`/teams/${team._id}`, { name: editTeamName });
            setTeam({ ...team, name: data.name });
            setIsEditing(false);
            toast.success('Squad renamed successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to rename team');
        }
    };

    const executeKick = async (memberId, memberName) => {
        try {
            await api.put(`/teams/${team._id}/remove/${memberId}`);
            toast.success(`${memberName} was removed from the roster`);
            fetchTeam();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to kick player');
        }
    };

    const handleKick = (memberId, memberName) => {
        setConfirmModal({
            isOpen: true,
            title: 'KICK TEAMMATE',
            message: `Are you sure you want to remove ${memberName} from the squad? They will need to re-apply to join again.`,
            onConfirm: () => executeKick(memberId, memberName)
        });
    };

    const executeDeleteTeam = async () => {
        try {
            await api.delete(`/teams/${team._id}`);
            const updatedUser = { ...user, team: null };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            if (login) login(updatedUser);
            setTeam(null);
            toast.success('Squad disbanded permanently');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to disband team');
        }
    };

    const handleDeleteTeam = () => {
        setConfirmModal({
            isOpen: true,
            title: 'DISBAND SQUAD',
            message: 'CRITICAL WARNING: Are you sure you want to DISBAND this squad? This action is permanent and clears all roster data',
            onConfirm: executeDeleteTeam
        });
    };

    if (loading) return <div className="text-center mt-32 text-xl md:text-2xl font-bold tracking-widest text-sky-400 animate-pulse uppercase">Syncing Command Center...</div>;

    const teamCaptainId = team?.captain?._id || team?.captain;

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className='flex justify-between items-center text-center mb-8 md:mb-10 '>
                <span className="text-xl md:text-4xl font-bold text-white uppercase tracking-widest">
                    Command <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]">Center</span>
                </span>
                <GameBadge game={activeDashboardGame} />
            </div>

            {!team ? (
                <div className="bg-[#151a28]/80 backdrop-blur-md p-6 md:p-8 rounded-xl border border-sky-500/30 max-w-md shadow-[0_0_30px_rgba(56,189,248,0.1)] mx-auto md:mx-0">
                    <h2 className="text-xl md:text-2xl font-bold mb-6 text-white uppercase tracking-wider">Register Squad</h2>
                    <form onSubmit={handleCreateTeam}>
                        <input
                            type="text" placeholder="TEAM NAME" required
                            className="w-full mb-6 p-3 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all text-sm md:text-base"
                            value={teamName} onChange={(e) => setTeamName(e.target.value)}
                        />
                        <button type="submit" className="w-full bg-linear-to-r from-sky-500 to-blue-600 text-white font-bold tracking-widest text-base md:text-lg uppercase py-3 rounded hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all duration-300">
                            Deploy Team
                        </button>
                    </form>
                </div>
            ) : (
                <div className="bg-[#151a28]/60 backdrop-blur-md p-4 md:p-8 rounded-xl border border-white/5 shadow-2xl">

                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-l-4 border-sky-400 pl-4 gap-4">
                        {isEditing ? (
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-md">
                                <input
                                    type="text"
                                    value={editTeamName}
                                    onChange={(e) => setEditTeamName(e.target.value)}
                                    className="flex-1 p-2 bg-[#0b0f19] border border-sky-500/50 rounded text-white tracking-wider outline-none focus:border-sky-400 uppercase font-bold text-lg md:text-xl"
                                />
                                <div className="flex gap-2">
                                    <button onClick={handleUpdateTeam} className="flex-1 sm:flex-none bg-green-500/20 text-green-400 border border-green-500/50 px-4 py-2 rounded uppercase font-bold hover:bg-green-500 hover:text-white transition-all tracking-widest text-[10px] md:text-xs">Save</button>
                                    <button onClick={() => setIsEditing(false)} className="flex-1 sm:flex-none text-slate-400 hover:text-white border border-slate-600 px-4 py-2 rounded uppercase font-bold tracking-widest text-[10px] md:text-xs">Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-4">
                                <h2 className="flex flex-col text-xl md:text-3xl font-bold text-white uppercase tracking-widest leading-snug">
                                    {team.name}
                                    <br className="md:hidden" />
                                    <span className="text-slate-500">ROSTER</span>
                                </h2>

                                {teamCaptainId === user._id && (
                                    <div className="flex flex-wrap gap-2 md:gap-3">
                                        <button onClick={() => setIsEditing(true)} className="text-sky-400 border border-sky-400/30 bg-sky-400/10 hover:bg-sky-400 hover:text-white px-3 py-1.5 md:px-4 md:py-2 rounded uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all">
                                            Rename
                                        </button>
                                        <button onClick={() => setShowKick(!showKick)} className="text-red-500 border border-red-500/30 bg-red-500/10 hover:bg-red-500 hover:text-white px-3 py-1.5 md:px-4 md:py-2 rounded uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all hover:shadow-[0_0_10px_rgba(239,68,68,0.4)]">
                                            Kick Teammate
                                        </button>
                                        <button onClick={handleDeleteTeam} className="text-red-500 border border-red-500/30 bg-red-500/10 hover:bg-red-500 hover:text-white px-3 py-1.5 md:px-4 md:py-2 rounded uppercase tracking-widest text-[10px] md:text-xs font-bold transition-all hover:shadow-[0_0_10px_rgba(239,68,68,0.4)]">
                                            Delete Squad
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {team.roster?.map((player) => {
                            const amICaptain = user?._id === teamCaptainId;
                            const isThisMe = player._id === user?._id;

                            const playerProfile = player.profiles?.find(p => p.inGameUid && p.inGameUid.trim() !== '') || player.profiles?.[0];

                            const displayUid = playerProfile?.inGameUid || player.inGameUid || 'MISSING CREDENTIALS';
                            const displayRole = playerProfile?.primaryRole || player.primaryRole;

                            return (
                                <div key={player._id} className="p-4 md:p-5 bg-gradient-to-br from-[#1a2235] to-[#0b0f19] border border-slate-700/50 rounded-lg flex justify-between items-start hover:border-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:-translate-y-1 transition-all duration-300 group">
                                    <div>
                                        <p className="font-bold text-white text-lg md:text-xl tracking-wide group-hover:text-sky-300 transition-colors flex items-center gap-2">
                                            {player.username}
                                            {player._id === teamCaptainId && <span title="Team Captain" className='text-yellow-400 font-san items-center justify-center'>(LEADER)</span>}
                                        </p>
                                        <p className="text-xs md:text-sm text-sky-500 font-mono tracking-widest mt-1">
                                            UID: {displayUid}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end gap-2 md:gap-3">
                                        {displayRole ? (
                                            <RoleBadge role={displayRole} />
                                        ) : (
                                            <span className="text-[10px] text-red-400 border border-red-500/50 px-2 py-1 rounded">UNASSIGNED</span>
                                        )}

                                        {amICaptain && !isThisMe && showKick && (
                                            <button
                                                onClick={() => handleKick(player._id, player.username)}
                                                className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-red-500 border border-red-500/50 hover:bg-red-500 hover:text-white px-2 py-1 md:px-3 md:py-1 rounded transition-all duration-200 mt-1"
                                            >
                                                Kick
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {teamCaptainId === user._id && (
                        <div className="mt-8 md:mt-12 border-t border-white/10 pt-6 md:pt-8">
                            <CaptainControls team={team} />
                        </div>
                    )}
                </div>
            )}
            {confirmModal.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-[#151a28] border border-red-500/50 rounded-xl p-6 md:p-8 w-full max-w-md shadow-[0_0_30px_rgba(239,68,68,0.2)] animate-in fade-in zoom-in-95 duration-200">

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