import { roleColour, SketchArrow, SketchRect } from '../components';

const browser = roleColour('secondary');
const server = roleColour('primary');
const success = roleColour('success');
const danger = roleColour('danger');
const neutral = roleColour('neutral');

const stages = [
  { key: 'before', title: 'ก่อนสายหลุด', x: 73, id: '1' },
  { key: 'connected', title: 'ต่อใหม่', x: 230, id: '2' },
  { key: 'rejoined', title: 'กลับเข้าห้อง', x: 387, id: '2' },
] as const;

type Mode = 'overview' | 'connected' | 'rejoined' | 'once';

export function RoomRejoin({ mode = 'overview' }: { mode?: Mode }) {
  const missed = mode === 'once';
  const returnColour = missed ? danger : mode === 'rejoined' ? success : neutral;
  const label = missed
    ? 'หลังต่อใหม่ socket ได้ id 2 และยังอยู่นอกห้อง general เพราะตัวฟัง once ทำงานไปแล้ว'
    : 'ก่อนหลุด id 1 อยู่ในห้อง general หลังต่อใหม่ id 2 อยู่นอกห้อง แล้วกลับเข้าห้อง general';

  return (
    <svg
      viewBox="0 0 460 278"
      className="rs-figure"
      role="img"
      aria-label={label}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={18}
      fontWeight={600}
      fill="#2b2b2b"
    >
      <SketchRect seedKey="p50/browser" x={107} y={18} w={246} h={42} rounded stroke={browser} fill={browser} />
      <text x={230} y={39}>หน้าเว็บจำห้อง general</text>

      {stages.map(({ key, title, x, id }) => {
        const last = key === 'rejoined';
        const outside = key === 'connected' || (last && missed);
        const active = key === mode || (last && missed);
        const focusColour = outside ? danger : success;
        const idY = outside ? 118 : 212;

        return (
          <g key={key}>
            <text x={x} y={87} fill={active ? focusColour : undefined}>
              {last && missed ? 'ยังอยู่นอกห้อง' : title}
            </text>
            <SketchRect seedKey={`p50/${key}/room`} x={x - 59} y={163} w={118} h={92} rounded stroke={server} fill={last && active && !missed ? success : undefined} />
            <text x={x} y={185} fill={server} fontSize={16}>ห้อง general</text>
            <SketchRect
              seedKey={`p50/${key}/socket`}
              x={x - 35}
              y={idY}
              w={70}
              h={32}
              rounded
              stroke={active ? focusColour : browser}
              strokeWidth={active ? 3 : 1.8}
              fill={active ? focusColour : browser}
            />
            <text x={x} y={idY + 16} fontSize={16}>id {id}</text>
          </g>
        );
      })}

      <SketchArrow seedKey="p50/reconnect" x1={139} y1={208} x2={164} y2={208} stroke={mode === 'connected' ? success : neutral} strokeWidth={2} />
      <SketchArrow seedKey="p50/return" x1={296} y1={208} x2={321} y2={208} stroke={returnColour} strokeWidth={2} dashed={missed} />
    </svg>
  );
}
