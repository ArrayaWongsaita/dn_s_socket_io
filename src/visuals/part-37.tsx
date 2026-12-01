import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

const TAB_W = 170;
const TABS = [
  { name: 'แท็บ A', x: 32, y: 138, room: 'red', line: 'ได้ hi' },
  { name: 'แท็บ C', x: 32, y: 208, room: 'red', line: 'ได้ hi' },
  { name: 'แท็บ B', x: 258, y: 138, room: 'blue', line: 'ไม่ได้รับ' },
  { name: 'แท็บ D', x: 258, y: 208, room: 'blue', line: 'ไม่ได้รับ' },
];

/**
 * ห้อง red/blue: server ด้านบน สองห้องด้านล่าง ห้องละสองแท็บ
 *   mode="overview" = ภาพเต็ม ยังไม่มีข้อความวิ่ง (สไลด์แบ่งหัวข้อ)
 *   mode="trace"    = say: hi วิ่งเข้าห้อง red: แท็บในห้อง red ได้ ห้อง blue ไม่ได้
 *   mode="self"     = เน้นแท็บ C ที่เป็นคนส่ง: ได้ hi ของตัวเองด้วย
 */
export function Rooms({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'self' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const room = roleColour('success');
  const message = roleColour('accent');
  const danger = roleColour('danger');
  const tracing = mode !== 'overview';
  const self = mode === 'self';
  const aria =
    mode === 'self'
      ? 'ส่ง say: hi เข้าห้อง red: แท็บ C ที่ส่งเองก็ได้ hi ของตัวเองด้วย ส่วนห้อง blue ไม่ได้รับ'
      : tracing
        ? 'ส่ง say: hi เข้าห้อง red: แท็บ A กับ C ได้รับ ห้อง blue ไม่ได้รับ'
        : 'server กับสองห้อง red และ blue ห้องละสองแท็บ';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={aria}>
      <SketchRect seedKey="p37/server" x={160} y={12} w={140} h={54} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={39} size={20} weight={600}>server</Label>

      <SketchRect
        seedKey="p37/room/red"
        x={16}
        y={100}
        w={202}
        h={218}
        rounded
        stroke={room}
        strokeWidth={mode === 'trace' ? 2.8 : 2}
        fill={mode === 'trace' ? room : undefined}
      />
      <Label x={26} y={306} size={17} anchor="start" fill={room} weight={600}>ห้อง red</Label>

      <SketchRect seedKey="p37/room/blue" x={242} y={100} w={202} h={218} rounded stroke={room} strokeWidth={2} />
      <Label x={252} y={306} size={17} anchor="start" fill={room} weight={600}>ห้อง blue</Label>

      {tracing ? (
        <>
          <SketchArrow seedKey="p37/say" x1={190} y1={67} x2={112} y2={98} stroke={message} strokeWidth={3} />
          <Label x={108} y={86} size={16} anchor="end" fill={message} weight={600}>say: hi</Label>
        </>
      ) : null}

      {TABS.map((t) => {
        const lit = self && t.name === 'แท็บ C';
        const fill = lit ? message : undefined;
        const stroke = lit ? message : tab;
        const line = lit ? 'ได้ hi · คนส่ง' : t.line;
        const tone = t.room === 'blue' ? danger : message;
        return (
          <g key={t.name}>
            <SketchRect seedKey={`p37/tab/${t.name}`} x={t.x} y={t.y} w={TAB_W} h={58} rounded stroke={stroke} strokeWidth={lit ? 3 : 1.8} fill={fill} />
            <Label x={t.x + TAB_W / 2} y={t.y + (tracing ? 20 : 29)} size={19} weight={600}>
              {t.name}
            </Label>
            {tracing ? (
              <Label x={t.x + TAB_W / 2} y={t.y + 48} size={17} fill={lit ? INK : tone} weight={600}>
                {line}
              </Label>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
