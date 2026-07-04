import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { GAME_CONFIG } from '../config/gameConfig';

export default function Register() {
  const [selectedGame, setSelectedGame] = useState('');

  const { register, verify } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); 
  
  const [formData, setFormData] = useState({
    username: '', email: '', password: '', inGameUid: '', primaryRole: ''
  });
  
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...formData, game: selectedGame });
      toast.success('Credentials Accepted. Awaiting Verification.');
      setStep(2); 
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verify(formData.email, otp);
      toast.success('Verification successful!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#0b0f19] relative overflow-hidden py-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 bg-[#151a28]/80 backdrop-blur-xl border border-white/10 p-10 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] w-full max-w-md">
        
        {step === 1 ? (
          <form onSubmit={handleRegisterSubmit}>
            <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 text-center uppercase tracking-widest drop-shadow-[0_0_10px_rgba(56,189,248,0.3)]">Register</h2>
            
            {['username', 'email', 'password', 'inGameUid'].map((field) => (
              <input
                key={field}
                type={field === 'password' || field === 'email' ? field : 'text'}
                placeholder={field === 'inGameUid' ? 'IN-GAME UID' : field.toUpperCase()}
                required
                className="w-full mb-4 p-3 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all"
                value={formData[field]}
                onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              />
            ))}

            <select 
              className='w-full mb-4 p-3 bg-[#0b0f19] border border-slate-700 rounded text-slate-300 tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all uppercase' 
              value={selectedGame} 
              onChange={(e) => {
                const newGame = e.target.value;
                setSelectedGame(newGame);
                setFormData({ ...formData, primaryRole: '' });
              }}
            >
              <option value="" disabled hidden>Game</option>
              {Object.keys(GAME_CONFIG).map(game => (
                <option key={game} value={game}>{game}</option>
              ))}
            </select>

            <select
              className="w-full mb-8 p-3 bg-[#0b0f19] border border-slate-700 rounded text-slate-300 tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all uppercase"
              value={formData.primaryRole}
              onChange={(e) => setFormData({ ...formData, primaryRole: e.target.value })}
            >
              <option value="" disabled hidden>ROLE</option>
              {selectedGame && GAME_CONFIG[selectedGame]?.roles.map(role => (
                <option key={role} value={role}>{role.toUpperCase()}</option>
              ))}
            </select>

            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold tracking-widest text-lg uppercase py-3 rounded hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50">
              {loading ? 'Processing...' : 'Create Profile'}
            </button>
            <p className="mt-6 text-sm text-center text-slate-400 font-medium tracking-wide">
              HAVE AN ACCOUNT? <Link to="/login" className="text-sky-400 hover:text-sky-300 hover:drop-shadow-[0_0_5px_rgba(56,189,248,0.8)] transition-all">LOGIN</Link>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerifySubmit}>
            <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-center uppercase tracking-widest drop-shadow-[0_0_10px_rgba(234,179,8,0.3)]">Verify Identity</h2>
            <p className="text-center text-slate-400 mb-8 tracking-wide text-sm"> A verification code has been sent to <br/><span className="text-sky-400 font-bold">{formData.email}</span> If it's not in your inbox, please check your Spam or Junk folder.</p>

            <input
              type="text" placeholder="ENTER 6-DIGIT CODE" required maxLength="6"
              className="w-full mb-8 p-4 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-[0.5em] text-center text-2xl font-mono outline-none focus:border-yellow-400 focus:shadow-[0_0_15px_rgba(234,179,8,0.2)] transition-all"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />

            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-[#0b0f19] font-bold tracking-widest text-lg uppercase py-3 rounded hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50">
              {loading ? 'Verifying...' : 'SUBMIT'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}