import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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

/**
 * ทางของ event จาก client ไป server: browser ส่งชื่อ event + data ผ่านลูกศรไปยัง handler ใน gateway
 *   focus="send"    = เน้นลูกศรที่ส่ง กับ handler ปลายทาง
 *   focus="noReply" = ต่อด้วยลูกศรกลับที่ถูกกากบาท: emit ไม่รอคำตอบ
 *   ไม่ส่ง focus     = ภาพเปล่า ใช้บนสไลด์แบ่งหัวข้อและสรุป
 */
export function EmitRoute(props: { focus?: 'send' | 'noReply' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const sendLit = focus === 'send';
  const noReply = focus === 'noReply';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ส่ง event note:send พร้อมข้อมูล ไปยัง handler ของ server">
      <SketchRect seedKey="p23/emit/browser" x={16} y={96} w={108} h={150} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={70} y={171} weight={600}>browser</Label>

      <SketchRect seedKey="p23/emit/server" x={244} y={24} w={200} h={252} rounded stroke={server} strokeWidth={1.8} />
      <Label x={344} y={46} weight={600} fill={server}>server</Label>

      <SketchRect
        seedKey="p23/emit/handler"
        x={258}
        y={64}
        w={172}
        h={176}
        rounded
        stroke={sendLit ? accent : server}
        strokeWidth={sendLit ? 2.4 : 1.6}
        fill={sendLit ? accent : undefined}
      />
      <Label x={344} y={126} weight={600}>handler</Label>
      <Label x={344} y={158} size={16} fill={accent}>note:send</Label>

      <SketchArrow seedKey="p23/emit/send" x1={128} y1={150} x2={256} y2={150} stroke={accent} strokeWidth={sendLit ? 3.2 : 2.2} />
      <Label x={192} y={114} size={16} fill={accent} weight={600}>note:send</Label>
      <Label x={192} y={180} size={16} fill={accent} weight={sendLit ? 600 : undefined}>'ต่อแล้ว'</Label>

      {noReply ? (
        <>
          <SketchArrow seedKey="p23/emit/reply" x1={256} y1={214} x2={128} y2={214} stroke={MUTED} strokeWidth={1.8} dashed />
          <SketchLine seedKey="p23/emit/no/a" x1={130} y1={206} x2={144} y2={222} stroke={MUTED} strokeWidth={2.4} />
          <SketchLine seedKey="p23/emit/no/b" x1={144} y1={206} x2={130} y2={222} stroke={MUTED} strokeWidth={2.4} />
          <Label x={192} y={242} size={16} fill={MUTED}>ไม่มีคำตอบ</Label>
        </>
      ) : null}
    </svg>
  );
}

/**
 * ชื่อ event ที่ client ส่ง กับชื่อที่ handler ประกาศรับ: ต่างกันตัวเดียว ("note:snd" ขาด e)
 * handler จึงไม่ถูกเรียก และไม่มีใครรับ event นี้
 */
export function NameMismatch() {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="client ส่ง note:snd แต่ handler ประกาศรับ note:send จึงไม่มีใครรับ event">
      <Label x={110} y={24} size={16} fill={browser} weight={600}>client ส่ง</Label>
      <Label x={350} y={24} size={16} fill={server} weight={600}>handler รับ</Label>

      <SketchRect seedKey="p23/miss/sent" x={14} y={42} w={192} h={72} rounded dashed stroke={danger} strokeWidth={2.6} fill={danger} />
      <Label x={110} y={78} size={26} weight={600} fill={danger}>{"'note:snd'"}</Label>
      <Label x={110} y={138} size={16} fill={danger}>ขาด e ไปตัวเดียว</Label>

      <SketchRect seedKey="p23/miss/want" x={254} y={42} w={192} h={72} rounded stroke={server} strokeWidth={1.8} />
      <Label x={350} y={78} size={26} weight={600}>{"'note:send'"}</Label>

      <Label x={230} y={78} size={30} weight={600} fill={danger}>≠</Label>

      <SketchRect seedKey="p23/miss/none" x={110} y={180} w={240} h={58} rounded dashed stroke={danger} strokeWidth={2} />
      <Label x={230} y={209} weight={600} fill={danger}>ไม่มีใครรับ event นี้</Label>
    </svg>
  );
}
