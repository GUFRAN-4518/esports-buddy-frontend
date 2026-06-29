import freefireLogo from '../assets/free_fire.svg';
import codm from '../assets/codm.png';
import bgmi from '../assets/bgmi.jpg'; 
import valorant from '../assets/Valorant.svg';

const GAME_LOGOS = {
  'Free Fire': freefireLogo,
  'BGMI': bgmi,
  'CODM': codm,
  'VALORANT': valorant
};

export default function GameBadge({ game, onClick, isActive }) {
  const logo = GAME_LOGOS[game];

  const baseStyles = "group bg-[#0b0f19] border-2 px-2 py-1 rounded flex items-center gap-2 shadow-sm transition-all duration-300";
  const cursorStyle = onClick ? "cursor-pointer" : "cursor-default";
  
  const borderStyles = isActive 
    ? "border-sky-500 shadow-[0_0_15px_rgba(56,189,248,0.5)] scale-105" 
    : "border-slate-700 hover:border-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.4)]";

  return (
    <div 
      onClick={onClick} 
      className={`${baseStyles} ${cursorStyle} ${borderStyles}`}
    >
      {logo ? (
        <img 
          src={logo} 
          alt={game} 
          className="h-8 w-10 md:h-8 md:w-12 object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all duration-300" 
        />
      ) : (
        <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 ${isActive ? 'text-sky-400' : 'text-slate-400 group-hover:text-sky-400'}`}>
          {game}
        </span>
      )}
    </div>
  );
}