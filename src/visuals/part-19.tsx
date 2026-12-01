import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="middle"
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono)' : undefined}
    >
      {children}
    </text>
  );
}

/**
 * เส้นเวลาของการต่อหนึ่งครั้งหลังสายหลุด อ่านซ้าย → ขวา มีสองแถว:
 *   แถวบน "สาย": ต่อติด → หลุด → รอ → ลอง → รอนานขึ้น → ต่อติดอีกครั้ง
 *   แถวล่าง "id": id ของสายแต่ละช่วง — สายใหม่ได้ id ใหม่
 *   focus="wait" = เน้นช่วงรอและลอง (แถว id จาง) · focus="id" = เน้นว่า id เปลี่ยน (แถวบนจาง)
 */
export function RetryLine(props: { focus?: 'wait' | 'id' }) {
  const { focus } = props;
  const success = roleColour('success');
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const waiting = focus === 'wait';
  const newId = focus === 'id';
  return (
    <svg viewBox="0 0 460 215" className="rs-figure" role="img" aria-label="สายหลุด client รอนานขึ้นแล้วลองต่อเองจนติด และได้ id ใหม่">
      <Label x={446} y={22} anchor="end" size={16} fill={MUTED}>เวลา →</Label>

      <g opacity={newId ? 0.4 : 1}>
        <Label x={16} y={96} anchor="start" size={17} fill={MUTED} weight={600}>สาย</Label>

        <SketchLine seedKey="p19/retry/on" x1={76} y1={96} x2={186} y2={96} stroke={success} strokeWidth={4} />
        <Label x={131} y={68} size={16} fill={success} weight={600}>ต่อติด</Label>

        <SketchLine seedKey="p19/retry/x1" x1={192} y1={90} x2={204} y2={102} stroke={danger} strokeWidth={3} />
        <SketchLine seedKey="p19/retry/x2" x1={204} y1={90} x2={192} y2={102} stroke={danger} strokeWidth={3} />
        <Label x={198} y={126} size={16} fill={danger} weight={600}>หลุด</Label>

        <SketchLine seedKey="p19/retry/wait1" x1={214} y1={96} x2={258} y2={96} stroke={danger} strokeWidth={2} dashed />
        <Label x={236} y={68} size={waiting ? 17 : 16} fill={danger} weight={waiting ? 600 : undefined}>รอ</Label>

        <SketchEllipse seedKey="p19/retry/try" cx={268} cy={96} w={16} h={16} stroke={accent} strokeWidth={2.4} fill={accent} />
        <Label x={268} y={126} size={16} fill={accent} weight={waiting ? 600 : undefined}>ลอง</Label>

        <SketchLine seedKey="p19/retry/wait2" x1={284} y1={96} x2={362} y2={96} stroke={danger} strokeWidth={2} dashed />
        <Label x={323} y={68} size={waiting ? 17 : 16} fill={danger} weight={waiting ? 600 : undefined}>รอนานขึ้น</Label>

        <SketchArrow seedKey="p19/retry/back" x1={370} y1={96} x2={440} y2={96} stroke={success} strokeWidth={3.4} />
        <Label x={405} y={68} size={16} fill={success} weight={600}>ต่อติด</Label>
      </g>

      <g opacity={waiting ? 0.4 : 1}>
        <Label x={16} y={172} anchor="start" size={16} fill={MUTED}>id</Label>
        <SketchRect seedKey="p19/retry/id/old" x={76} y={150} w={110} h={44} rounded stroke={secondary} strokeWidth={1.8} />
        <Label x={131} y={172} size={16} fill={secondary}>id เก่า</Label>
        <SketchRect
          seedKey="p19/retry/id/new"
          x={366}
          y={150}
          w={80}
          h={44}
          rounded
          stroke={success}
          strokeWidth={newId ? 3 : 1.8}
          fill={newId ? success : undefined}
        />
        <Label x={406} y={172} size={16} fill={success} weight={newId ? 600 : undefined}>id ใหม่</Label>
      </g>
    </svg>
  );
}

