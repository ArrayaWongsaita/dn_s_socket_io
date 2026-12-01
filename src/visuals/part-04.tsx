import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * สายที่เปิดค้าง: browser ซ้าย server ขวา มีสองเลนอยู่ในสายเดียว
 *   เลนบน browser → server (send ออกไป) · เลนล่าง server → browser (บทนี้ server เป็น echo จึงส่งของเดิมกลับมา)
 *   focus 'out' | 'in' เน้นเลนนั้น อีกเลนจางลง
 */
export function Wire(props: { focus?: 'out' | 'in'; message?: string }) {
  const { focus, message = '"สวัสดี"' } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const pipe = roleColour('success');
  const accent = roleColour('accent');
  const dim = (on: 'out' | 'in') => (focus && focus !== on ? 0.38 : 1);
  const thick = (on: 'out' | 'in') => (focus === on ? 3 : 2);
  return (
    <svg viewBox="0 0 460 250" className="rs-figure" role="img" aria-label="ข้อความวิ่งไปมาในสายที่เปิดค้าง">
      <SketchRect seedKey="p4/wire/browser" x={8} y={70} w={94} h={120} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={55} y={130} weight={600}>browser</Label>
      <SketchRect seedKey="p4/wire/server" x={358} y={70} w={94} h={120} rounded stroke={server} strokeWidth={1.8} />
      <Label x={405} y={130} weight={600}>server</Label>
      <SketchRect seedKey="p4/wire/pipe" x={112} y={70} w={236} h={120} rounded stroke={pipe} strokeWidth={2} fill={pipe} />
      <g opacity={dim('out')}>
        <SketchArrow seedKey="p4/wire/out" x1={250} y1={98} x2={352} y2={98} stroke={accent} strokeWidth={thick('out')} />
        <SketchRect seedKey="p4/wire/outbox" x={124} y={76} w={120} h={44} rounded stroke={accent} strokeWidth={thick('out')} fill={accent} />
        <Label x={184} y={98} size={16} fill={accent} weight={600}>{message}</Label>
      </g>
      <g opacity={dim('in')}>
        <SketchArrow seedKey="p4/wire/in" x1={210} y1={162} x2={114} y2={162} stroke={accent} strokeWidth={thick('in')} />
        <SketchRect seedKey="p4/wire/inbox" x={216} y={140} w={120} h={44} rounded stroke={accent} strokeWidth={thick('in')} fill={accent} />
        <Label x={276} y={162} size={16} fill={accent} weight={600}>{message}</Label>
      </g>
      <Label x={230} y={214} size={16} fill={pipe} weight={600}>สายเปิดค้าง</Label>
    </svg>
  );
}

/**
 * event กับ event.data: สองทางที่หยิบของออกมาจากเหตุการณ์
 *   หยิบทั้งก้อน ได้ [object MessageEvent] (ผิด) · หยิบ event.data ได้ข้อความ (ถูก)
 */
export function EventData() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const rows = [
    { expr: 'event', out: '[object MessageEvent]', colour: danger, y: 85 },
    { expr: 'event.data', out: '"สวัสดี"', colour: success, y: 175 },
  ];
  return (
    <svg viewBox="0 0 460 250" className="rs-figure" role="img" aria-label="event กับ event.data ให้อะไร">
      {rows.map((row, i) => (
        <g key={row.expr}>
          <SketchRect seedKey={`p4/ev/box/${i}`} x={14} y={row.y - 26} w={158} h={52} rounded stroke={row.colour} strokeWidth={2.4} fill={row.colour} />
          <Label x={93} y={row.y} size={16} fill={row.colour} weight={600}>{row.expr}</Label>
          <SketchArrow seedKey={`p4/ev/arrow/${i}`} x1={180} y1={row.y} x2={218} y2={row.y} stroke={row.colour} strokeWidth={2.4} />
          <Label x={226} y={row.y} size={16} fill={row.colour} anchor="start" weight={600}>{row.out}</Label>
        </g>
      ))}
    </svg>
  );
}
