import { roleColour, SketchArrow, SketchRect } from '../components';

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
 * คำถามกับคำตอบของคำถามเดิม: แท็บส่งคำถามไป server แล้วค่าที่ handler return เดินกลับมาที่คำถามนั้น
 *   ไม่ส่ง mode      = ภาพเต็ม ใช้บนสไลด์แบ่งหัวข้อและสรุป
 *   mode="trace"    = เน้นคำตอบที่เดินกลับมา: return ใน handler และค่า 8
 *   mode="event"    = แบบ event ใหม่: server ตั้งชื่อ event เอง client ต้อง on รอ
 *   mode="nothing"  = ระวัง: handler ไม่ return จึงไม่มี ack กลับมา
 */
export function AskReply(props: { mode?: 'trace' | 'event' | 'nothing' }) {
  const { mode } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const trace = mode === 'trace';
  const event = mode === 'event';
  const nothing = mode === 'nothing';
  const backColour = event ? MUTED : trace ? accent : INK;
  return (
    <svg
      viewBox="0 0 460 280"
      className="rs-figure"
      role="img"
      aria-label="แท็บถาม math:double 4 แล้ว server ตอบ 8 ด้วย return กลับมาที่คำถามเดิม"
    >
      <SketchRect seedKey="p27/ask/tab" x={14} y={44} w={118} h={200} rounded stroke={browser} strokeWidth={1.8} />
      {event ? (
        <>
          <Label x={73} y={128} weight={600}>แท็บ</Label>
          <Label x={73} y={164} size={16} fill={accent}>{"on('answer')"}</Label>
        </>
      ) : nothing ? (
        <>
          <Label x={73} y={132} weight={600}>แท็บ</Label>
          <Label x={73} y={174} size={16} fill={danger} weight={600}>รอ…</Label>
        </>
      ) : (
        <Label x={73} y={144} weight={600}>แท็บ</Label>
      )}

      <SketchRect seedKey="p27/ask/server" x={306} y={44} w={140} h={200} rounded stroke={server} strokeWidth={1.8} />
      <Label x={376} y={70} size={16} fill={server} weight={600}>server</Label>
      <SketchRect seedKey="p27/ask/handler" x={318} y={90} w={116} h={44} rounded stroke={server} strokeWidth={1.8} />
      <Label x={376} y={112} size={16} weight={600}>double(n)</Label>

      <SketchRect
        seedKey="p27/ask/return"
        x={318}
        y={156}
        w={116}
        h={44}
        rounded
        stroke={nothing ? danger : event || trace ? accent : server}
        strokeWidth={nothing || event || trace ? 3 : 1.8}
        fill={nothing ? danger : event || trace ? accent : undefined}
        dashed={nothing}
      />
      <Label x={376} y={178} size={16} weight={600}>
        {event ? "emit('answer')" : nothing ? 'ไม่ return' : 'return n * 2'}
      </Label>

      <SketchArrow seedKey="p27/ask/go" x1={132} y1={112} x2={304} y2={112} stroke={INK} strokeWidth={2.2} />
      <Label x={222} y={86} size={16} weight={600}>math:double 4</Label>

      {nothing ? (
        <Label x={222} y={180} size={16} fill={danger} weight={600}>ไม่มีคำตอบ</Label>
      ) : (
        <>
          <SketchArrow
            seedKey="p27/ask/back"
            x1={314}
            y1={178}
            x2={132}
            y2={178}
            stroke={backColour}
            strokeWidth={trace ? 3 : 2.2}
            dashed={event}
          />
          <Label x={222} y={152} size={16} weight={600} fill={event ? MUTED : trace ? accent : INK}>8</Label>
          <Label x={222} y={204} size={16} fill={MUTED}>คำตอบ</Label>
        </>
      )}
    </svg>
  );
}
