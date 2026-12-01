import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const TABS = [
  { name: 'แท็บ A', y: 100 },
  { name: 'แท็บ B', y: 208 },
];

export function ServerFanout({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'single' }) {
  const single = mode === 'single';
  const trace = mode === 'trace';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  const message = single ? danger : roleColour('accent');
  const call = single ? 'client.emit' : 'server.emit';
  const label = single ? 'ส่งจาก socket ถึงแท็บ A สายเดียว' : 'server ส่งข้อความเดียวกันให้แท็บ A และแท็บ B';

  return (
    <svg viewBox="0 0 460 300" className="rs-figure" role="img" aria-label={label}>
      <SketchRect seedKey="p34/server" x={288} y={65} w={152} h={176} rounded stroke={server} strokeWidth={2} />
      <text x={364} y={136} textAnchor="middle" fontSize={20} fontWeight={600} fill={single ? danger : undefined}>{call}</text>
      <text x={364} y={173} textAnchor="middle" fontSize={18}>/lesson34</text>

      {!single && (
        <>
          <SketchLine seedKey="p34/stem" x1={287} y1={154} x2={218} y2={154} stroke={message} strokeWidth={trace ? 3 : 2} />
          <SketchLine seedKey="p34/branch" x1={218} y1={100} x2={218} y2={208} stroke={message} strokeWidth={trace ? 3 : 2} />
        </>
      )}

      {TABS.map(({ name, y }, index) => (
        <g key={name}>
          <SketchRect seedKey={`p34/tab/${index}`} x={20} y={y - 25} w={113} h={50} rounded stroke={browser} strokeWidth={2} fill={trace ? browser : undefined} />
          <text x={76} y={y} dominantBaseline="middle" textAnchor="middle" fontSize={20} fontWeight={600}>{name}</text>
          {single && index === 1 ? (
            <text x={210} y={y} dominantBaseline="middle" textAnchor="middle" fontSize={19} fill={danger}>ไม่ได้รับ</text>
          ) : (
            <SketchArrow seedKey={`p34/send/${index}`} x1={single ? 287 : 218} y1={y} x2={137} y2={y} stroke={message} strokeWidth={mode === 'overview' ? 2 : 3} />
          )}
          {trace && <text x={177} y={y - 17} textAnchor="middle" fontSize={18} fontWeight={600}>hi</text>}
        </g>
      ))}
    </svg>
  );
}
