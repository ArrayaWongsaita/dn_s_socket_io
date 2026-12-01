import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * server ที่เปิดพอร์ตค้างไว้รอสาย: แท็บสามแท็บต่อเข้ามาที่พอร์ตเดียว
 *   ไม่ส่ง prop = ภาพเต็ม (แท็บกำลังต่อเข้ามา)
 *   focus="open" = ยังไม่มีใครต่อ server ก็ยังเปิดรออยู่ (แท็บจางลง)
 */
export function Listen(props: { focus?: 'open' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const waiting = focus === 'open';
  const clients = ['แท็บ 1', 'แท็บ 2', 'แท็บ 3'];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server เปิดพอร์ตค้างไว้รอสาย">
      <g opacity={waiting ? 0.26 : 1}>
        {clients.map((name, i) => {
          const y = 73 + i * 72;
          return (
            <g key={name}>
              <SketchRect seedKey={`p5/listen/client/${i}`} x={16} y={y} w={96} h={54} rounded stroke={browser} strokeWidth={1.8} />
              <Label x={64} y={y + 27} weight={600}>{name}</Label>
              <SketchArrow seedKey={`p5/listen/arrow/${i}`} x1={116} y1={y + 27} x2={282} y2={y + 27} stroke={accent} strokeWidth={1.8} />
            </g>
          );
        })}
      </g>
      <SketchRect seedKey="p5/listen/port" x={308} y={48} w={118} h={32} rounded stroke={server} strokeWidth={waiting ? 3 : 2} fill={waiting ? server : undefined} />
      <Label x={367} y={64} weight={600}>พอร์ต 3105</Label>
      <SketchRect seedKey="p5/listen/server" x={286} y={88} w={162} h={168} rounded stroke={server} strokeWidth={waiting ? 3 : 2} fill={waiting ? server : undefined} />
      <Label x={367} y={172} size={18} weight={600}>server</Label>
      <Label x={367} y={292} fill={waiting ? MUTED : success} weight={600}>{waiting ? 'ยังไม่มีใครต่อ' : 'รอรับสาย'}</Label>
    </svg>
  );
}

/**
 * หนึ่งสาย หนึ่ง socket: แท็บละแท็บมี socket ของตัวเองใน server
 *   highlight = แท็บที่ n (1..3) เน้นคู่นั้น อีกสองคู่จางลง
 */
export function Sockets(props: { highlight?: number }) {
  const { highlight } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const rows = [0, 1, 2];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แต่ละสายได้ socket ของตัวเองหนึ่งตัว">
      <SketchRect seedKey="p5/sockets/handler" x={286} y={12} w={162} h={30} rounded stroke={success} strokeWidth={2} />
      <Label x={367} y={27} fill={success} weight={600}>on('connection')</Label>
      <SketchRect seedKey="p5/sockets/server" x={286} y={54} w={162} h={228} rounded stroke={server} strokeWidth={2} />
      <Label x={367} y={302} size={18} weight={600} fill={server}>server</Label>
      {rows.map((i) => {
        const y = 73 + i * 72;
        const on = highlight === i + 1;
        return (
          <g key={i} opacity={highlight === undefined || on ? 1 : 0.26}>
            <SketchRect seedKey={`p5/sockets/client/${i}`} x={16} y={y} w={96} h={54} rounded stroke={browser} strokeWidth={on ? 3 : 1.8} fill={on ? browser : undefined} />
            <Label x={64} y={y + 27} weight={600}>{`แท็บ ${i + 1}`}</Label>
            <SketchArrow seedKey={`p5/sockets/arrow/${i}`} x1={116} y1={y + 27} x2={296} y2={y + 27} stroke={on ? accent : MUTED} strokeWidth={on ? 3 : 1.8} />
            <SketchRect seedKey={`p5/sockets/socket/${i}`} x={300} y={y + 5} w={72} h={44} rounded stroke={server} strokeWidth={on ? 3 : 1.8} fill={on ? server : undefined} />
            <Label x={336} y={y + 27} weight={600}>socket</Label>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * สิ่งที่ส่ง กับสิ่งที่ client ได้: ส่ง Buffer ไป client ได้ binary ·
 * แปลงเป็น string ก่อน client จึงได้ข้อความ (ภาพของข้อควรระวัง)
 */
export function BufferText() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const rows = [
    { expr: 'data', type: 'Buffer', out: 'binary', colour: danger, y: 120 },
    { expr: 'String(data)', type: 'string', out: '"hello"', colour: success, y: 236 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ส่ง data ที่เป็น Buffer ไป client ได้ binary">
      <Label x={112} y={44} fill={MUTED}>สิ่งที่ส่ง</Label>
      <Label x={332} y={44} fill={MUTED}>ที่ client ได้</Label>
      {rows.map((row, i) => (
        <g key={row.expr}>
          <SketchRect seedKey={`p5/buf/box/${i}`} x={16} y={row.y - 40} w={192} h={80} rounded stroke={row.colour} strokeWidth={2.2} fill={row.colour} />
          <Label x={112} y={row.y - 14} size={18} weight={600}>{row.expr}</Label>
          <Label x={112} y={row.y + 18} fill={row.colour} weight={600}>{row.type}</Label>
          <SketchArrow seedKey={`p5/buf/arrow/${i}`} x1={214} y1={row.y} x2={252} y2={row.y} stroke={row.colour} strokeWidth={2.2} />
          <Label x={262} y={row.y} size={17} fill={row.colour} anchor="start" weight={600}>{row.out}</Label>
        </g>
      ))}
    </svg>
  );
}
