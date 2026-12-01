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

const EARS = [
  { event: 'announce', handler: 'h1' },
  { event: 'announce', handler: 'h2' },
  { event: 'connect', handler: 'h3' },
];
const EAR_TOP = [54, 130, 206];
const EAR_H = 68;
const EAR_X = 126;
const EAR_W = 104;

/**
 * socket ที่มีหู: หูหนึ่งข้างคือ listener หนึ่งตัว (event + function ที่เก็บไว้)
 *   mode "on"     = มีหูเพิ่มมาหนึ่งข้าง (ขาออกของ on วิ่งเข้าหา)
 *   mode "off"    = ถอดเฉพาะหูข้างที่ให้ function ไป หูอื่นที่ฟัง event เดียวกันยังอยู่
 *   mode "offAll" = ให้แค่ชื่อ event ถอดทุกหูของ event นั้น (สองข้างที่ชื่อ announce)
 *   ไม่ส่ง mode    = ภาพเปล่า ใช้บนสไลด์แบ่งหัวข้อ
 */
export function Ears(props: { mode?: 'on' | 'off' | 'offAll' }) {
  const { mode } = props;
  const socket = roleColour('secondary');
  const ear = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const touched = (index: number) => (mode === 'on' ? index === 1 : mode === 'off' ? index === 1 : mode === 'offAll' ? index < 2 : false);
  const going = mode === 'off' || mode === 'offAll';
  const middle = EAR_TOP[1] + EAR_H / 2;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="socket ที่มีหูสามข้าง แต่ละข้างคือ listener หนึ่งตัว">
      <SketchRect seedKey="p21/ears/socket" x={14} y={44} w={112} h={242} rounded stroke={socket} strokeWidth={2} />
      <Label x={70} y={165} weight={600}>socket</Label>

      {EARS.map((item, index) => {
        const top = EAR_TOP[index]!;
        const lit = touched(index);
        return (
          <g key={item.handler}>
            <SketchRect
              seedKey={`p21/ears/${index}`}
              x={EAR_X}
              y={top}
              w={EAR_W}
              h={EAR_H}
              rounded
              stroke={lit && going ? danger : ear}
              strokeWidth={lit ? 2.8 : 2}
              dashed={lit && going}
              fill={lit ? (going ? danger : ear) : undefined}
            />
            <Label x={EAR_X + EAR_W / 2} y={top + 19} size={16} weight={600}>
              {item.event}
            </Label>
            <Label x={EAR_X + EAR_W / 2} y={top + 49} size={16} fill={MUTED}>
              {item.handler}
            </Label>
          </g>
        );
      })}

      {mode === 'on' ? (
        <>
          <SketchArrow seedKey="p21/ears/on" x1={444} y1={middle} x2={234} y2={middle} stroke={success} strokeWidth={3} />
          <Label x={346} y={middle - 26} size={16} fill={success} weight={600}>on(event, handler)</Label>
        </>
      ) : null}

      {mode === 'off' ? (
        <>
          <SketchArrow seedKey="p21/ears/off" x1={234} y1={middle} x2={444} y2={middle} stroke={danger} strokeWidth={3} />
          <Label x={346} y={middle - 26} size={16} fill={danger} weight={600}>off(event, handler)</Label>
          <Label x={250} y={88} size={16} anchor="start" fill={MUTED}>ยังอยู่</Label>
        </>
      ) : null}

      {mode === 'offAll' ? (
        <>
          <SketchArrow seedKey="p21/ears/offAll/a" x1={234} y1={88} x2={444} y2={88} stroke={danger} strokeWidth={3} />
          <SketchArrow seedKey="p21/ears/offAll/b" x1={234} y1={middle} x2={444} y2={middle} stroke={danger} strokeWidth={3} />
          <Label x={346} y={126} size={16} fill={danger} weight={600}>off(event)</Label>
        </>
      ) : null}
    </svg>
  );
}

/**
 * function สองตัวที่หน้าตาเหมือนกันแต่เป็นคนละตัว: ตัวที่ on เก็บไว้ กับตัวใหม่ที่ส่งให้ off
 * off จับคู่ไม่ได้ จึงไม่มีหูข้างไหนถูกถอด
 */
export function HandlerMismatch() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="function ตัวที่ on เก็บไว้ กับ function ตัวใหม่ที่ส่งให้ off เป็นคนละตัวกัน">
      <Label x={111} y={26} size={16} fill={MUTED}>ที่ on เก็บไว้</Label>
      <Label x={349} y={26} size={16} fill={MUTED}>ที่ส่งให้ off</Label>

      <SketchRect seedKey="p21/miss/kept" x={14} y={48} w={194} h={84} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={111} y={90} size={26} weight={600}>h2</Label>

      <SketchRect seedKey="p21/miss/new" x={252} y={48} w={194} h={84} rounded dashed stroke={danger} strokeWidth={2.6} fill={danger} />
      <Label x={349} y={90} size={18} fill={danger} weight={600}>(text) =&gt; …</Label>

      <Label x={230} y={90} size={30} weight={600} fill={danger}>≠</Label>

      <SketchRect seedKey="p21/miss/stays" x={110} y={182} w={240} h={60} rounded dashed stroke={danger} />
      <Label x={230} y={212} size={18} weight={600} fill={danger}>listener ยังอยู่</Label>
    </svg>
  );
}
