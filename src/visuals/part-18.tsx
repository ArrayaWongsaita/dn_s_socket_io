import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

// กากบาทที่จุด (x, y): รอยตัดของสาย
function Cross({ seed, x, y, r = 9, stroke }: { seed: string; x: number; y: number; r?: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={stroke} strokeWidth={3} />
    </>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p18/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type HangupStep = 'known' | 'trace' | 'scope' | 'numbered' | 'summary';

/**
 * ภาพเดียวของบท: browser สองแท็บ (A, B) กับ socket สองตัวที่ server สายของแต่ละแท็บ กับ reason ที่แท็บอ่านได้
 * ทุกอย่างอยู่ที่เดิมทุกสไลด์ แต่ละสไลด์เพิ่มหรือเน้นอย่างเดียว
 *   known    = ที่ผ่านมา: แท็บวางสายของตัวเอง reason คือ io client disconnect
 *   trace    = server ตัดสายของ socket A: event ขึ้นไป reason เปลี่ยนเป็น io server disconnect
 *   scope    = trace + แท็บ B ยังต่ออยู่
 *   numbered = scope + จุด 1 (event) 2 (socket A) 3 (reason)
 *   summary  = เหมือน scope ไม่มีอะไรเด่น
 *   highlight="reason" เน้นกล่อง reason
 *   wrong="noretry" กล่อง reason เป็นสี danger + "ไม่ต่อใหม่ให้"
 *   wrong="message" ป้าย danger disconnect('เพราะ…') เหนือสาย A
 */
export function Hangup(props: { step: HangupStep; highlight?: 'reason'; wrong?: 'noretry' | 'message' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const known = step === 'known';
  const showEvent = !known;
  const showScope = step === 'scope' || step === 'numbered' || step === 'summary';
  const reasonLit = highlight === 'reason';
  const reasonText = known ? 'io client disconnect' : 'io server disconnect';
  const reasonColour = wrong === 'noretry' ? danger : reasonLit ? accent : INK;
  const reasonStroke = wrong === 'noretry' ? danger : reasonLit ? accent : INK;
  const eventColour = reasonLit || wrong ? MUTED : accent;
  const lineB = showScope ? success : MUTED;
  const tabB = showScope ? success : browser;
  const socketB = showScope ? success : server;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ตัดสายของแท็บ A แท็บ B ยังต่ออยู่ และ reason ที่แท็บ A ได้">
      <Label x={67} y={20} size={17} weight={600} fill={browser}>browser</Label>
      <Label x={393} y={20} size={17} weight={600} fill={server}>server</Label>

      <SketchRect seedKey="p18/frame/browser" x={12} y={34} w={110} h={206} rounded stroke={browser} strokeWidth={1.8} />
      <SketchRect seedKey="p18/frame/server" x={338} y={34} w={110} h={206} rounded stroke={server} strokeWidth={1.8} />

      <SketchRect seedKey="p18/tab/a" x={18} y={44} w={98} h={68} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <Label x={67} y={68} weight={600}>แท็บ A</Label>
      {known ? (
        <Label x={67} y={94} weight={600}>วางเอง</Label>
      ) : (
        <Label x={67} y={94} fill={danger} weight={600}>หลุด</Label>
      )}

      <SketchRect seedKey="p18/tab/b" x={18} y={126} w={98} h={68} rounded stroke={tabB} strokeWidth={showScope ? 2.4 : 1.8} />
      <Label x={67} y={160} weight={600}>แท็บ B</Label>

      <SketchRect seedKey="p18/socket/a" x={344} y={44} w={98} h={68} rounded stroke={server} strokeWidth={1.8} />
      <Label x={393} y={78} weight={600}>socket A</Label>

      <SketchRect seedKey="p18/socket/b" x={344} y={126} w={98} h={68} rounded stroke={socketB} strokeWidth={showScope ? 2.4 : 1.8} />
      <Label x={393} y={160} weight={600}>socket B</Label>

      <SketchLine seedKey="p18/wire/b" x1={122} y1={160} x2={338} y2={160} stroke={lineB} strokeWidth={showScope ? 2.6 : 1.8} />
      {showScope ? <Label x={230} y={184} fill={success} weight={600}>ยังต่ออยู่</Label> : null}

      <SketchLine seedKey="p18/wire/a" x1={122} y1={78} x2={338} y2={78} stroke={danger} strokeWidth={2.2} dashed />
      <Cross seed="p18/cut" x={230} y={78} stroke={danger} />

      {showEvent ? (
        <g>
          <SketchArrow seedKey="p18/event" x1={130} y1={112} x2={300} y2={112} stroke={eventColour} strokeWidth={2} />
          <Label x={215} y={131} fill={eventColour}>example:disconnect</Label>
        </g>
      ) : null}

      <SketchRect
        seedKey="p18/reason"
        x={12}
        y={252}
        w={180}
        h={64}
        rounded
        stroke={reasonStroke}
        strokeWidth={reasonLit || wrong === 'noretry' ? 2.8 : 1.6}
        fill={reasonLit || wrong === 'noretry' ? reasonStroke : undefined}
      />
      <Label x={102} y={276} fill={reasonColour} weight={reasonLit || wrong ? 600 : undefined}>{reasonText}</Label>
      {wrong === 'noretry' ? <Label x={102} y={302} fill={danger} weight={600}>ไม่ต่อใหม่ให้</Label> : null}

      {wrong === 'message' ? (
        <g>
          <Label x={215} y={58} fill={danger} weight={600}>{"disconnect('เพราะ…')"}</Label>
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={150} y={95} n={1} />
          <Dot x={322} y={95} n={2} />
          <Dot x={218} y={284} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
