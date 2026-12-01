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
 * เส้นตายของการรอ ack: แท็บถาม slow ที่ 0, server ตอบที่ 600 ms, รอได้ 200 ms
 *   ไม่ส่ง mode      = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อ (แสดงคำตอบที่มาช้าและ reject)
 *   mode="deadline" = เน้นเส้นตาย: ครบ 200 ms แล้วยังไม่ตอบ
 *   mode="uncaught" = ระวัง: หมดเวลาแล้ว error หลุดออกไป
 *   mode="catch"    = หมดเวลาแล้วถูกจับกลายเป็น 'หมดเวลา'
 */
export function Deadline(props: { mode?: 'deadline' | 'uncaught' | 'catch' }) {
  const { mode } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const x = (ms: number) => 80 + ms * 0.5;
  const deadlineLit = mode === 'deadline';
  const uncaught = mode === 'uncaught';
  const caught = mode === 'catch';
  const deadlineColour = deadlineLit ? accent : danger;
  const stopColour = uncaught ? danger : caught ? success : deadlineLit ? accent : danger;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บถาม slow รอได้ 200 ms แต่ server ตอบที่ 600 ms">
      <Label x={14} y={80} size={16} anchor="start" fill={server} weight={600}>server</Label>
      <SketchLine seedKey="p29/dead/server" x1={x(0)} y1={80} x2={440} y2={80} stroke={server} strokeWidth={1.6} />
      <Label x={14} y={190} size={16} anchor="start" fill={browser} weight={600}>แท็บ</Label>
      <SketchLine seedKey="p29/dead/tab" x1={x(0)} y1={190} x2={440} y2={190} stroke={browser} strokeWidth={1.6} />

      <SketchArrow seedKey="p29/dead/ask" x1={x(0)} y1={186} x2={x(0) + 13} y2={86} stroke={INK} strokeWidth={2} />
      <Label x={128} y={118} size={16}>ถาม slow</Label>

      <SketchArrow seedKey="p29/dead/answer" x1={x(600)} y1={84} x2={x(600) + 14} y2={184} stroke={MUTED} strokeWidth={2} dashed />
      <Label x={x(600)} y={56} size={16} fill={MUTED}>ตอบที่ 600 ms</Label>
      <Label x={300} y={136} size={16} fill={MUTED}>มาช้า ถูกทิ้ง</Label>

      <SketchLine seedKey="p29/dead/line" x1={x(200)} y1={40} x2={x(200)} y2={210} stroke={deadlineColour} strokeWidth={deadlineLit ? 3.4 : 2} dashed />
      <Label x={x(200)} y={24} size={16} fill={deadlineColour} weight={600}>รอได้ 200 ms</Label>

      <SketchEllipse seedKey="p29/dead/stop" cx={x(200)} cy={190} w={22} h={22} stroke={stopColour} strokeWidth={2.4} fill={stopColour} />
      <SketchRect
        seedKey="p29/dead/result"
        x={x(200) - 90}
        y={222}
        w={180}
        h={38}
        rounded
        stroke={stopColour}
        strokeWidth={deadlineLit || uncaught || caught ? 3 : 1.8}
        fill={deadlineLit || uncaught || caught ? stopColour : undefined}
      />
      <Label x={x(200)} y={241} size={16} weight={600} fill={stopColour}>
        {uncaught ? 'error ไม่มีใครจับ' : caught ? "catch → 'หมดเวลา'" : 'reject'}
      </Label>

      {[0, 200, 400, 600].map((ms) => (
        <Label key={ms} x={x(ms)} y={302} size={16} fill={MUTED}>{ms === 0 ? '0' : `${ms} ms`}</Label>
      ))}
    </svg>
  );
}