/**
 * สองชั้นของ client: socket (connect, disconnect) อยู่บน และ manager คือ socket.io ที่ถือสายจริง
 * event ของการต่อใหม่ (reconnect_attempt) เกิดที่ manager จึงมาถึง socket ไม่ได้
 *   highlight = เน้นกล่อง manager (สไลด์กำลังพูดถึงชั้นนี้)
 */
export function Manager(props: { highlight?: boolean }) {
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const lit = Boolean(props.highlight);
  return (
    <svg viewBox="0 0 460 300" className="rs-figure" role="img" aria-label="socket อยู่บน manager (socket.io): event ของการต่อใหม่มาที่ manager">
      <SketchRect seedKey="p19/manager/socket" x={30} y={24} w={400} h={106} rounded stroke={secondary} strokeWidth={1.8} />
      <Label x={44} y={46} anchor="start" size={17} weight={600} fill={secondary}>socket</Label>
      <SketchRect seedKey="p19/manager/connect" x={46} y={66} w={166} h={44} rounded stroke={secondary} strokeWidth={1.4} />
      <Label x={129} y={88} size={16} mono>connect</Label>
      <SketchRect seedKey="p19/manager/disconnect" x={226} y={66} w={188} h={44} rounded stroke={secondary} strokeWidth={1.4} />
      <Label x={320} y={88} size={16} mono>disconnect</Label>

      <SketchLine seedKey="p19/manager/link" x1={230} y1={130} x2={230} y2={176} stroke={MUTED} strokeWidth={2} />
      <Label x={244} y={153} anchor="start" size={16} fill={MUTED}>ตัวถือสาย</Label>

      <SketchRect
        seedKey="p19/manager/io"
        x={30}
        y={176}
        w={400}
        h={110}
        rounded
        stroke={lit ? accent : secondary}
        strokeWidth={lit ? 2.8 : 1.8}
      />
      <Label x={44} y={198} anchor="start" size={17} weight={600} fill={secondary}>socket.io (manager)</Label>
      <SketchRect seedKey="p19/manager/attempt" x={46} y={218} w={368} h={44} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <Label x={230} y={240} size={16} mono weight={600} fill={accent}>'reconnect_attempt'</Label>
    </svg>
  );
}

/**
 * เทียบก่อนหลุดกับหลังต่อใหม่: id เปลี่ยน และสิ่งที่เก็บไว้ใต้ id เก่าไม่ได้ตามมา
 * แถวบน = ก่อนหลุด (มี id เก่าและข้อมูลใต้ id นั้น) · แถวล่าง = หลังต่อใหม่ (id ใหม่ ข้อมูลยังไม่มี)
 */
export function OldKey() {
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 200" className="rs-figure" role="img" aria-label="ก่อนหลุดมีข้อมูลใต้ id เก่า หลังต่อใหม่ได้ id ใหม่และข้อมูลใต้ id ยังไม่มี">
      <Label x={16} y={45} anchor="start" size={16} weight={600} fill={secondary}>ก่อนหลุด</Label>
      <SketchRect seedKey="p19/key/idA" x={118} y={22} w={140} h={46} rounded stroke={accent} strokeWidth={2.2} />
      <Label x={188} y={45} size={17} mono fill={accent}>{'id "x7K…"'}</Label>
      <SketchRect seedKey="p19/key/dataA" x={274} y={22} w={174} h={46} rounded stroke={secondary} strokeWidth={1.8} />
      <Label x={361} y={45} size={16}>ข้อมูลใต้ id นี้</Label>

      <SketchArrow seedKey="p19/key/again" x1={188} y1={76} x2={188} y2={112} stroke={accent} strokeWidth={2.4} />
      <Label x={202} y={94} anchor="start" size={16} fill={accent} weight={600}>ต่อใหม่</Label>

      <Label x={16} y={143} anchor="start" size={16} weight={600} fill={secondary}>หลังต่อใหม่</Label>
      <SketchRect seedKey="p19/key/idB" x={118} y={120} w={140} h={46} rounded stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={188} y={143} size={17} mono fill={success} weight={600}>{'id "m2Q…"'}</Label>
      <SketchRect seedKey="p19/key/dataB" x={274} y={120} w={174} h={46} rounded dashed stroke={danger} strokeWidth={2} />
      <Label x={361} y={143} size={16} fill={danger}>ไม่มี</Label>
    </svg>
  );
}
