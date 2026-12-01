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


// คู่ถาม-ตอบ: browser ซ้าย server ขวา request ไปด้านบน response กลับด้านล่าง
export function AskAnswer(props: {
  focus?: 'request' | 'response' | 'done';
  request?: string;
  response?: string;
  requestNote?: string;
  responseNote?: string;
  broken?: boolean;
  serverNote?: string;
}) {
  const { focus, request = 'GET /lesson01/time', response = '{ time }', requestNote, responseNote, broken, serverNote } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const reqColour = broken ? roleColour('danger') : focus === 'request' ? roleColour('accent') : INK;
  const resColour = focus === 'response' ? roleColour('accent') : INK;
  const faded = focus === 'done' ? 0.35 : 1;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ถาม server ตอบ">
      <SketchRect seedKey="p1/ask/browser" x={14} y={60} w={120} h={190} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={74} y={155} weight={600}>browser</Label>
      <SketchRect seedKey="p1/ask/server" x={326} y={60} w={120} h={190} rounded stroke={server} strokeWidth={1.8} fill={serverNote ? roleColour('danger') : undefined} />
      <Label x={386} y={serverNote ? 135 : 155} weight={600}>server</Label>
      {serverNote ? <Label x={386} y={168} size={18} fill={roleColour('danger')}>{serverNote}</Label> : null}
      <g opacity={faded}>
        <SketchArrow seedKey="p1/ask/req" x1={140} y1={115} x2={320} y2={115} stroke={reqColour} strokeWidth={focus === 'request' || broken ? 3 : 1.8} />
        <Label x={230} y={92} size={16} fill={reqColour}>{request}</Label>
        {requestNote ? <Label x={230} y={140} size={16} fill={broken ? roleColour('danger') : MUTED}>{requestNote}</Label> : null}
        <SketchArrow seedKey="p1/ask/res" x1={320} y1={200} x2={140} y2={200} stroke={resColour} strokeWidth={focus === 'response' ? 3 : 1.8} />
        <Label x={230} y={224} size={16} fill={resColour}>{response}</Label>
        {responseNote ? <Label x={230} y={176} size={16} fill={MUTED}>{responseNote}</Label> : null}
      </g>
      {focus === 'done' ? <Label x={230} y={290} size={20} weight={600} fill={roleColour('success')}>จบ: ไม่มีอะไรตามมาอีก</Label> : null}
    </svg>
  );
}
