import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

type NameTag = { name: string; x: number; w: number };

const GENERAL: NameTag[] = [
  { name: 'dao', x: 32, w: 118 },
  { name: 'bob', x: 164, w: 118 },
];
const OTHER: NameTag = { name: 'ploy', x: 330, w: 104 };

const TAG_Y = 180;
const TAG_H = 72;

type Mode = 'overview' | 'data' | 'wrong';
type Highlight = 'none' | 'room' | 'socket' | 'all';

// ห้องสองห้องที่มีป้ายชื่อของ socket อยู่ข้างใน server ถามห้องหนึ่งด้วย fetchSockets แล้วได้ป้ายชื่อของคนในห้องนั้น
//   room = ไล่ทีละป้ายในห้อง general, socket = ป้ายหนึ่งป้ายมี data.name, wrong = ลืม await จึงได้ Promise มาปิดรายชื่อ
export function RoomMembers({ mode = 'overview', highlight = 'none' }: { mode?: Mode; highlight?: Highlight }) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const wrong = mode === 'wrong';
  const withData = mode === 'data';
  const generalOn = !wrong && (highlight === 'room' || highlight === 'all');
  const otherOn = !wrong && highlight === 'all';
  const call = wrong ? danger : highlight === 'none' ? accent : success;
  const callWidth = wrong || highlight !== 'none' ? 2.8 : 2.2;
  const label = wrong
    ? 'ห้อง general มี dao กับ bob แต่ fetchSockets ไม่ได้ await จึงได้ Promise มาปิดรายชื่อ'
    : 'server ถามห้อง general ด้วย fetchSockets ได้ป้ายชื่อ dao กับ bob และห้อง other มี ploy';

  const tag = (item: NameTag, on: boolean) => (
    <g key={item.name} opacity={wrong ? 0.15 : 1}>
      <SketchRect
        seedKey={`p48/tag/${item.name}`}
        x={item.x}
        y={TAG_Y}
        w={item.w}
        h={TAG_H}
        rounded
        stroke={on ? success : browser}
        strokeWidth={on ? 3 : 1.8}
        fill={on ? success : undefined}
      />
      <SketchEllipse seedKey={`p48/hole/${item.name}`} cx={item.x + item.w / 2} cy={TAG_Y + 11} w={7} h={7} stroke={MUTED} strokeWidth={1.2} />
      <Label x={item.x + item.w / 2} y={withData ? TAG_Y + 28 : TAG_Y + 36} weight={600}>{item.name}</Label>
      {withData ? <Label x={item.x + item.w / 2} y={TAG_Y + 54} size={16} fill={MUTED}>data.name</Label> : null}
    </g>
  );

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={label}>
      <SketchRect
        seedKey="p48/general"
        x={14}
        y={126}
        w={286}
        h={170}
        rounded
        dashed
        stroke={generalOn ? success : server}
        strokeWidth={generalOn ? 3 : 1.8}
        fill={generalOn ? success : undefined}
      />
      <SketchRect
        seedKey="p48/other"
        x={310}
        y={126}
        w={136}
        h={170}
        rounded
        dashed
        stroke={otherOn ? success : server}
        strokeWidth={otherOn ? 3 : 1.8}
        fill={otherOn ? success : undefined}
      />
      <Label x={157} y={150} size={16} weight={600} fill={server}>ห้อง general</Label>
      <Label x={378} y={150} size={16} weight={600} fill={server}>ห้อง other</Label>

      <SketchRect seedKey="p48/server" x={150} y={14} w={160} h={52} rounded stroke={server} strokeWidth={2} fill={server} />
      <Label x={230} y={40} size={20} weight={600}>server</Label>

      <SketchArrow seedKey="p48/call" x1={230} y1={70} x2={230} y2={122} stroke={call} strokeWidth={callWidth} />
      <Label x={218} y={96} size={16} fill={call} anchor="end" weight={600}>fetchSockets()</Label>

      {GENERAL.map((item, index) => tag(item, !wrong && (highlight === 'all' || highlight === 'room' || (highlight === 'socket' && index === 0))))}
      {tag(OTHER, otherOn)}

      {wrong ? (
        <>
          <SketchRect seedKey="p48/promise" x={36} y={174} w={244} h={84} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
          <Label x={158} y={TAG_Y + 36} size={20} weight={600} fill={danger}>Promise</Label>
        </>
      ) : null}
    </svg>
  );
}
