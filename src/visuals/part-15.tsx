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
 * gateway กับสมุดรายชื่อ: แต่ละแท็บที่ต่อเข้ามาเป็นสายใหม่ มี id ของตัวเอง
 * ทุกสายผ่าน method handleConnection ซึ่งเขียน id ลงสมุด
 *   focus="arrive" = ตามแท็บ 1 เข้าไปถึง handleConnection แล้วลงสมุด (แท็บ 2 และช่องอื่นจาง)
 *   focus="id"     = เน้นรหัสบนแท็บกับรหัสในสมุด (id เดียวกัน)
 */
export function GuestList(props: { focus?: 'arrive' | 'id' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const arrive = focus === 'arrive';
  const idLit = focus === 'id';
  /** แสดงเต็มเมื่อเป็นส่วนที่สไลด์พูดถึง (หรือไม่มี focus) ที่เหลือจางลง */
  const on = (shown: boolean) => (focus && !shown ? 0.35 : 1);

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="gateway กับสมุดรายชื่อ: แต่ละแท็บที่ต่อเข้ามาได้ id ของตัวเอง และ handleConnection เขียน id ลงสมุด">
      <g opacity={on(arrive || idLit)}>
        <SketchRect
          seedKey="p15/list/tab1"
          x={12}
          y={64}
          w={110}
          h={84}
          rounded
          stroke={browser}
          strokeWidth={arrive ? 2.8 : 1.8}
          fill={arrive ? browser : undefined}
        />
        <Label x={67} y={90} weight={600}>แท็บ 1</Label>
        <SketchRect
          seedKey="p15/list/tab1id"
          x={24}
          y={104}
          w={86}
          h={28}
          rounded
          stroke={accent}
          strokeWidth={arrive || idLit ? 2.4 : 1.4}
          fill={idLit ? accent : undefined}
        />
        <Label x={67} y={118} size={16} fill={accent} weight={arrive || idLit ? 600 : undefined}>"x7K…"</Label>
      </g>

      <g opacity={on(idLit)}>
        <SketchRect seedKey="p15/list/tab2" x={12} y={182} w={110} h={84} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={67} y={208} weight={600}>แท็บ 2</Label>
        <SketchRect
          seedKey="p15/list/tab2id"
          x={24}
          y={222}
          w={86}
          h={28}
          rounded
          stroke={accent}
          strokeWidth={idLit ? 2.4 : 1.4}
          fill={idLit ? accent : undefined}
        />
        <Label x={67} y={236} size={16} fill={accent} weight={idLit ? 600 : undefined}>"m2Q…"</Label>
      </g>

      <SketchRect seedKey="p15/list/gateway" x={150} y={22} w={298} h={284} rounded stroke={server} strokeWidth={1.8} />
      <Label x={299} y={46} weight={600} fill={server}>gateway</Label>

      <g opacity={on(arrive)}>
        <SketchRect
          seedKey="p15/list/conn"
          x={166}
          y={64}
          w={266}
          h={44}
          rounded
          stroke={arrive ? accent : server}
          strokeWidth={arrive ? 3 : 1.4}
          fill={arrive ? accent : undefined}
        />
        <Label x={299} y={86} size={16} weight={600} fill={arrive ? accent : INK}>handleConnection</Label>
      </g>

      <g opacity={on(arrive)}>
        <SketchArrow seedKey="p15/list/in1" x1={126} y1={96} x2={162} y2={80} stroke={arrive ? accent : MUTED} strokeWidth={arrive ? 2.8 : 1.6} />
      </g>
      <g opacity={on(false)}>
        <SketchArrow seedKey="p15/list/in2" x1={126} y1={214} x2={162} y2={100} stroke={MUTED} strokeWidth={1.6} />
      </g>

      <g opacity={on(arrive)}>
        <SketchArrow seedKey="p15/list/write" x1={299} y1={110} x2={299} y2={136} stroke={arrive ? accent : MUTED} strokeWidth={arrive ? 2.8 : 1.6} />
        <Label x={310} y={124} size={16} fill={arrive ? accent : MUTED} anchor="start">เขียน id</Label>
      </g>

      <SketchRect seedKey="p15/list/guest" x={166} y={138} w={266} h={140} rounded stroke={server} strokeWidth={1.4} />
      <Label x={299} y={158} size={16} weight={600}>รายชื่อ (ids)</Label>
      <SketchLine seedKey="p15/list/rule" x1={178} y1={172} x2={420} y2={172} stroke={MUTED} strokeWidth={1.2} />

      <g opacity={on(arrive || idLit)}>
        <SketchRect
          seedKey="p15/list/id1"
          x={182}
          y={184}
          w={140}
          h={34}
          rounded
          stroke={accent}
          strokeWidth={arrive || idLit ? 2.4 : 1.4}
          fill={idLit || arrive ? accent : undefined}
        />
        <Label x={252} y={201} size={16} fill={accent} weight={arrive || idLit ? 600 : undefined}>"x7K…"</Label>
      </g>

      <g opacity={on(idLit)}>
        <SketchRect
          seedKey="p15/list/id2"
          x={182}
          y={226}
          w={140}
          h={34}
          rounded
          stroke={accent}
          strokeWidth={idLit ? 2.4 : 1.4}
          fill={idLit ? accent : undefined}
        />
        <Label x={252} y={243} size={16} fill={accent} weight={idLit ? 600 : undefined}>"m2Q…"</Label>
      </g>
    </svg>
  );
}

/**
 * ผู้ใช้คนเดิม ต่อใหม่ก็ได้สายใหม่ และ id ใหม่: id จึงเป็นของสาย ไม่ใช่ของคน
 * สายเก่า (จางกว่า) กับสายใหม่มี id คนละตัว
 */
export function SameUserTwoIds() {
  const browser = roleColour('secondary');
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ผู้ใช้คนเดิม ต่อใหม่ได้สายใหม่และ id ใหม่">
      <SketchRect seedKey="p15/re/user" x={14} y={118} w={132} h={84} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={80} y={160} size={17} weight={600}>ผู้ใช้คนเดิม</Label>

      <Label x={272} y={60} size={16} fill={danger} weight={600}>สายเก่า</Label>
      <SketchRect seedKey="p15/re/old" x={200} y={78} w={150} h={44} rounded dashed stroke={danger} strokeWidth={2} />
      <Label x={275} y={100} size={17} fill={danger}>"x7K…"</Label>

      <Label x={272} y={196} size={16} fill={success} weight={600}>สายใหม่</Label>
      <SketchRect seedKey="p15/re/new" x={200} y={212} w={150} h={44} rounded stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={275} y={234} size={17} fill={success} weight={600}>"m2Q…"</Label>

      <SketchArrow seedKey="p15/re/a-old" x1={150} y1={150} x2={196} y2={112} stroke={danger} strokeWidth={1.8} dashed />
      <SketchArrow seedKey="p15/re/a-new" x1={150} y1={170} x2={196} y2={226} stroke={success} strokeWidth={2.4} />
    </svg>
  );
}
