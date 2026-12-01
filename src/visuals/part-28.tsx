import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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
 * ถามแล้วรอคำตอบ: browser ส่ง event 'ping' ไป server แล้วนาฬิกาจับเวลาเดินระหว่างรอ
 * method ping() ของ server return 'pong' กลับมาเป็นคำตอบ ค่านั้นจึงไปลงช่อง pingReply ของ browser
 *   focus="answer" = ตามคำตอบที่กลับมา: ลงช่อง pingReply และเป็นค่าที่ await ได้
 *   mode="noawait" = ลืม await: ช่อง pingReply ได้ Promise ไม่ใช่คำตอบ
 *   ไม่ส่งอะไร      = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อและสรุป
 */
export function AskWait(props: { focus?: 'answer'; mode?: 'noawait' }) {
  const answering = props.focus === 'answer';
  const broken = props.mode === 'noawait';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <svg
      viewBox="0 0 460 320"
      className="rs-figure"
      role="img"
      aria-label="browser ถาม ping แล้วรอ server ตอบ pong คำตอบจึงลงช่อง pingReply ของ browser"
    >
      <SketchRect seedKey="p28/ack/browser" x={14} y={36} w={136} h={232} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={82} y={62} weight={600} fill={browser}>browser</Label>

      <SketchRect
        seedKey="p28/ack/value"
        x={26}
        y={124}
        w={112}
        h={104}
        rounded
        stroke={broken ? danger : answering ? success : MUTED}
        strokeWidth={broken || answering ? 2.4 : 1.6}
        fill={broken ? danger : answering ? success : undefined}
      />
      <Label x={82} y={160} size={16}>pingReply</Label>
      <Label x={82} y={192} size={16} fill={broken ? danger : success} weight={broken || answering ? 600 : undefined}>
        {broken ? 'Promise' : "'pong'"}
      </Label>

      <SketchRect seedKey="p28/ack/server" x={310} y={36} w={136} h={232} rounded stroke={server} strokeWidth={1.8} />
      <Label x={378} y={62} weight={600} fill={server}>server</Label>

      <SketchRect seedKey="p28/ack/handler" x={322} y={124} w={112} h={104} rounded stroke={server} strokeWidth={1.6} />
      <Label x={378} y={147} size={16}>ping()</Label>
      <Label x={378} y={176} size={16}>return</Label>
      <Label x={378} y={205} size={16} fill={answering ? success : INK} weight={answering ? 600 : undefined}>
        {"'pong'"}
      </Label>

      <SketchArrow seedKey="p28/ack/ask" x1={154} y1={92} x2={306} y2={92} stroke={accent} strokeWidth={2.4} />
      <Label x={230} y={68} fill={accent} weight={600}>ping</Label>

      <SketchEllipse
        seedKey="p28/ack/watch"
        cx={230}
        cy={156}
        w={52}
        h={52}
        stroke={answering ? MUTED : INK}
        strokeWidth={1.8}
      />
      <SketchLine seedKey="p28/ack/crown/stem" x1={230} y1={130} x2={230} y2={121} stroke={answering ? MUTED : INK} strokeWidth={1.8} />
      <SketchLine seedKey="p28/ack/crown/cap" x1={221} y1={121} x2={239} y2={121} stroke={answering ? MUTED : INK} strokeWidth={1.8} />
      <SketchLine seedKey="p28/ack/hand/long" x1={230} y1={156} x2={230} y2={139} stroke={answering ? MUTED : INK} strokeWidth={1.8} />
      <SketchLine seedKey="p28/ack/hand/short" x1={230} y1={156} x2={241} y2={163} stroke={answering ? MUTED : INK} strokeWidth={1.8} />
      <Label x={230} y={200} size={16} fill={MUTED}>รอ</Label>

      <SketchArrow seedKey="p28/ack/answer" x1={306} y1={240} x2={154} y2={240} stroke={success} strokeWidth={answering ? 3.4 : 2.4} />
      <Label x={230} y={264} fill={success} weight={answering ? 600 : undefined}>{"'pong'"}</Label>
    </svg>
  );
}
