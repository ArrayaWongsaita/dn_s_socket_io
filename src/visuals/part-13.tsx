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

/** ที่ยืนของแต่ละก้าวบนเส้นเวลา: io() → กำลังต่อ → event connect → ได้ id */
const ROWS = [74, 130, 210, 266];
const SPINE = 46;
const BOX = { x: 316, w: 126 };

/**
 * เส้นเวลาของการต่อหนึ่งครั้ง อ่านจากบนลงล่าง:
 * 1 เรียก io(url) → 2 กำลังต่อ → 3 event connect → 4 ได้ id มาแล้ว
 * คอลัมน์ขวาคือค่า socket.id ในช่วงนั้น: ว่างอยู่จนถึง event connect แล้วจึงมีค่า
 *   focus="waiting" = ยังไม่ต่อติด (1-2) · "event" = ต่อติดแล้ว (3-4) · "id" = ก้าวที่ 4 · "early" = อ่าน id ที่ก้าวที่ 1 (ผิด)
 */
export function ConnectTimeline(props: { focus?: 'waiting' | 'event' | 'id' | 'early' }) {
  const { focus } = props;
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');

  const steps: { label: string; colour: string }[] = [
    { label: 'เรียก io(url)', colour: INK },
    { label: 'กำลังต่อ…', colour: MUTED },
    { label: 'event connect', colour: accent },
    { label: 'ได้ id มาแล้ว', colour: success },
  ];

  const litStep = (index: number) => {
    if (!focus) return true;
    if (focus === 'waiting') return index <= 1;
    if (focus === 'event') return index >= 2;
    if (focus === 'id') return index === 3;
    return index === 0;
  };
  const litId = (box: 'empty' | 'has') => {
    if (!focus) return true;
    if (focus === 'waiting' || focus === 'early') return box === 'empty';
    return box === 'has';
  };
  const strong = (box: 'empty' | 'has') => (focus === 'early' ? box === 'empty' : focus === 'event' || focus === 'id' ? box === 'has' : false);

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เส้นเวลาของการต่อ: เรียก io() กำลังต่อ event connect แล้ว socket.id จึงมีค่า">
      <SketchLine seedKey="p13/time/spine" x1={SPINE} y1={52} x2={SPINE} y2={288} stroke={neutral} strokeWidth={1.6} />

      <Label x={BOX.x + BOX.w / 2} y={22} size={16} fill={MUTED} weight={600}>socket.id</Label>

      <g opacity={litId('empty') ? 1 : 0.35}>
        <SketchRect
          seedKey="p13/time/empty"
          x={BOX.x}
          y={40}
          w={BOX.w}
          h={124}
          rounded
          stroke={danger}
          strokeWidth={strong('empty') ? 2.8 : 1.8}
          fill={danger}
        />
        <Label x={BOX.x + BOX.w / 2} y={102} size={17} fill={danger} weight={600}>undefined</Label>
      </g>

      <g opacity={litId('has') ? 1 : 0.35}>
        <SketchRect
          seedKey="p13/time/has"
          x={BOX.x}
          y={176}
          w={BOX.w}
          h={124}
          rounded
          stroke={success}
          strokeWidth={strong('has') ? 2.8 : 1.8}
          fill={strong('has') ? success : undefined}
        />
        <Label x={BOX.x + BOX.w / 2} y={238} size={17} fill={success} weight={600}>{'"n0sq…"'}</Label>
      </g>

      {steps.map((step, index) => {
        const row = ROWS[index]!;
        const on = litStep(index);
        return (
          <g key={step.label} opacity={on ? 1 : 0.35}>
            <SketchEllipse
              seedKey={`p13/time/mark/${index}`}
              cx={SPINE}
              cy={row}
              w={30}
              h={30}
              stroke={on && focus ? step.colour : neutral}
              strokeWidth={on && focus ? 2.6 : 1.6}
              fill={on && focus ? step.colour : undefined}
            />
            <Label x={SPINE} y={row} size={16} weight={600}>{String(index + 1)}</Label>
            <Label x={76} y={row} size={18} anchor="start" fill={step.colour} weight={on && focus ? 600 : undefined}>
              {step.label}
            </Label>
          </g>
        );
      })}

      {focus === 'early' ? (
        <SketchArrow seedKey="p13/time/read" x1={212} y1={74} x2={308} y2={74} stroke={danger} strokeWidth={2.4} />
      ) : null}
    </svg>
  );
}
