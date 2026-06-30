import { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { LogOut, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';
import findTeamsLogo from '../assets/find_teams.png';
import myApplicationsLogo from '../assets/my_applications.png';
import mySqaudLogo from '../assets/my_sqaud.png';
import profileLogo from '../assets/profile.png'

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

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
                <Link
                  to="/"
                  onClick={closeMenu}
                  className={`text-lg mr-4 font-semibold tracking-wide transition-all duration-300 ${location.pathname === '/' ? 'text-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,1)]' : 'text-slate-300 hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]'}`}
                >
                  FIND TEAMS
                </Link>

                <Link
                  to="/dashboard"
                  className={`text-lg font-semibold tracking-wide transition-all duration-300 ${location.pathname === '/dashboard' ? 'text-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,1)]' : 'text-slate-300 hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]'}`}
                >
                  MY SQUAD
                </Link>

                <span className="text-slate-600">|</span>

                <Link
                  to="/my-applications"
                  className={`text-lg font-semibold tracking-wide transition-all duration-300 ${location.pathname === '/my-applications' ? 'text-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,1)]' : 'text-slate-300 hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]'}`}
                >
                  MY APPLICATIONS
                </Link>

                <Link
                  to="/profile"
                  className={`text-lg font-semibold tracking-wide transition-all duration-300 ${location.pathname === '/profile' ? 'text-sky-400 drop-shadow-[0_0_15px_rgba(56,189,248,1)]' : 'text-slate-300 hover:text-sky-400 hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]'}`}
                >
                  {user.username}
                </Link>

                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all">
                  <LogOut className="w-5.5 h-5.5" />
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-2 rounded font-bold tracking-widest uppercase hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all hover:scale-105">
                Login
              </Link>
            )}
          </div>

          {user ? (
            <button
              className="md:hidden text-slate-300 hover:text-sky-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          ) : (
            <Link
              to="/login"
              className="md:hidden bg-gradient-to-r from-sky-500 to-blue-600 text-white px-5 py-2 text-sm rounded font-bold tracking-widest uppercase hover:shadow-[0_0_15px_rgba(56,189,248,0.5)] transition-all"
            >
              LOGIN
            </Link>
          )}
        </div>

        {isMobileMenuOpen && (
          <>
            {/* Background Overlay */}
            <div
              className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              onClick={closeMenu}
            />

            {/* Sliding Sidebar */}
            <div
              className={`md:hidden fixed top-0 right-0 h-screen w-[70%] max-w-sm bg-[#0b0f19] border-l border-white/10 p-6 flex flex-col z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
              <div className="flex justify-end mb-8">
                <button onClick={closeMenu} className="text-slate-300 hover:text-sky-400 transition-colors">
                  <X size={32} />
                </button>
              </div>

              {user && (
                <div className="flex flex-col gap-6 mt-4 h-full">
                  <Link to="/" onClick={closeMenu} className="items-center flex text-[16px] font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                    <img src={findTeamsLogo} className='w-7 h-7 invert' alt="" />
                    FIND TEAMS
                  </Link>

                  <Link to="/dashboard" onClick={closeMenu} className="items-center flex text-[16px] font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                    <img src={mySqaudLogo} className='w-7 h-7 invert mr-1' alt="" />
                    MY SQUAD
                  </Link>
                  <Link to="/my-applications" onClick={closeMenu} className="flex items-center mt-2 text-[16px] font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                    <img src={myApplicationsLogo} className='w-5 h-5 invert mr-2 ml-1' alt="" />
                    MY APPLICATIONS
                  </Link>
                  <Link to="/profile" onClick={closeMenu} className="flex items-center mt-1 text-[16px] font-bold tracking-widest text-slate-300 hover:text-sky-400 transition-colors">
                    <img src={profileLogo} className='w-7 h-7 invert mr-1' alt="" />
                    {user.username}
                  </Link>

                  <div className="mt-[50%] pt-6 border-t border-white/10">
                    <button onClick={handleLogout} className="flex items-center gap-3 ml-3 text-[16px] font-bold tracking-widest text-red-500 hover:text-red-400 transition-colors w-full text-left">
                      <LogOut size={20} /> LOGOUT
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </nav>
  );
}