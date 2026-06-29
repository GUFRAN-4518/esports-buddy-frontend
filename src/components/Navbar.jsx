import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { LogOut, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-[#0b0f19]/80 backdrop-blur-md border-b border-white/10 p-4 sticky top-0 z-50">
      <div className="container mx-auto">

        <div className="flex justify-between items-center">
          <Link to="/" onClick={closeMenu} className="text-2xl md:text-3xl font-bold text-white tracking-widest uppercase">
            <img
              src={logo}
              alt="Esports Buddy"
              className="h-14 object-contain hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all duration-300"
            />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                <Link to="/" onClick={closeMenu} className="text-lg mr-4 font-semibold tracking-wide hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all">FIND TEAMS</Link>
                <Link to="/dashboard" className="text-lg font-semibold tracking-wide hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all">MY SQUAD</Link>
                <span className="text-slate-600">|</span>
                <Link to="/my-applications" className="text-lg font-semibold tracking-wide hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all">MY APPLICATIONS</Link>
                <Link to="/profile" className="text-lg text-sky-400 hover:text-white font-bold tracking-widest uppercase transition-colors">
                  {user.username}
                </Link>
                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all">
                  <LogOut className="w-5.5 h-5.5" />
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-linear-to-r from-sky-500 to-blue-600 text-white px-6 py-2 rounded font-bold tracking-widest uppercase hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all hover:scale-105">
                Login
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-slate-300 hover:text-sky-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t pl-1 border-white/10 flex flex-col gap-10">
            {user ? (
              <>
                <Link to="/dashboard" onClick={closeMenu} className="block text-2xl font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                  MY SQUAD
                </Link>
                <Link to="/my-applications" onClick={closeMenu} className="block text-2xl font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                  MY APPLICATIONS
                </Link>
                <Link to="/profile" onClick={closeMenu} className="block text-2xl text-sky-400 hover:text-white font-bold tracking-widest uppercase transition-colors">
                  {user.username}
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-2 text-2xl font-bold tracking-widest text-red-500 hover:text-red-400 transition-colors text-left pt-2 border-t border-white/5">
                  <LogOut size={18} /> LOGOUT
                </button>
              </>
            ) : (
              <Link to="/login" onClick={closeMenu} className="text-center bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-3 rounded font-bold tracking-widest uppercase hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all">
                Login
              </Link>
            )}
          </div>
        )}

      </div>
    </nav>
  );
}