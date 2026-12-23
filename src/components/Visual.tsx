import type { Art } from '../data/projects';

/* Abstract illustrations, not product screenshots. */
const G = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="art" aria-hidden="true">{children}</svg>
);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export default function Visual({ art }: { art: Art }) {
  switch (art) {
    case 'resq': return <G>
      <g stroke="#1c3a6e" fill="none">{range(9).map(i => <path key={i} d={`M-20 ${i*32} Q120 ${i*32-34} 220 ${i*32+8} T420 ${i*32-10}`} />)}{range(11).map(i => <path key={i} d={`M${i*40} 0 V240`} opacity=".35" />)}</g>
      <path className="dash" d="M52 190 L130 150 L170 96 L262 112 L330 56" stroke="#38e1ff" strokeWidth="2.5" fill="none" />
      {[[52,190],[130,150],[170,96],[262,112]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="6" fill="#05070a" stroke="#c9d2de" strokeWidth="2" />)}
      <circle cx="330" cy="56" r="7" fill="#ff4d5e" /><circle className="ping" cx="330" cy="56" r="9" fill="none" stroke="#ff4d5e" /></G>;
    case 'water': return <G>
      {range(4).map(i => <path key={i} className="wave" style={{ animationDelay: `${-i*1.7}s` }} d={`M-200 ${132+i*24} q50 -26 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V260 H-200Z`} fill="#38e1ff" opacity={0.09+i*0.06} />)}
      {['pH','TDS','Turbidity','Temp'].map((s,i) => <g key={s} transform={`translate(${56+i*96} 58)`}><circle r="30" fill="none" stroke="#1c3a6e" strokeWidth="4" /><path className="spin" d="M0 -30 A30 30 0 0 1 30 0" fill="none" stroke="#38e1ff" strokeWidth="4" /><text textAnchor="middle" y="4" fill="#c9d2de" fontSize="11">{s}</text></g>)}</G>;
    case 'circuit': return <G>
      <g fill="none" stroke="#1c3a6e" strokeWidth="2">{range(7).map(i => <path key={i} d={`M0 ${20+i*34} H${40+i*13} l18 18 H${200+i*9}`} />)}</g>
      <path d="M70 60 H330 V180 H70 Z" fill="none" stroke="#2f6bff" strokeWidth="3" /><path className="dash" d="M70 60 H330 V180 H70 Z" fill="none" stroke="#38e1ff" strokeWidth="3" />
      <g fill="#0e1218" stroke="#c9d2de" strokeWidth="2"><rect x="165" y="44" width="70" height="32" rx="4" /><circle cx="330" cy="120" r="22" /><rect x="170" y="166" width="60" height="28" rx="14" /><rect x="52" y="96" width="36" height="48" rx="4" /></g>
      <path d="M320 110l20 20M340 110l-20 20M178 180h44" stroke="#38e1ff" strokeWidth="2" /></G>;
    case 'atm': return <G>
      <defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8eef7" /><stop offset=".45" stopColor="#556276" /><stop offset="1" stopColor="#b8c3d3" /></linearGradient></defs>
      <rect x="66" y="44" width="220" height="138" rx="14" fill="url(#m)" transform="rotate(-8 176 113)" /><rect x="90" y="82" width="40" height="30" rx="5" fill="#0e1218" opacity=".7" transform="rotate(-8 176 113)" />
      {range(14).map(i => <rect key={i} x={208+i*12} y={200-((i*37)%90)} width="7" height={40+((i*37)%90)} fill="#2f6bff" opacity=".55" />)}</G>;
    case 'library': return <G>
      {range(7).map(i => <g key={i} className="bob" style={{ animationDelay: `${-i*0.8}s` }} transform={`translate(${44+i*48} ${70+(i%3)*26})`}><path d="M0 0 l30 -10 v100 l-30 10Z" fill={i%2?'#1d3f86':'#35465f'} /><path d="M30 -10 l10 8 v100 l-10 -8Z" fill="#c9d2de" opacity=".75" /><path d="M6 16l18 -6" stroke="#38e1ff" strokeWidth="2" /></g>)}</G>;
    case 'dice': return <G>
      {[[110,130,84,-14,5],[230,96,66,18,3],[318,158,46,-30,2]].map(([x,y,s,r,n]) => <g key={x} className="bob" transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-s/2} y={-s/2} width={s} height={s} rx={s/6} fill="#101a30" stroke="#5b8cff" strokeWidth="2" />{[[-1,-1],[1,1],[0,0],[1,-1],[-1,1]].slice(0,n).map(([a,b]) => <circle key={`${a}${b}`} cx={a*s/4} cy={b*s/4} r={s/13} fill="#e8eef7" />)}</g>)}</G>;
    case 'student': return <G>
      {range(6).map(i => <g key={i} transform={`translate(70 ${34+i*31})`}><rect width="260" height="24" rx="4" fill="none" stroke="#24406f" strokeDasharray="6 5" /><circle cx="16" cy="12" r="6" fill="none" stroke="#7aa2ff" /></g>)}</G>;
    case 'code': return <G>
      {range(3).map(p => <g key={p} className="bob" style={{ animationDelay: `${-p*2}s` }} transform={`translate(${[30,150,250][p]} ${[40,92,30][p]})`}><rect width="130" height="112" rx="8" fill="#0e1520" stroke="#24406f" />{range(7).map(i => <rect key={i} x={12+[0,12,24,24,12,12,0][i]} y={14+i*13} width={[60,72,48,66,40,56,22][i]} height="5" rx="2" fill={['#4fd1c5','#5b8cff','#8891a5'][(i+p)%3]} />)}</g>)}</G>;
    case 'data': return <G>
      <path d="M40 20 V205 H380" stroke="#35465f" fill="none" />
      {range(46).map(i => <circle key={i} cx={52+i*7} cy={190-i*3-((i*53)%41)} r="3" fill="#38e1ff" opacity=".75" />)}<path className="dash" d="M50 176 L368 36" stroke="#2f6bff" strokeWidth="2.5" /></G>;
  }
}
