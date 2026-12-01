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
 * หูของ client: on ผูก function ไว้กับชื่อ event หนึ่งชื่อ server ส่ง event ที่ชื่อตรงกันมา
 * หูข้างนั้นจึงได้ยิน แล้ว function ถูกเรียกพร้อมข้อมูลที่มากับ event
 *   mode="wait"   = เน้นหูที่รอชื่อนั้นอยู่ ยังไม่มี event มา
 *   mode="arrive" = เน้น event ที่มาถึงพร้อมข้อมูล และ function ที่ถูกเรียกด้วยข้อมูลนั้น
 *   ไม่ส่ง mode     = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อและสรุป
 */
export function EarWait(props: { mode?: 'wait' | 'arrive' }) {
  const { mode } = props;
  const server = roleColour('primary');
  const client = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const waiting = mode === 'wait';
  const arriving = mode === 'arrive';
  return (
    <svg
      viewBox="0 0 460 290"
      className="rs-figure"
      role="img"
      aria-label="server ส่ง event ชื่อ welcome พร้อมข้อมูล มาให้หูของ client ที่ผูกชื่อนั้นไว้ แล้ว function ถูกเรียกด้วยข้อมูลนั้น"
    >
      <SketchRect seedKey="p26/ear/server" x={12} y={60} w={120} h={140} rounded stroke={server} strokeWidth={1.8} />
      <Label x={72} y={130} weight={600} fill={server}>server</Label>

      <SketchArrow seedKey="p26/ear/event" x1={136} y1={126} x2={292} y2={126} stroke={accent} strokeWidth={arriving ? 3.4 : 2.4} />
      <Label x={214} y={98} size={16} fill={accent} weight={600}>welcome</Label>
      <Label x={214} y={156} size={16} fill={accent} weight={arriving ? 600 : undefined}>{"'ยินดีต้อนรับ'"}</Label>

      <SketchRect seedKey="p26/ear/client" x={272} y={44} w={176} h={224} rounded stroke={client} strokeWidth={1.8} />
      <Label x={360} y={68} size={16} fill={client} weight={600}>client</Label>

      <SketchRect
        seedKey="p26/ear/ear"
        x={298}
        y={100}
        w={124}
        h={52}
        rounded
        stroke={accent}
        strokeWidth={waiting ? 3.2 : 2.4}
        fill={waiting ? accent : undefined}
      />
      <Label x={360} y={126} size={16} weight={waiting ? 600 : undefined}>{"'welcome'"}</Label>

      <SketchLine
        seedKey="p26/ear/link"
        x1={360}
        y1={152}
        x2={360}
        y2={184}
        stroke={arriving ? success : MUTED}
        strokeWidth={2.4}
        dashed={waiting}
      />

      <SketchRect
        seedKey="p26/ear/handler"
        x={298}
        y={184}
        w={124}
        h={52}
        rounded
        stroke={arriving ? success : accent}
        strokeWidth={arriving ? 3 : 2}
        fill={arriving ? success : undefined}
      />
      <Label x={360} y={210} size={16} weight={arriving ? 600 : undefined}>{"(data) => …"}</Label>
    </svg>
  );
}

/**
 * ลำดับของ on กับ connect: หูต้องถูกผูกไว้ก่อนสั่ง connect
 *   แถวบน = ถูก: io() → on(...) → connect() หูรออยู่แล้ว event จึงไม่หลุด
 *   แถวล่าง = ผิด: io() → connect() → on(...) welcome มาถึงในช่องว่างก่อนหูจะถูกผูก
 */
export function OnOrder() {
  const client = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <svg viewBox="0 0 460 270" className="rs-figure" role="img" aria-label="วาง on ก่อน connect หูรออยู่แล้ว กับวาง on หลัง connect ที่ event มาถึงก่อน">
      <SketchRect seedKey="p26/order/a1" x={16} y={40} w={64} h={52} rounded stroke={client} strokeWidth={1.8} />
      <Label x={48} y={66} size={16}>io()</Label>
      <SketchArrow seedKey="p26/order/a12" x1={80} y1={66} x2={104} y2={66} stroke={client} strokeWidth={2} />
      <SketchRect seedKey="p26/order/a2" x={104} y={40} w={104} h={52} rounded stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={156} y={66} size={16}>{"on(...)"}</Label>
      <SketchArrow seedKey="p26/order/a23" x1={208} y1={66} x2={232} y2={66} stroke={client} strokeWidth={2} />
      <SketchRect seedKey="p26/order/a3" x={232} y={40} w={112} h={52} rounded stroke={client} strokeWidth={1.8} />
      <Label x={288} y={66} size={16}>connect()</Label>
      <SketchLine seedKey="p26/order/tick/a" x1={382} y1={68} x2={390} y2={78} stroke={success} strokeWidth={3} />
      <SketchLine seedKey="p26/order/tick/b" x1={390} y1={78} x2={406} y2={54} stroke={success} strokeWidth={3} />

      <SketchRect seedKey="p26/order/b1" x={16} y={196} w={64} h={52} rounded stroke={client} strokeWidth={1.8} />
      <Label x={48} y={222} size={16}>io()</Label>
      <SketchArrow seedKey="p26/order/b12" x1={80} y1={222} x2={104} y2={222} stroke={client} strokeWidth={2} />
      <SketchRect seedKey="p26/order/b2" x={104} y={196} w={112} h={52} rounded stroke={client} strokeWidth={1.8} />
      <Label x={160} y={222} size={16}>connect()</Label>
      <SketchArrow seedKey="p26/order/b23" x1={216} y1={222} x2={252} y2={222} stroke={client} strokeWidth={2} dashed />
      <SketchRect seedKey="p26/order/b3" x={252} y={196} w={100} h={52} rounded dashed stroke={danger} strokeWidth={2.4} />
      <Label x={302} y={222} size={16}>{"on(...)"}</Label>
      <SketchLine seedKey="p26/order/cross/a" x1={380} y1={210} x2={404} y2={234} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey="p26/order/cross/b" x1={404} y1={210} x2={380} y2={234} stroke={danger} strokeWidth={3} />

      <SketchRect seedKey="p26/order/event" x={176} y={130} w={104} h={40} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <Label x={228} y={150} size={16} weight={600}>welcome</Label>
      <SketchArrow seedKey="p26/order/drop" x1={234} y1={172} x2={234} y2={192} stroke={danger} strokeWidth={2.4} dashed />
    </svg>
  );
}
