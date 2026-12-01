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

type Row = 'address' | 'gateway' | 'providers';

const LEFT = 12;
const RIGHT = 236;
const W = 212;
/** ที่อยู่ในแถวแรกเป็นสองกล่อง: กล่องละส่วน (path กับ route, namespace กับชื่อ event) */
const ADDRESS_A = { w: 104, h: 64, y: 42 };
const ADDRESS_B = { x: 110, w: 102 };
const ROW2 = { y: 132, h: 64 };
const ROW3 = { y: 222, h: 64 };

/**
 * controller กับ gateway วางข้างกัน: ที่อยู่ที่ client เรียก (path, กับ namespace + ชื่อ event)
 * → class ที่มี decorator → ที่ที่ Nest หา class นั้นเจอ (controllers, providers)
 *   focus = แถวที่สไลด์พูดถึง (ขอบหนาขึ้น พื้น tinted) แถวอื่นจางลง
 *   broken = ผิดแบบ "ลืมใส่ gateway ใน providers": class ไม่ถูกสร้าง จึงไม่มี namespace
 */
export function GatewayMap(props: { focus?: Row; broken?: boolean }) {
  const { focus, broken } = props;
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const neutral = roleColour('neutral');
  const danger = roleColour('danger');

  const dim = (part: Row) => (focus && focus !== part ? 0.45 : 1);

  const box = (props2: { key: string; x: number; y: number; w: number; h: number; stroke: string; on?: boolean; lines: string[]; wrong?: boolean; faded?: boolean }) => (
    <g opacity={props2.faded ? 0.4 : 1}>
      <SketchRect
        seedKey={`p10/map/${props2.key}`}
        x={props2.x}
        y={props2.y}
        w={props2.w}
        h={props2.h}
        rounded
        stroke={props2.wrong ? danger : props2.on ? accent : props2.stroke}
        strokeWidth={props2.wrong || props2.on ? 2.8 : 1.6}
        fill={props2.wrong ? danger : props2.on ? accent : undefined}
        dashed={props2.wrong}
      />
      {props2.lines.map((text, index) => (
        <Label
          key={text}
          x={props2.x + props2.w / 2}
          y={props2.y + props2.h / 2 + (index === 0 ? -14 : 14)}
          size={16}
          weight={index === 0 ? 600 : undefined}
          fill={props2.wrong ? danger : INK}
        >
          {text}
        </Label>
      ))}
    </g>
  );

  // แถวที่อยู่: สองกล่อง กล่องแรกคือส่วนที่อยู่ กล่องที่สองคือ route หรือชื่อ event
  // ข้อความไทยมีสระและวรรณยุกต์ซ้อนเหนือตัวอักษร จึงเลื่อนลงเล็กน้อยให้อยู่ในกล่อง
  const address = (x: number, stroke: string, on: boolean, first: string, second: string, secondDy = 0) => (
    <g opacity={dim('address')}>
      <SketchRect
        seedKey={`p10/map/addr1/${x}`}
        x={x}
        y={ADDRESS_A.y}
        w={ADDRESS_A.w}
        h={ADDRESS_A.h}
        rounded
        stroke={on ? accent : stroke}
        strokeWidth={on ? 2.8 : 1.6}
        fill={on ? accent : undefined}
      />
      <Label x={x + ADDRESS_A.w / 2} y={ADDRESS_A.y + ADDRESS_A.h / 2} size={16} weight={600} fill={on ? accent : INK}>
        {first}
      </Label>
      <SketchRect
        seedKey={`p10/map/addr2/${x}`}
        x={x + ADDRESS_B.x}
        y={ADDRESS_A.y}
        w={ADDRESS_B.w}
        h={ADDRESS_A.h}
        rounded
        stroke={on ? accent : stroke}
        strokeWidth={on ? 2.8 : 1.6}
        fill={on ? accent : undefined}
      />
      <Label x={x + ADDRESS_B.x + ADDRESS_B.w / 2} y={ADDRESS_A.y + ADDRESS_A.h / 2 + secondDy} size={16} weight={600} fill={on ? accent : INK}>
        {second}
      </Label>
    </g>
  );

  const down = (key: string, x: number, y1: number, y2: number, on: boolean) => (
    <SketchArrow seedKey={`p10/map/${key}`} x1={x} y1={y1} x2={x} y2={y2} stroke={on ? accent : MUTED} strokeWidth={on ? 2.4 : 1.6} />
  );

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="controller กับ gateway วางข้างกัน: path กับ namespace, class ที่มี decorator, controllers กับ providers">
      <Label x={LEFT + W / 2} y={24} size={17} weight={600} fill={MUTED}>HTTP</Label>
      <Label x={RIGHT + W / 2} y={24} size={17} weight={600} fill={primary}>Socket.IO</Label>

      {address(LEFT, neutral, focus === 'address', '/lesson01', '/hello')}
      {address(RIGHT, primary, focus === 'address', '/lesson10', 'ชื่อ event', 7)}

      {down('a1', LEFT + W / 2, ADDRESS_A.y + ADDRESS_A.h, ROW2.y, focus === 'gateway')}
      {down('a2', RIGHT + W / 2, ADDRESS_A.y + ADDRESS_A.h, ROW2.y, focus === 'gateway')}

      <g opacity={dim('gateway')}>
        {box({ key: 'r2l', x: LEFT, y: ROW2.y, w: W, h: ROW2.h, stroke: neutral, on: focus === 'gateway', lines: ['@Controller', 'Lesson01Controller'] })}
        {box({ key: 'r2r', x: RIGHT, y: ROW2.y, w: W, h: ROW2.h, stroke: primary, on: focus === 'gateway', lines: ['@WebSocketGateway', 'Lesson10Gateway'], wrong: broken, faded: broken })}
      </g>

      {down('b1', LEFT + W / 2, ROW2.y + ROW2.h, ROW3.y, focus === 'providers')}
      {down('b2', RIGHT + W / 2, ROW2.y + ROW2.h, ROW3.y, focus === 'providers')}

      <g opacity={dim('providers')}>
        {box({ key: 'r3l', x: LEFT, y: ROW3.y, w: W, h: ROW3.h, stroke: neutral, on: focus === 'providers', lines: ['@Module', 'controllers'] })}
        {box({ key: 'r3r', x: RIGHT, y: ROW3.y, w: W, h: ROW3.h, stroke: primary, on: focus === 'providers', lines: ['@Module', broken ? 'providers: []' : 'providers'], wrong: broken })}
      </g>

      {broken ? <Label x={RIGHT + W / 2} y={308} size={16} weight={600} fill={danger}>ไม่ได้ใส่ gateway</Label> : null}
    </svg>
  );
}
