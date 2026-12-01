import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * ด่านก่อนถึง gateway: แท็บส่ง token มากับสาย → ด่าน server.use ตัดสิน → ผ่านได้ไป gateway (ได้ event connect)
 * หรือไม่ผ่านแล้วกลับไปที่แท็บเป็น connect_error
 *   ไม่ส่ง mode      = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อและสรุป
 *   mode="pass"     = ตามสายที่ผ่านด่าน เข้า gateway แล้วได้ connect
 *   mode="reject"   = สายที่ไม่ผ่าน กลับไปเป็น connect_error ไม่ถึง gateway
 *   mode="stuck"    = ระวัง: ด่านไม่เรียก next() เลย สายค้างรอ ไม่มีอะไรออกมา
 */
export function GateQueue(props: { mode?: 'overview' | 'pass' | 'reject' | 'stuck' }) {
  const { mode = 'overview' } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const pass = mode === 'pass';
  const reject = mode === 'reject';
  const stuck = mode === 'stuck';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บส่ง token มาที่ด่าน server.use แล้วผ่านไป gateway หรือกลับไปที่แท็บเป็น connect_error">
      <SketchRect seedKey="p41/tab" x={18} y={104} w={88} h={132} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={170} size={18} fill={browser} weight={600}>แท็บ</Label>

      {/* สายที่ต่อเข้ามา พร้อม token ที่ client ส่งมา */}
      <SketchArrow seedKey="p41/in" x1={110} y1={170} x2={158} y2={170} stroke={accent} strokeWidth={pass || stuck || reject ? 2.8 : 2} />
      <Label x={134} y={138} fill={accent} weight={pass || stuck || reject ? 600 : undefined}>token</Label>

      {/* ด่าน */}
      <SketchRect
        seedKey="p41/gate"
        x={162}
        y={80}
        w={112}
        h={180}
        rounded
        stroke={stuck ? danger : server}
        strokeWidth={stuck ? 3 : 2}
        fill={stuck ? danger : undefined}
      />
      <Label x={218} y={152} size={17} weight={600}>ด่าน</Label>
      <Label x={218} y={180}>server.use</Label>

      {/* ผ่าน: เข้า gateway แล้วได้ connect */}
      <g opacity={reject ? 0.3 : 1}>
        {stuck ? (
          <SketchArrow seedKey="p41/stub" x1={278} y1={170} x2={306} y2={170} stroke={danger} strokeWidth={2.6} dashed />
        ) : (
          <SketchArrow seedKey="p41/pass" x1={278} y1={170} x2={348} y2={170} stroke={success} strokeWidth={pass ? 3 : 2} />
        )}
      </g>
      {stuck ? (
        <Label x={313} y={138} fill={danger} weight={600}>ค้างรอ</Label>
      ) : (
        <Label x={313} y={138} fill={reject ? neutral : success} weight={pass ? 600 : undefined}>connect</Label>
      )}

      {/* gateway */}
      <g opacity={reject || stuck ? 0.3 : 1}>
        <SketchRect seedKey="p41/gateway" x={352} y={96} w={90} h={148} rounded stroke={server} strokeWidth={1.8} fill={pass ? success : undefined} />
        <Label x={397} y={158} weight={600}>gateway</Label>
        <Label x={397} y={186} fill={neutral}>/lesson42</Label>
      </g>

      {/* ไม่ผ่าน: กลับไปที่แท็บเป็น connect_error */}
      {stuck ? null : (
        <g opacity={pass ? 0.3 : 1}>
          <SketchArrow seedKey="p41/back" x1={158} y1={206} x2={110} y2={206} stroke={danger} strokeWidth={reject ? 3 : 1.8} dashed={!reject} />
          <Label x={72} y={262} fill={danger} weight={reject ? 600 : undefined}>connect_error</Label>
        </g>
      )}
    </svg>
  );
}
