import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p33/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type AckOrErrorStep = 'known' | 'throw' | 'full' | 'numbered';

/**
 * One drawing for the whole Part: browser on the left with the line that waits for the ack and the listener that waits for the
 * exception; server on the right with the div() handler and its two exits.
 * - known: what the learner has today — the ack path works, the throw arm ends at a "?" (no listener yet)
 * - throw: div(1, 0) throws; there is no ack, the await runs into its timeout, and the exception event reaches on('exception')
 * - full: both exits wired, for the summary
 * - numbered: throw with dots 1 (the listener) and 2 (the message it carries)
 * `highlight` lights the ack line, the exception listener or the message; `wrong` draws the mistake in the danger colour:
 * "nolisten" leaves the listener out, "once" keeps it for one error only.
 */
export function AckOrError(props: { step?: AckOrErrorStep; highlight?: 'ack' | 'exception' | 'message'; wrong?: 'nolisten' | 'once' }) {
  const { step = 'full', highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const known = step === 'known';
  const ackOk = step === 'known' || step === 'full';
  const throwPath = !known;
  const listener = throwPath && wrong !== 'nolisten';
  const once = wrong === 'once';
  const ackStroke = ackOk ? success : danger;
  const throwStroke = throwPath ? danger : MUTED;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label="browser รอ ack ทางหนึ่ง และฟัง event exception อีกทาง; server มี handler div() ที่ return หรือ throw"
    >
      <SketchRect seedKey="p33/panel/browser" x={12} y={24} w={178} h={282} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={104} y={48} size={18} weight={600} fill={browser}>browser</Label>
      <SketchRect seedKey="p33/panel/server" x={286} y={24} w={162} h={282} rounded stroke={server} strokeWidth={1.8} />
      <Label x={367} y={48} size={18} weight={600} fill={server}>server</Label>

      <SketchRect
        seedKey="p33/await"
        x={24}
        y={90}
        w={160}
        h={60}
        rounded
        stroke={ackOk ? browser : danger}
        strokeWidth={ackOk ? 1.8 : 2.2}
        dashed={!ackOk}
      />
      <Label x={104} y={110}>await</Label>
      <Label x={104} y={136}>emitWithAck(…)</Label>
      <Label x={104} y={172} fill={ackOk ? success : danger} weight={600}>{ackOk ? 'ได้ 2' : 'timeout'}</Label>

      {listener ? (
        <g>
          <SketchRect
            seedKey="p33/exception"
            x={24}
            y={206}
            w={160}
            h={60}
            rounded
            stroke={danger}
            strokeWidth={once || highlight === 'exception' ? 3 : 2.2}
            dashed={once}
            fill={once ? danger : undefined}
          />
          <Label x={104} y={226} fill={once ? danger : INK} weight={600}>
            {once ? "once('exception')" : "on('exception')"}
          </Label>
          <Label x={104} y={252} fill={highlight === 'message' ? accent : INK} weight={highlight === 'message' ? 600 : undefined}>
            data.message
          </Label>
        </g>
      ) : wrong === 'nolisten' ? (
        <g>
          <SketchRect seedKey="p33/no-listener" x={24} y={206} w={160} h={60} rounded stroke={danger} strokeWidth={2.2} dashed />
          <Label x={104} y={236} fill={danger} weight={600}>ไม่มีตัวฟัง</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p33/handler" x={292} y={90} w={144} h={60} rounded stroke={server} strokeWidth={1.8} />
      <Label x={364} y={110} weight={600}>div()</Label>
      <Label x={364} y={136}>return / throw</Label>

      <SketchArrow
        seedKey="p33/request"
        x1={196}
        y1={104}
        x2={280}
        y2={104}
        stroke={accent}
        strokeWidth={highlight === 'ack' ? 3 : 2.2}
      />
      <Label x={238} y={86} fill={accent} weight={600}>math:div</Label>

      <SketchArrow
        seedKey="p33/ack"
        x1={280}
        y1={136}
        x2={196}
        y2={136}
        stroke={ackStroke}
        strokeWidth={ackOk ? 2.4 : 2}
        dashed={!ackOk}
      />
      <Label x={238} y={158} fill={ackStroke} weight={ackOk ? 600 : undefined}>{ackOk ? 'ack' : 'ไม่มี ack'}</Label>

      <SketchLine seedKey="p33/spine" x1={364} y1={150} x2={364} y2={236} stroke={throwStroke} strokeWidth={1.6} dashed={!throwPath} />
      <SketchLine seedKey="p33/throw-arm" x1={364} y1={236} x2={286} y2={236} stroke={throwStroke} strokeWidth={1.6} dashed={!throwPath} />

      {throwPath ? (
        <SketchArrow
          seedKey="p33/exception-arrow"
          x1={280}
          y1={236}
          x2={196}
          y2={236}
          stroke={danger}
          strokeWidth={2.4}
          dashed={once}
        />
      ) : (
        <g>
          <SketchArrow seedKey="p33/unknown" x1={280} y1={236} x2={240} y2={236} stroke={danger} strokeWidth={2} dashed />
          <Label x={222} y={236} size={20} weight={700} fill={danger}>?</Label>
        </g>
      )}

      {throwPath ? (
        <Label x={240} y={216} fill={danger} weight={wrong ? undefined : 600}>exception</Label>
      ) : null}
      {listener && !wrong ? (
        <Label x={240} y={258} fill={highlight === 'message' ? accent : MUTED} weight={highlight === 'message' ? 600 : undefined}>
          message
        </Label>
      ) : null}
      {wrong ? <Label x={240} y={258} fill={danger} weight={600}>หาย</Label> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={170} y={196} n={1} />
          <Dot x={240} y={284} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
