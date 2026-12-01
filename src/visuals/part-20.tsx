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
 * socket ตัวเดียวใน store ข้าม render:
 * แถวบน = รอบ render ของ component · ตรงกลาง = store ที่เก็บ socket · แถวล่าง = เส้นเวลาสองจังหวะ
 *   focus="renders" = เน้นว่ารอบ render หลายรอบอ่าน socket ตัวเดียวกันจาก store
 *   focus="moments" = เน้นสองจังหวะบนเส้นเวลา: สร้าง (ยังไม่ต่อ) แล้วจึงต่อ
 *   mode="naive"    = ผิด: สร้าง io() ใน body ทุกรอบ render จึงได้ socket ใหม่ทุกครั้ง
 */
export function SocketLifetime(props: { focus?: 'renders' | 'moments'; mode?: 'store' | 'naive' }) {
  const { focus, mode = 'store' } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const xs: [number, number, number] = [16, 166, 316];
  const w = 128;
  const rendersLit = focus === 'renders';
  const momentsLit = focus === 'moments';

  const renders = (opacity: number) => (
    <g opacity={opacity}>
      {xs.map((x, i) => (
        <g key={x}>
          <SketchRect
            seedKey={`p20/life/render/${i}`}
            x={x}
            y={16}
            w={w}
            h={52}
            rounded
            stroke={rendersLit ? accent : browser}
            strokeWidth={rendersLit ? 3 : 1.8}
            fill={rendersLit ? accent : undefined}
          />
          <Label x={x + w / 2} y={42} size={17} weight={600}>{`render ${i + 1}`}</Label>
        </g>
      ))}
      <SketchArrow seedKey="p20/life/next/0" x1={xs[0] + w + 2} y1={42} x2={xs[1] - 2} y2={42} stroke={MUTED} strokeWidth={1.4} />
      <SketchArrow seedKey="p20/life/next/1" x1={xs[1] + w + 2} y1={42} x2={xs[2] - 2} y2={42} stroke={MUTED} strokeWidth={1.4} />
    </g>
  );

  if (mode === 'naive') {
    return (
      <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สร้าง io() ใน body: ทุก render ได้ socket ใหม่และต่อเพิ่มอีกสาย">
        {renders(1)}
        {xs.map((x, i) => (
          <g key={x}>
            <SketchArrow seedKey={`p20/naive/down/${i}`} x1={x + w / 2} y1={70} x2={x + w / 2} y2={104} stroke={danger} strokeWidth={2} />
            <SketchRect seedKey={`p20/naive/io/${i}`} x={x + 14} y={108} w={w - 28} h={44} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
            <Label x={x + w / 2} y={130} size={16} weight={600}>{`io() ${i + 1}`}</Label>
            <SketchLine seedKey={`p20/naive/wire/${i}`} x1={x + w / 2} y1={154} x2={200 + i * 30} y2={252} stroke={danger} strokeWidth={2.2} />
          </g>
        ))}
        <Label x={420} y={216} size={17} fill={danger} weight={600}>3 สาย</Label>
        <SketchRect seedKey="p20/naive/server" x={120} y={256} w={220} h={56} rounded stroke={server} strokeWidth={1.8} />
        <Label x={230} y={284} size={17} weight={600}>server /lesson20</Label>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="render หลายรอบอ่าน socket ตัวเดียวจาก store: สร้างไว้ก่อน ยังไม่ต่อ แล้วค่อยสั่งต่อ">
      {renders(momentsLit ? 0.4 : 1)}

      {/* ทุก render อ่าน socket ตัวเดียวกันจาก store */}
      <g opacity={momentsLit ? 0.4 : 1}>
        <SketchArrow seedKey="p20/life/in/0" x1={80} y1={70} x2={122} y2={94} stroke={rendersLit ? accent : MUTED} strokeWidth={rendersLit ? 2.4 : 1.6} />
        <SketchArrow seedKey="p20/life/in/1" x1={230} y1={70} x2={230} y2={94} stroke={rendersLit ? accent : MUTED} strokeWidth={rendersLit ? 2.4 : 1.6} />
        <SketchArrow seedKey="p20/life/in/2" x1={380} y1={70} x2={338} y2={94} stroke={rendersLit ? accent : MUTED} strokeWidth={rendersLit ? 2.4 : 1.6} />
      </g>

      {/* store ที่เก็บ socket ตัวเดียว */}
      <SketchRect seedKey="p20/life/store" x={110} y={98} w={240} h={88} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={122} y={116} size={16} fill={MUTED} anchor="start" weight={600}>store</Label>
      <SketchRect seedKey="p20/life/socket" x={140} y={128} w={180} h={46} rounded stroke={accent} strokeWidth={momentsLit ? 3 : 2} fill={accent} />
      <Label x={230} y={151} size={17} weight={600}>socket</Label>

      {/* เส้นเวลาสองจังหวะ: สร้าง (ยังไม่ต่อ) → ต่อ */}
      <g opacity={rendersLit ? 0.4 : 1}>
        <SketchArrow seedKey="p20/life/axis" x1={22} y1={262} x2={446} y2={262} stroke={neutral} strokeWidth={1.4} />
        <SketchLine seedKey="p20/life/wait" x1={140} y1={262} x2={320} y2={262} stroke={accent} strokeWidth={4} dashed />
        <SketchLine seedKey="p20/life/live" x1={320} y1={262} x2={436} y2={262} stroke={success} strokeWidth={4} />
        <SketchEllipse seedKey="p20/life/m1" cx={140} cy={262} w={18} h={18} stroke={accent} strokeWidth={2.6} fill={accent} />
        <SketchEllipse seedKey="p20/life/m2" cx={320} cy={262} w={18} h={18} stroke={success} strokeWidth={2.6} fill={success} />
        <Label x={140} y={230} size={17} weight={600} fill={momentsLit ? accent : INK}>สร้าง</Label>
        <Label x={140} y={294} size={16} fill={MUTED}>ยังไม่ต่อ</Label>
        <Label x={320} y={230} size={17} weight={600} fill={momentsLit ? success : INK}>ต่อ</Label>
        <Label x={320} y={294} size={16} fill={MUTED}>connect()</Label>
        <Label x={446} y={230} size={16} fill={MUTED} anchor="end">เวลา</Label>
      </g>
    </svg>
  );
}
