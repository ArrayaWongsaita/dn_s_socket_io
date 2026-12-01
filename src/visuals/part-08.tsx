import { roleColour, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

// เส้นชีวิตของการต่อหนึ่งครั้ง เวลาวิ่งซ้าย → ขวา มีสองแถว:
//   แถวบน "สาย": สายเปิด (เขียว) แล้วขาด (กากบาทแดง) — ไม่มีใครต่อให้
//   แถวล่าง "status": สิ่งที่ client บอกผู้ใช้ — ยังเป็น "เปิดอยู่" ทั้งที่สายขาดไปแล้ว
//   mode 'cut'     ภาพเต็มของหัวข้อที่ 1: สายขาดแล้วจบ ไม่ต่อเอง status จึงค้าง
//   mode 'onclose' เพิ่มกล่อง onclose ตรงจุดที่สายขาด: ถูกเรียกครั้งเดียวแล้วจบ
//   mode 'retry'   หลังขาดมีสายใหม่ (connect(url)) และ status เป็น "หลุด" ระหว่างรอ
//   focus 'status' จางแถวสายลง เหลือแถว status ที่สไลด์กำลังพูดถึง
export function Lifeline(props: { mode?: 'cut' | 'onclose' | 'retry'; focus?: 'status' }) {
  const { mode = 'cut', focus } = props;
  const success = roleColour('success');
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const retry = mode === 'retry';
  const dim = focus === 'status' ? 0.5 : 1;
  return (
    <svg viewBox="0 0 460 230" className="rs-figure" role="img" aria-label="สายขาดแล้ว client ยังคิดว่าเปิดอยู่">
      <Label x={446} y={24} anchor="end" fill={MUTED}>เวลา →</Label>

      <g opacity={dim}>
        <Label x={16} y={96} size={18} anchor="start" weight={600}>สาย</Label>
        <SketchLine seedKey="p8/life/open" x1={80} y1={96} x2={220} y2={96} stroke={success} strokeWidth={4} />
        <Label x={150} y={64} fill={success}>เปิด</Label>
        <SketchLine seedKey="p8/life/x1" x1={231} y1={87} x2={249} y2={105} stroke={danger} strokeWidth={3} />
        <SketchLine seedKey="p8/life/x2" x1={249} y1={87} x2={231} y2={105} stroke={danger} strokeWidth={3} />
        <Label x={240} y={64} fill={danger} weight={600}>สายขาด</Label>
        <SketchLine seedKey="p8/life/stub" x1={262} y1={96} x2={retry ? 292 : 306} y2={96} stroke={danger} strokeWidth={2.4} dashed />
        {retry ? (
          <>
            <SketchLine seedKey="p8/life/again" x1={316} y1={96} x2={410} y2={96} stroke={success} strokeWidth={4} />
            <Label x={363} y={64} fill={accent} weight={600}>connect(url)</Label>
          </>
        ) : (
          <Label x={320} y={96} anchor="start" fill={danger} weight={600}>ไม่ต่อเอง</Label>
        )}
      </g>

      <Label x={16} y={178} anchor="start" fill={MUTED}>status</Label>
      {retry ? (
        <>
          <SketchRect seedKey="p8/life/pill/1" x={80} y={154} w={126} h={48} rounded stroke={success} strokeWidth={1.8} fill={success} />
          <Label x={143} y={178} size={18} weight={600} fill={success}>เปิดอยู่</Label>
          <SketchRect seedKey="p8/life/pill/2" x={218} y={154} w={88} h={48} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <Label x={262} y={178} size={18} weight={600} fill={danger}>หลุด</Label>
          <SketchRect seedKey="p8/life/pill/3" x={318} y={154} w={92} h={48} rounded stroke={success} strokeWidth={1.8} fill={success} />
          <Label x={364} y={178} size={18} weight={600} fill={success}>เปิดอยู่</Label>
        </>
      ) : (
        <>
          <SketchRect seedKey="p8/life/pill" x={80} y={154} w={330} h={48} rounded stroke={success} strokeWidth={focus === 'status' ? 3 : 1.8} fill={success} />
          <Label x={245} y={178} size={19} weight={600} fill={success}>เปิดอยู่</Label>
        </>
      )}
      {mode === 'onclose' ? (
        <>
          <SketchRect seedKey="p8/life/onclose" x={192} y={104} w={96} h={30} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <Label x={240} y={119} fill={accent} weight={600}>onclose</Label>
        </>
      ) : null}
    </svg>
  );
}
