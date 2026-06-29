import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); 
  const [email, setEmail] = useState('');
  const [inGameUid, setInGameUid] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/forgot-password', { email, inGameUid });
      toast.success(data.message); 
      setStep(2); 
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request OTP');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/reset-password', { email, otp, newPassword });
      toast.success(data.message);
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password reset failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-[#151a28]/80 backdrop-blur-md p-8 rounded-xl border border-slate-700/50 shadow-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest border-l-4 border-sky-400 pl-4">
          {step === 1 ? 'Reset Your Password' : 'Verify Identity'}
        </h2>
        
        {step === 1 ? (
          <form onSubmit={handleRequestOtp} className="space-y-4">
            <p className="text-xs text-slate-400 mb-6 uppercase tracking-wider">Enter your registered email and in-game UID. We'll send you a verification code to reset your password.</p>
            <input type="email" placeholder="REGISTERED EMAIL" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white outline-none focus:border-sky-400" />
            <input type="text" placeholder="IN-GAME UID" value={inGameUid} onChange={(e) => setInGameUid(e.target.value)} required className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white outline-none focus:border-sky-400" />
            
            <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold tracking-widest uppercase py-3 rounded hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all">
              Send Verification Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <p className="text-xs text-sky-400 mb-6 uppercase tracking-wider">Verification code sent to {email}. If it's not in your inbox, please check your Spam or Junk folder.</p>
            <input type="text" placeholder="Verification Code" value={otp} onChange={(e) => setOtp(e.target.value)} required maxLength="6" className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white outline-none focus:border-sky-400 text-center tracking-[0.5em] font-mono text-xl" />
            <input type="password" placeholder="NEW PASSWORD" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength="6" className="w-full p-3 bg-[#0b0f19] border border-slate-700 rounded text-white outline-none focus:border-sky-400" />
            
            <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold tracking-widest uppercase py-3 rounded hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all">
              Reset Password
            </button>
          </form>
        )}

        <div className="mt-6 text-center border-t border-slate-700/50 pt-4">
          <Link to="/login" className="text-slate-500 hover:text-sky-400 text-sm uppercase tracking-widest transition-colors">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}