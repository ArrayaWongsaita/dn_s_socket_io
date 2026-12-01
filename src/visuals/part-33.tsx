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
 * handler เดียว ตอบได้สองแบบ: return → ack กลับมาที่ await · throw → ไม่มี ack แต่ Nest ส่ง event exception มาแทน
 *   ไม่ส่ง mode      = ภาพเต็ม: ทั้งสองทางที่เป็นไปได้ (สไลด์แบ่งหัวข้อและสรุป)
 *   mode="throw"    = ตามทาง throw: ไม่มี ack, exception มาถึงตัวฟัง on('exception')
 *   mode="nolisten" = ระวัง: ไม่มีตัวฟัง exception — error หาย, ฝั่ง await ได้แค่ timeout
 */
export function AckOrError(props: { mode?: 'throw' | 'nolisten' }) {
  const { mode } = props;
  const thrown = mode === 'throw';
  const lost = mode === 'nolisten';
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const ackOk = !thrown && !lost;
  const ackColour = ackOk ? success : danger;
  const resultLine = ackOk ? 'ได้ 2' : lost ? 'timeout' : 'รอ…';
  const trace = thrown || lost;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label="handler div() ตอบได้สองแบบ: return แล้วได้ ack กลับมา หรือ throw แล้วไม่มี ack แต่ได้ event exception"
    >
      <SketchRect seedKey="p33/ae/browser" x={12} y={24} w={156} h={282} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={90} y={48} weight={600} fill={browser}>browser</Label>

      <SketchRect
        seedKey="p33/ae/result"
        x={24}
        y={122}
        w={132}
        h={56}
        rounded
        stroke={ackOk ? success : danger}
        strokeWidth={ackOk ? 2 : 2.2}
        dashed={!ackOk}
      />
      <Label x={90} y={140}>await</Label>
      <Label x={90} y={166} fill={ackOk ? success : danger} weight={ackOk ? 600 : undefined}>{resultLine}</Label>

      <SketchRect
        seedKey="p33/ae/exception"
        x={24}
        y={212}
        w={132}
        h={64}
        rounded
        stroke={lost ? danger : danger}
        strokeWidth={lost ? 2.2 : 2.4}
        dashed={lost}
        fill={thrown ? danger : undefined}
      />
      <Label x={90} y={240} fill={lost ? danger : INK} weight={lost || thrown ? 600 : undefined}>
        {lost ? 'ไม่มีคนฟัง' : "on('exception')"}
      </Label>

      <SketchRect seedKey="p33/ae/server" x={300} y={24} w={148} h={282} rounded stroke={server} strokeWidth={1.8} />
      <Label x={374} y={44} weight={600} fill={server}>server</Label>

      <SketchRect seedKey="p33/ae/handler" x={316} y={64} w={116} h={56} rounded stroke={server} strokeWidth={1.8} />
      <Label x={374} y={92} weight={600}>div()</Label>

      <SketchArrow seedKey="p33/ae/ask" x1={172} y1={92} x2={312} y2={92} stroke={accent} strokeWidth={2.4} />
      <Label x={238} y={70} fill={accent} weight={600}>math:div</Label>

      <SketchLine seedKey="p33/ae/spine" x1={374} y1={120} x2={374} y2={240} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p33/ae/return" x1={374} y1={150} x2={300} y2={150} stroke={MUTED} strokeWidth={1.6} dashed={!ackOk} />
      <SketchLine seedKey="p33/ae/throw" x1={374} y1={240} x2={300} y2={240} stroke={trace ? danger : MUTED} strokeWidth={1.6} />
      <Label x={337} y={134} fill={MUTED}>return</Label>
      <Label x={330} y={224} fill={trace ? danger : MUTED} weight={trace ? 600 : undefined}>throw</Label>

      <SketchArrow
        seedKey="p33/ae/ack"
        x1={300}
        y1={150}
        x2={172}
        y2={150}
        stroke={ackColour}
        strokeWidth={ackOk ? 2.4 : 2}
        dashed={!ackOk}
      />
      <Label x={238} y={128} fill={ackColour} weight={ackOk ? 600 : undefined}>{ackOk ? 'ack' : 'ไม่มี ack'}</Label>

      <SketchArrow seedKey="p33/ae/exc" x1={300} y1={240} x2={172} y2={240} stroke={danger} strokeWidth={trace ? 3.3 : 2.4} />
      <Label x={238} y={218} fill={danger} weight={trace ? 600 : undefined}>exception</Label>
      <Label x={238} y={262} fill={MUTED}>{"{ message }"}</Label>
    </svg>
  );
}
