import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, opacity } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p32/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type GatesStep = 'known' | 'blind' | 'shared' | 'numbered' | 'rule' | 'event';

/**
 * The two gates a `math:div` body meets on the server: the pipe that checks the schema (left) and the handler that
 * checks its own rule (right). The body enters from the tab on top; the outcome the tab gets is the box at the bottom.
 * - known: what Part 31 built, { a: 'x', b: 1 } stopped at the pipe
 * - blind: { a: 1, b: 0 } passes the pipe ("0 is a number")
 * - shared: the AddSchema card lit; add and div both use it
 * - numbered: the three parts of the topic, numbered in slide order
 * - rule: the handler lit with its own rule "b ≠ 0"; the throw path is dim
 * - event: the real outcome, an exception carrying our message
 * `wrong="error"` throws a plain Error (the message is lost); `wrong="plain"` never checks (an ack of Infinity).
 */
export function Gates(props: { step?: GatesStep; wrong?: 'error' | 'plain' }) {
  const { step = 'event', wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const blind = step === 'blind';
  const shared = step === 'shared';
  const numbered = step === 'numbered';
  const rule = step === 'rule';
  const hasWrong = wrong !== undefined;
  const plain = wrong === 'plain';
  const error = wrong === 'error';
  const payload = hasWrong ? '{ a: 6, b: 0 }' : known ? "{ a: 'x', b: 1 }" : '{ a: 1, b: 0 }';
  const pipeLit = known || blind;
  const pipeStroke = pipeLit ? accent : server;
  const pipeNote = known ? 'ไม่ถึง handler' : blind ? '0 เป็นตัวเลข → ผ่าน' : 'ตรวจตาม schema';
  const pipeNoteFill = known ? danger : blind ? accent : MUTED;
  const passLit = blind || rule;
  const showThrow = numbered || rule || step === 'event' || hasWrong;
  const throwDim = numbered || rule;
  const outcomeDim = numbered || rule;
  const showOutcome = showThrow;
  const outcomeTop = error ? 'Internal server error' : plain ? 'ack: null' : 'exception';
  const outcomeBottom = error ? 'ข้อความหาย' : plain ? 'client คิดว่าถูก' : 'ข้อความของเรา';
  const outcomeStroke = danger;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บส่ง math:div ผ่าน StandardSchemaValidationPipe แล้วถึง handler ซึ่งตรวจกฎของ div เอง">
      <Label x={102} y={18} fill={browser} weight={600}>แท็บส่ง math:div</Label>
      <Label x={102} y={46} fill={hasWrong ? danger : accent} weight={600}>{payload}</Label>
      <SketchArrow seedKey="p32/gates/in" x1={102} y1={62} x2={102} y2={92} stroke={pipeLit ? accent : INK} strokeWidth={pipeLit ? 2.4 : 1.8} />

      <SketchRect
        seedKey="p32/gates/pipe"
        x={14}
        y={96}
        w={176}
        h={92}
        rounded
        stroke={pipeStroke}
        strokeWidth={pipeLit ? 3.2 : 1.8}
        fill={pipeLit ? accent : undefined}
      />
      <Label x={102} y={118} weight={600} fill={pipeLit ? accent : INK}>StandardSchema</Label>
      <Label x={102} y={144} weight={600} fill={pipeLit ? accent : INK}>ValidationPipe</Label>
      <Label x={102} y={170} fill={pipeNoteFill} weight={known || blind ? 600 : undefined}>{pipeNote}</Label>

      {known ? null : (
        <g>
          <SketchArrow seedKey="p32/gates/pass" x1={190} y1={144} x2={256} y2={144} stroke={passLit ? accent : INK} strokeWidth={passLit ? 3 : 1.8} />
          {blind ? <Label x={223} y={122} fill={accent} weight={600}>ผ่าน</Label> : null}
        </g>
      )}

      <g opacity={known ? 0.35 : 1}>
        <SketchRect
          seedKey="p32/gates/handler"
          x={256}
          y={96}
          w={190}
          h={92}
          rounded
          stroke={rule ? accent : error || plain ? danger : server}
          strokeWidth={rule || error || plain ? 3.2 : 1.8}
          fill={rule || error || plain ? (rule ? accent : danger) : undefined}
          dashed={plain}
        />
        <Label x={351} y={126} size={17} weight={600} fill={error || plain ? danger : INK}>
          {error ? 'Error ธรรมดา' : plain ? 'ไม่ได้ตรวจ' : 'handler div'}
        </Label>
        {known ? null : (
          <Label x={351} y={158} fill={rule ? accent : error || plain ? danger : MUTED} weight={rule ? 600 : undefined}>
            {error ? 'ไม่ใช่ WsException' : plain ? 'b = 0' : rule || step === 'event' ? 'ตรวจ b ≠ 0' : 'ได้ body'}
          </Label>
        )}
      </g>

      <SketchLine seedKey="p32/gates/schema" x1={102} y1={188} x2={102} y2={214} stroke={shared ? accent : MUTED} strokeWidth={shared ? 2 : 1.4} dashed />
      <SketchRect
        seedKey="p32/gates/schema-card"
        x={14}
        y={214}
        w={176}
        h={56}
        rounded
        stroke={shared ? accent : server}
        strokeWidth={shared ? 3 : 1.6}
        fill={shared ? accent : undefined}
      />
      <Label x={102} y={236} weight={600} fill={shared ? accent : INK}>AddSchema</Label>
      <Label x={102} y={258} fill={shared ? accent : MUTED}>add + div</Label>

      {showThrow ? (
        <g opacity={throwDim ? 0.35 : 1}>
          <SketchArrow seedKey="p32/gates/throw" x1={351} y1={188} x2={351} y2={218} stroke={danger} strokeWidth={throwDim ? 1.6 : 2.4} dashed={throwDim} />
          <Label x={361} y={203} anchor="start" size={16} fill={danger} weight={throwDim ? undefined : 600}>{plain ? 'return' : 'throw'}</Label>
        </g>
      ) : null}

      {showOutcome ? (
        <g opacity={outcomeDim ? 0.35 : 1}>
          <SketchRect seedKey="p32/gates/outcome" x={256} y={222} w={190} h={66} rounded stroke={outcomeStroke} strokeWidth={outcomeDim ? 1.6 : 2.2} fill={outcomeDim ? undefined : danger} />
          <Label x={351} y={246} size={error ? 16 : 17} weight={600} fill={danger}>{outcomeTop}</Label>
          <Label x={351} y={272} fill={error || plain ? danger : accent}>{outcomeBottom}</Label>
          <Label x={351} y={306} fill={MUTED}>แท็บได้</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={270} y={112} n={1} />
          <Dot x={320} y={204} n={2} />
          <Dot x={270} y={246} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
