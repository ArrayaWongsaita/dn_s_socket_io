import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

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
 * ใบตรวจ: ข้อมูลที่มาถึง `{ name: 5 }` ถูกตรวจกับ schema NameSchema ซึ่งมีกฎของ property name
 *   ไม่ส่ง props  = ภาพเต็ม: object → schema (property + กฎ) → ผลตรวจ ✗ name ไม่ผ่าน (สไลด์แบ่งหัวข้อ)
 *   focus="rule"  = ตามค่า 5 ไปถึงกฎ: ช่องกฎกับผลตรวจถูกเน้น (สไลด์ know)
 *   mode="type"   = ผิด: ไม่มี schema เหลือแต่ type ที่หายตอนรัน กฎว่าง ข้อมูลผิดจึงผ่าน
 */
export function Checklist(props: { focus?: 'rule'; mode?: 'type' }) {
  const tracing = props.focus === 'rule';
  const typed = props.mode === 'type';
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const server = roleColour('primary');
  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        typed
          ? 'ข้อมูล { name: 5 } ไม่ได้ตรวจกับ schema ใดเลย จึงผ่านทั้งที่ผิด'
          : 'ข้อมูล { name: 5 } ถูกตรวจกับ NameSchema ที่มีกฎของ property name แล้วได้ผลว่าผิดกฎ'
      }
    >
      <Label x={12} y={86} anchor="start" weight={tracing ? 600 : undefined}>ข้อมูลที่มาถึง</Label>
      <SketchRect
        seedKey="p30/card/data"
        x={12}
        y={102}
        w={132}
        h={88}
        rounded
        stroke={typed ? danger : accent}
        strokeWidth={tracing || typed ? 2.8 : 1.8}
        fill={tracing ? accent : undefined}
      />
      <Label x={78} y={146} size={17} weight={600}>{'{ name: 5 }'}</Label>

      <SketchArrow seedKey="p30/card/check" x1={150} y1={146} x2={196} y2={146} stroke={accent} strokeWidth={2.4} />
      <Label x={173} y={124} fill={accent}>ตรวจ</Label>

      <SketchRect seedKey="p30/card/class" x={200} y={58} w={248} h={150} rounded stroke={server} strokeWidth={1.8} />
      <Label x={212} y={84} anchor="start" fill={server} weight={600}>NameSchema</Label>
      <SketchLine seedKey="p30/card/rule-top" x1={212} y1={100} x2={436} y2={100} stroke={MUTED} strokeWidth={1.4} dashed />

      <Label x={212} y={120} anchor="start" fill={MUTED}>property</Label>
      <Label x={298} y={120} anchor="start" fill={MUTED}>กฎ</Label>

      <SketchRect seedKey="p30/card/name" x={208} y={134} w={72} h={52} stroke={MUTED} strokeWidth={1.4} />
      <Label x={244} y={160}>name</Label>

      <SketchRect
        seedKey="p30/card/rule"
        x={286}
        y={134}
        w={154}
        h={52}
        stroke={typed ? danger : tracing ? accent : MUTED}
        strokeWidth={typed || tracing ? 2.8 : 1.4}
        fill={tracing ? accent : undefined}
        dashed={typed}
      />
      <Label x={363} y={160} fill={typed ? danger : INK} weight={tracing || typed ? 600 : undefined}>
        {typed ? 'ไม่มี schema' : 'z.string()'}
      </Label>

      <SketchArrow
        seedKey="p30/card/result"
        x1={324}
        y1={208}
        x2={324}
        y2={232}
        stroke={typed || tracing ? danger : MUTED}
        strokeWidth={2}
      />
      <SketchRect
        seedKey="p30/card/verdict"
        x={228}
        y={236}
        w={192}
        h={52}
        rounded
        stroke={danger}
        strokeWidth={tracing || typed ? 2.6 : 1.6}
        fill={tracing || typed ? danger : undefined}
      />
      <Label x={324} y={262} fill={tracing || typed ? INK : danger} weight={600}>
        {typed ? '✓ ผ่าน (ทั้งที่ผิด)' : '✗ name ไม่ผ่าน'}
      </Label>
    </svg>
  );
}
