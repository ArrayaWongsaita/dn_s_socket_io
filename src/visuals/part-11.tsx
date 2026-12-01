import { roleColour, SketchArrow, SketchRect } from '../components';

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
 * เส้นทางของ event หนึ่งครั้ง: browser ส่งชื่อ event มาที่ gateway → method ที่ติดชื่อนั้นถูกเรียก → ค่าที่ return กลับไปเป็นคำตอบ
 *   focus="name"  = ตามชื่อ event จาก browser ไปถึง decorator กับ method
 *   focus="reply" = ตามค่าที่ return กลับไปหา browser
 */
export function EventRoute(props: { focus?: 'name' | 'reply' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const nameLit = focus === 'name';
  const replyLit = focus === 'reply';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ส่ง event ชื่อ hello ไปที่ gateway แล้ว method hello ตอบกลับ">
      <SketchRect seedKey="p11/route/browser" x={14} y={96} w={104} h={150} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={171} weight={600}>browser</Label>

      <SketchRect seedKey="p11/route/gateway" x={240} y={24} w={206} h={288} rounded stroke={server} strokeWidth={1.8} />
      <Label x={343} y={48} weight={600}>gateway</Label>

      <SketchRect
        seedKey="p11/route/method"
        x={252}
        y={64}
        w={182}
        h={146}
        rounded
        stroke={nameLit ? accent : server}
        strokeWidth={nameLit ? 2.8 : 1.6}
        fill={nameLit ? accent : undefined}
      />
      <Label x={343} y={88} size={16} fill={nameLit ? accent : INK}>@SubscribeMessage</Label>
      <Label x={343} y={114} size={16} fill={nameLit ? accent : INK}>('hello')</Label>
      <Label x={343} y={152} size={19} weight={600} fill={nameLit ? accent : INK}>hello()</Label>
      <Label x={343} y={188} size={16} fill={replyLit ? success : INK} weight={replyLit ? 600 : undefined}>{"return '…'"}</Label>

      <SketchRect seedKey="p11/route/other" x={252} y={236} w={182} h={48} rounded dashed stroke={MUTED} />
      <Label x={343} y={260} size={16} fill={MUTED}>method อื่น</Label>

      <SketchArrow seedKey="p11/route/in" x1={118} y1={124} x2={240} y2={124} stroke={accent} strokeWidth={nameLit ? 3 : 2} />
      <Label x={179} y={102} size={18} fill={accent} weight={nameLit ? 600 : undefined}>hello</Label>

      <SketchArrow seedKey="p11/route/out" x1={240} y1={188} x2={118} y2={188} stroke={replyLit ? success : MUTED} strokeWidth={replyLit ? 3 : 2} />
      <Label x={179} y={210} size={16} fill={replyLit ? success : MUTED} weight={replyLit ? 600 : undefined}>คำตอบ (ack)</Label>
    </svg>
  );
}

/**
 * ชื่อผิดหนึ่งตัว: "helo" ที่ client ส่ง ไม่ตรงกับ "hello" ใน decorator จึงไม่มี method รับและไม่มีคำตอบ
 */
export function NameMiss() {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ชื่อ helo ที่ client ส่ง ไม่ตรงกับ hello ใน decorator จึงไม่มีคำตอบ">
      <Label x={92} y={26} size={16} fill={browser}>ที่ client ส่ง</Label>
      <SketchRect seedKey="p11/miss/sent" x={12} y={46} w={160} h={84} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
      <Label x={92} y={88} size={28} weight={600} fill={danger}>helo</Label>

      <Label x={331} y={26} size={16} fill={server}>ใน decorator</Label>
      <SketchRect seedKey="p11/miss/handler" x={216} y={46} w={228} h={84} rounded stroke={server} strokeWidth={1.8} />
      <Label x={331} y={88} size={16} fill={server}>{"@SubscribeMessage('hello')"}</Label>

      <Label x={194} y={88} size={30} weight={600} fill={danger}>≠</Label>

      <Label x={230} y={166} size={18} weight={600} fill={danger}>ชื่อไม่ตรงกัน</Label>

      <SketchRect seedKey="p11/miss/reply" x={110} y={204} w={240} h={60} rounded dashed stroke={danger} />
      <Label x={230} y={234} size={18} weight={600} fill={danger}>ไม่มีคำตอบ</Label>
    </svg>
  );
}
