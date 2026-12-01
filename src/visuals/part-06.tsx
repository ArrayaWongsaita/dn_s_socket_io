import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * object กับ string ตอนส่งลง send: object กลายเป็น [object Object] (ผิด) ·
 * JSON.stringify ได้ string ที่พาข้อมูลไปครบ (ถูก) คอลัมน์ขวาคือสิ่งที่ขึ้นสายไป
 *   ไม่ส่ง prop = ภาพเต็มของหัวข้อ
 *   focus 'object' = แถวบนเด่น · focus 'stringify' = แถวล่างเด่น (อีกแถวจางลง)
 */
export function OnWire(props: { focus?: 'object' | 'stringify' }) {
  const { focus } = props;
  const danger = roleColour('danger');
  const success = roleColour('success');
  const dim = (row: 'object' | 'stringify') => (focus && focus !== row ? 0.3 : 1);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="object กับ string ที่ขึ้นสายไปหา server">
      <Label x={100} y={44} fill={MUTED}>สิ่งที่ส่ง</Label>
      <Label x={355} y={44} fill={success} weight={600}>บนสาย</Label>
      <SketchRect seedKey="p6/onwire/band" x={262} y={76} w={186} h={212} rounded stroke={success} strokeWidth={1.8} fill={success} />
      <g opacity={dim('object')}>
        <SketchRect seedKey="p6/onwire/object" x={12} y={76} w={176} h={92} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
        <Label x={100} y={106} size={17} weight={600}>{'{ type, text }'}</Label>
        <Label x={100} y={142} fill={danger}>object</Label>
        <SketchArrow seedKey="p6/onwire/object-arrow" x1={196} y1={122} x2={254} y2={122} stroke={danger} strokeWidth={2.2} />
        <Label x={355} y={122} fill={danger} weight={600}>[object Object]</Label>
      </g>
      <g opacity={dim('stringify')}>
        <SketchRect seedKey="p6/onwire/stringify" x={12} y={196} w={176} h={92} rounded stroke={success} strokeWidth={2.4} fill={success} />
        <Label x={100} y={226} weight={600}>JSON.stringify</Label>
        <Label x={100} y={258}>{'({ type, text })'}</Label>
        <SketchArrow seedKey="p6/onwire/stringify-arrow" x1={196} y1={242} x2={254} y2={242} stroke={success} strokeWidth={2.4} />
        <Label x={355} y={232} fill={success} weight={600}>{'{"type":"chat",'}</Label>
        <Label x={355} y={258} fill={success} weight={600}>{'"text":"สวัสดี"}'}</Label>
      </g>
    </svg>
  );
}

/**
 * string ที่ได้มากลายเป็น object ด้วย JSON.parse และฟิลด์ type บอกว่าข้อความเป็นชนิดไหน
 *   focus 'parse' = ลูกศรแปลงเด่น ฟิลด์ type ยังจาง
 *   focus 'type' = แถว type เด่น
 *   focus 'broken' = string ที่ไม่ใช่ JSON: parse ไม่ผ่าน ได้ SyntaxError ไม่ได้ object
 */
export function Typed(props: { focus?: 'parse' | 'type' | 'broken' }) {
  const { focus } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const broken = focus === 'broken';
  const typeOn = focus === 'type';
  const arrow = broken ? danger : accent;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="JSON.parse แปลง string เป็น object พร้อมฟิลด์ type">
      <SketchRect seedKey="p6/typed/string" x={160} y={20} w={188} h={78} rounded stroke={arrow} strokeWidth={2} fill={arrow} />
      {broken ? (
        <Label x={254} y={59} size={18} weight={600} fill={danger}>"hi"</Label>
      ) : (
        <>
          <Label x={254} y={46} weight={600}>{'{"type":"chat",'}</Label>
          <Label x={254} y={74} weight={600}>{'"text":"สวัสดี"}'}</Label>
        </>
      )}
      <SketchArrow seedKey="p6/typed/arrow" x1={254} y1={104} x2={254} y2={146} stroke={arrow} strokeWidth={2.4} />
      <Label x={272} y={125} fill={arrow} anchor="start" weight={600}>JSON.parse</Label>
      {broken ? (
        <SketchRect seedKey="p6/typed/error" x={104} y={150} w={300} h={124} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      ) : (
        <SketchRect seedKey="p6/typed/object" x={104} y={150} w={300} h={124} rounded stroke={primary} strokeWidth={2} />
      )}
      {broken ? (
        <Label x={254} y={212} size={18} weight={600} fill={danger}>SyntaxError</Label>
      ) : (
        <>
          <SketchRect seedKey="p6/typed/field-type" x={116} y={162} w={276} h={44} rounded stroke={typeOn ? accent : primary} strokeWidth={typeOn ? 2.6 : 1.6} fill={typeOn ? accent : undefined} />
          <Label x={254} y={184} size={17} fill={typeOn ? accent : focus === 'parse' ? MUTED : INK} weight={typeOn ? 600 : undefined}>{'type: "chat"'}</Label>
          <SketchRect seedKey="p6/typed/field-text" x={116} y={218} w={276} h={44} rounded stroke={primary} strokeWidth={1.6} />
          <Label x={254} y={240} size={17}>{'text: "สวัสดี"'}</Label>
          <Label x={254} y={296} fill={MUTED}>object</Label>
        </>
      )}
    </svg>
  );
}
