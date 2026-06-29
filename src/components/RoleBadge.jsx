export default function RoleBadge({ role }) {
  const colors = {
    Rusher: 'bg-red-500/10 text-red-400 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]',
    Sniper: 'bg-blue-500/10 text-blue-400 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]',
    IGL: 'bg-yellow-500/10 text-yellow-400 border-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]',
    Bomber: 'bg-orange-500/10 text-orange-400 border-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.3)]',
    Support: 'bg-green-500/10 text-green-400 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]',
  };

  const style = colors[role] || 'bg-gray-500/10 text-gray-400 border-gray-500 shadow-[0_0_10px_rgba(107,114,128,0.3)]';

  return (
    <span className={`px-3 py-1 flex justify-center items-center rounded text-sm font-bold uppercase tracking-wider border ${style}`}>
      {role}
    </span>
  );
}