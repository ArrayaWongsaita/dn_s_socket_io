import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const browser = roleColour('secondary');
const server = roleColour('primary');
const event = roleColour('accent');
const danger = roleColour('danger');
const ink = '#2b2b2b';
const muted = '#646464';

function Label({ x, y, children, fill = ink }: { x: number; y: number; children: string; fill?: string }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={20} fontWeight={600} textAnchor="middle" dominantBaseline="middle">
      {children}
    </text>
  );
}

const descriptions = {
  overview: 'แท็บเดียวต่อช่อง news และ sports ที่ server ผ่านสายเดียวกัน',
  news: 'event who วิ่งผ่านสายร่วมไปที่ช่อง news',
  root: 'เมื่อเว้นชื่อ namespace socket จะเข้าช่องหลัก /',
};

export function SharedConnection({ mode = 'overview' }: { mode?: keyof typeof descriptions }) {
  const traceNews = mode === 'news';
  const traceRoot = mode === 'root';

  return (
    <svg viewBox="0 0 460 280" className="rs-figure" role="img" aria-label={descriptions[mode]}>
      <SketchLine seedKey="p39/shared/top" x1={116} y1={76} x2={344} y2={76} stroke={muted} />
      <SketchLine seedKey="p39/shared/bottom" x1={116} y1={228} x2={344} y2={228} stroke={muted} />
      <Label x={230} y={52}>สายเดียว</Label>

      <SketchRect seedKey="p39/browser" x={18} y={67} w={98} h={170} rounded stroke={browser} fill={browser} strokeWidth={2} />
      <Label x={67} y={152}>แท็บ</Label>

      <SketchRect seedKey="p39/server" x={344} y={67} w={98} h={170} rounded stroke={server} fill={server} strokeWidth={2} />
      <Label x={393} y={152}>server</Label>

      <Label x={230} y={98} fill={traceRoot ? muted : ink}>{traceNews ? 'who ไปช่อง news' : 'ช่อง news'}</Label>
      <SketchArrow seedKey="p39/news" x1={118} y1={118} x2={342} y2={118} stroke={traceRoot ? muted : event} strokeWidth={traceNews ? 3.5 : 1.6} />

      <Label x={230} y={145} fill={mode === 'overview' ? ink : muted}>ช่อง sports</Label>
      <SketchArrow seedKey="p39/sports" x1={118} y1={165} x2={342} y2={165} stroke={mode === 'overview' ? event : muted} strokeWidth={1.6} />

      {traceRoot ? (
        <>
          <Label x={230} y={191} fill={danger}>ช่องหลัก /</Label>
          <SketchArrow seedKey="p39/root" x1={118} y1={211} x2={342} y2={211} stroke={danger} strokeWidth={3} />
        </>
      ) : null}
    </svg>
  );
}
