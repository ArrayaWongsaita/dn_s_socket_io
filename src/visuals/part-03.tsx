import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, opacity } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

// browser ซ้าย server ขวา: สองปลายของสาย (ใช้ร่วมกันทุกภาพของบทนี้)
function Ends() {
  return (
    <>
      <SketchRect seedKey="p3/ends/browser" x={12} y={48} w={96} h={236} rounded stroke={roleColour('secondary')} strokeWidth={1.8} />
      <Label x={60} y={166} size={17} weight={600}>browser</Label>
      <SketchRect seedKey="p3/ends/server" x={352} y={48} w={96} h={236} rounded stroke={roleColour('primary')} strokeWidth={1.8} />
      <Label x={400} y={166} size={17} weight={600}>server</Label>
    </>
  );
}

/**
 * handshake: HTTP request ขอ Upgrade → response 101 → สายเดิมเปิดค้างไว้
 *   focus 'request' | 'response' | 'pipe' เน้นส่วนนั้น ที่เหลือจางลง
 */
export function Handshake(props: { focus?: 'request' | 'response' | 'pipe' }) {
  const { focus } = props;
  const accent = roleColour('accent');
  const success = roleColour('success');
  const req = focus === 'request' ? accent : INK;
  const res = focus === 'response' ? accent : INK;
  const dim = (on: boolean) => (focus && !on ? 0.4 : 1);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="handshake ของ WebSocket">
      <Ends />
      <g opacity={dim(focus === 'request')}>
        <Label x={230} y={62} size={16} fill={req} weight={600}>GET /</Label>
        <SketchArrow seedKey="p3/hs/req" x1={112} y1={86} x2={348} y2={86} stroke={req} strokeWidth={focus === 'request' ? 3 : 1.8} />
        <Label x={230} y={110} size={16} fill={focus === 'request' ? accent : MUTED}>Upgrade: websocket</Label>
      </g>
      <g opacity={dim(focus === 'response')}>
        <Label x={230} y={148} size={16} fill={res} weight={600}>101 Switching Protocols</Label>
        <SketchArrow seedKey="p3/hs/res" x1={348} y1={172} x2={112} y2={172} stroke={res} strokeWidth={focus === 'response' ? 3 : 1.8} />
      </g>
      <g opacity={dim(focus === 'pipe')}>
        <SketchRect seedKey="p3/hs/pipe" x={118} y={214} w={216} h={48} stroke={success} strokeWidth={focus === 'pipe' ? 3 : 2} fill={success} />
        <Label x={226} y={238} size={17} fill={success} weight={600}>สายเปิดค้าง</Label>
      </g>
    </svg>
  );
}

/**
 * readyState: สี่ขั้นของสาย เรียงจากบนลงล่าง 0 กำลังต่อ (เหลือง) 1 เปิดแล้ว (เขียว) 2-3 ปิด (เทา)
 *   current = ขั้นที่ภาพนี้กำลังพูดถึง (เส้นหนาและพื้นสีอ่อน)
 */
export function States(props: { current?: number[] }) {
  const { current = [] } = props;
  const rows = [
    { name: '0 CONNECTING', role: 'warning' },
    { name: '1 OPEN', role: 'success' },
    { name: '2 CLOSING', role: 'neutral' },
    { name: '3 CLOSED', role: 'neutral' },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="readyState ทั้ง 4 ขั้น">
      {rows.map((row, i) => {
        const y = 22 + i * 76;
        const on = current.includes(i);
        const colour = roleColour(row.role);
        return (
          <g key={row.name}>
            <SketchRect seedKey={`p3/state/${i}`} x={26} y={y} w={408} h={52} rounded stroke={colour} strokeWidth={on ? 3 : 1.6} fill={on ? colour : undefined} />
            <Label x={230} y={y + 26} size={18} fill={on ? INK : colour} weight={on ? 700 : 500}>{row.name}</Label>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * ที่อยู่ของ WebSocket: ขึ้นต้น ws:// จึงต่อได้ ที่ขึ้นต้น http:// โยน error ทันที
 * (ภาพของข้อควรระวัง: ทางที่ถูกกับทางที่ผิดวางคู่กัน)
 */
export function Scheme() {
  const good = roleColour('success');
  const bad = roleColour('danger');
  const rows = [
    { url: 'ws://localhost:3103', result: 'สายเปิด', colour: good, y: 122 },
    { url: 'http://localhost:3103', result: 'throw ทันที', colour: bad, y: 218 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ที่อยู่ ws:// เทียบกับ http://">
      {rows.map((row, i) => (
        <g key={row.url}>
          <SketchRect seedKey={`p3/scheme/box/${i}`} x={20} y={row.y - 26} w={230} h={52} rounded stroke={row.colour} strokeWidth={2.4} fill={row.colour} />
          <Label x={135} y={row.y} size={17} fill={row.colour} weight={600}>{row.url}</Label>
          <SketchArrow seedKey={`p3/scheme/arrow/${i}`} x1={262} y1={row.y} x2={306} y2={row.y} stroke={row.colour} strokeWidth={2.4} />
          <Label x={318} y={row.y} size={17} fill={row.colour} anchor="start" weight={600}>{row.result}</Label>
        </g>
      ))}
    </svg>
  );
}
