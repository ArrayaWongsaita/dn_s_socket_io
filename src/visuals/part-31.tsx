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
 * ด่านตรวจ: แท็บส่ง body → StandardSchemaValidationPipe (อ่านกฎจากการ์ด schema) → handler
 *   ไม่ส่ง mode      = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อและสรุป
 *   mode="trace"    = ตาม body ที่ผิดกฎ { a: 'x' }: ถูกกันที่ด่าน ไม่ถึง handler
 *   mode="untyped"  = ระวัง: @MessageBody ไม่ได้ฝาก schema ไว้ ด่านจึงไม่ตรวจ ข้อมูลถึง handler
 */
export function Checkpoint(props: { mode?: 'trace' | 'untyped' }) {
  const { mode } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const trace = mode === 'trace';
  const untyped = mode === 'untyped';
  const payload = trace || untyped;
  const pipeColour = untyped ? danger : trace ? accent : server;
  const handlerColour = untyped ? danger : server;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ข้อมูลจากแท็บผ่านด่าน StandardSchemaValidationPipe ก่อนถึง handler">
      <SketchRect seedKey="p31/cp/tab" x={14} y={56} w={104} h={136} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={payload ? 106 : 124} weight={600}>แท็บ</Label>
      {payload ? <Label x={66} y={146} fill={untyped ? danger : accent} weight={600}>{"{ a: 'x' }"}</Label> : null}

      <SketchArrow seedKey="p31/cp/emit" x1={122} y1={124} x2={154} y2={124} stroke={untyped ? danger : trace ? accent : INK} strokeWidth={trace || untyped ? 3 : 2} />

      <SketchRect
        seedKey="p31/cp/pipe"
        x={158}
        y={56}
        w={148}
        h={136}
        rounded
        stroke={pipeColour}
        strokeWidth={trace || untyped ? 3 : 1.8}
        fill={trace ? accent : undefined}
        dashed={untyped}
      />
      <Label x={232} y={92} size={14} weight={600}>StandardSchema</Label>
      <Label x={232} y={112} size={14} weight={600}>ValidationPipe</Label>
      <Label x={232} y={152} fill={untyped ? danger : INK} weight={trace || untyped ? 600 : undefined}>
        {untyped ? 'ไม่ตรวจ' : 'ตรวจตามกฎ'}
      </Label>

      <SketchArrow seedKey="p31/cp/pass" x1={310} y1={124} x2={338} y2={124} stroke={untyped ? danger : success} strokeWidth={untyped ? 3 : trace ? 1.8 : 2.2} />

      <g opacity={trace ? 0.35 : 1}>
        <SketchRect
          seedKey="p31/cp/handler"
          x={342}
          y={56}
          w={104}
          h={136}
          rounded
          stroke={handlerColour}
          strokeWidth={untyped ? 3 : 1.8}
          fill={untyped ? danger : undefined}
        />
        <Label x={394} y={106} weight={600}>handler</Label>
        <Label x={394} y={146} fill={untyped ? danger : INK} weight={untyped ? 600 : undefined}>
          {untyped ? "ได้ 'x1'" : 'a + b'}
        </Label>
      </g>

      <SketchLine seedKey="p31/cp/dto-link" x1={232} y1={192} x2={232} y2={228} stroke={untyped ? danger : MUTED} strokeWidth={untyped ? 2.4 : 1.4} dashed />
      <SketchRect seedKey="p31/cp/dto" x={158} y={228} w={148} h={58} rounded stroke={untyped ? danger : INK} strokeWidth={untyped ? 3 : 1.6} dashed={untyped} />
      <Label x={232} y={257} weight={600} fill={untyped ? danger : INK}>{untyped ? 'ไม่เห็น schema' : 'กฎใน schema'}</Label>

      <g opacity={untyped ? 0.35 : 1}>
        <SketchArrow seedKey="p31/cp/stop" x1={154} y1={172} x2={122} y2={172} stroke={danger} strokeWidth={trace ? 3 : 2} />
        <Label x={66} y={212} fill={danger} weight={trace ? 600 : undefined}>ไม่ถึง handler</Label>
      </g>
    </svg>
  );
}
