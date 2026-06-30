import { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Logged in')
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#0b0f19] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <form onSubmit={handleSubmit} className="relative z-10 bg-[#151a28]/80 backdrop-blur-xl border border-white/10 p-10 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] w-full max-w-md">
        <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600 text-center uppercase tracking-widest drop-shadow-[0_0_10px_rgba(56,189,248,0.3)]">Login</h2>

        <input
          type="email" placeholder="EMAIL" required
          className="w-full mb-5 p-3 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all"
          value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password" placeholder="PASSWORD" required
          className="w-full mb-8 p-3 bg-[#0b0f19] border border-slate-700 rounded text-white tracking-wider outline-none focus:border-sky-400 focus:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all"
          value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold tracking-widest text-lg uppercase py-3 rounded hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:scale-[1.02] transition-all duration-300">
          LOGIN
        </button>
        <div className='mt-6 flex justify-between'>
          {/* <div className="mx-1">
            <Link to="/forgot-password" className="text-xs text-white hover:text-sky-400 uppercase tracking-widest transition-colors">Forgot Password?</Link>
          </div> */}
          <div className="mx-1 mt-1 text-xs text-white">
            NO ACCOUNT? <Link to="/register" className="text-xs text-sky-400 hover:text-sky-300 hover:drop-shadow-[0_0_5px_rgba(56,189,248,0.8)] transition-all">REGISTER</Link>
          </div>
        </div>
      </form>
    </div>
  );
}