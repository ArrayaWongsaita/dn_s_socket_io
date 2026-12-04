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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p31/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={INK}>{String(props.n)}</Label>
    </g>
  );
}

export type CheckpointStep = 'off' | 'gate' | 'two' | 'numbered';
export type CheckpointHighlight = 'pipe' | 'rule';

/**
 * One drawing for the whole Part: the client on the left, the checkpoint (pipe + schema card) in the middle, the handler on
 * the right. Every element sits in the same place on every slide.
 * - off: the schema is attached but no pipe reads it, so the bad body reaches the handler and returns '21'
 * - gate: the pipe stops the bad body before the handler, which is never called
 * - two: the bad body is stopped (no ack), the good body passes and the handler returns 3
 * - numbered: two with dots 1 (the gate is attached), 2 (the pipe), 3 (the schema card)
 * `highlight` lights the pipe or the schema card; `wrong="nopipe"` removes the gate, `wrong="noschema"` leaves the
 * parameter without a schema so the pipe passes the bad body through.
 */
export function Checkpoint(props: { step: CheckpointStep; highlight?: CheckpointHighlight; wrong?: 'nopipe' | 'noschema' }) {
  const { step, highlight, wrong } = props;
  const client = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const off = step === 'off' || wrong === 'nopipe';
  const pipe = !off || wrong === 'noschema';
  const schema = !off && wrong === undefined;
  const good = step === 'two' || step === 'numbered';
  const stopped = (step === 'gate' || good) && wrong === undefined;
  const gateStroke = off ? (wrong === 'nopipe' ? danger : MUTED) : highlight === 'pipe' ? accent : server;
  const gateWidth = highlight === 'pipe' && !off ? 3 : off ? 1.4 : 2;
  const handlerStroke = stopped && !good ? MUTED : off || wrong ? danger : server;
  const handlerDim = stopped && !good ? 0.45 : 1;
  const result = good ? 'ได้ 3' : stopped ? 'ไม่ถูกเรียก' : "ได้ '21'";
  const resultColour = good ? success : danger;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="client ส่ง body เข้าด่านตรวจก่อนถึง handler">
      <SketchRect seedKey="p31/cp/client" x={8} y={48} w={140} h={176} rounded stroke={client} strokeWidth={1.8} />
      <Label x={78} y={76} weight={600}>client</Label>
      <Label x={78} y={128} size={16} fill={danger}>{"{ a: '2', b: 1 }"}</Label>
      {good ? <Label x={78} y={188} size={16} fill={success}>{"{ a: 1, b: 2 }"}</Label> : null}

      <SketchRect seedKey="p31/cp/gate" x={184} y={48} w={104} h={176} rounded stroke={gateStroke} strokeWidth={gateWidth} dashed={off} fill={highlight === 'pipe' && !off ? accent : undefined} />
      {pipe ? (
        <>
          <Label x={236} y={82} weight={600} fill={highlight === 'pipe' ? accent : INK}>pipe</Label>
          <Label x={236} y={106} size={16} fill={wrong === 'noschema' ? danger : INK}>{wrong === 'noschema' ? 'ไม่ตรวจ' : 'ตรวจ body'}</Label>
        </>
      ) : wrong === 'nopipe' ? (
        <Label x={236} y={82} size={16} weight={600} fill={danger}>ไม่มีด่าน</Label>
      ) : null}

      <SketchLine seedKey="p31/cp/link" x1={236} y1={224} x2={236} y2={244} stroke={schema ? accent : wrong === 'noschema' ? danger : MUTED} strokeWidth={1.4} dashed />
      <SketchRect
        seedKey="p31/cp/card"
        x={184}
        y={244}
        w={104}
        h={66}
        rounded
        stroke={schema ? accent : wrong === 'noschema' ? danger : MUTED}
        strokeWidth={highlight === 'rule' && schema ? 3 : 1.6}
        dashed={!schema}
        fill={highlight === 'rule' && schema ? accent : undefined}
      />
      {schema ? (
        <>
          <Label x={236} y={266} size={17} weight={600}>schema</Label>
          <Label x={236} y={290} size={16}>AddSchema</Label>
        </>
      ) : wrong === 'noschema' ? (
        <Label x={236} y={278} size={16} weight={600} fill={danger}>ไม่มี schema</Label>
      ) : (
        <>
          <Label x={236} y={266} size={17} fill={MUTED}>schema</Label>
          <Label x={236} y={290} size={16} fill={MUTED}>ยังไม่ถูกอ่าน</Label>
        </>
      )}

      <g opacity={handlerDim}>
        <SketchRect seedKey="p31/cp/handler" x={318} y={48} w={130} h={176} rounded stroke={handlerStroke} strokeWidth={1.8} />
        <Label x={383} y={82} weight={600}>handler</Label>
        <Label x={383} y={106} size={16}>add()</Label>
        <Label x={383} y={196} size={17} weight={600} fill={resultColour}>{result}</Label>
      </g>

      <SketchArrow seedKey="p31/cp/bad" x1={148} y1={128} x2={stopped ? 184 : 318} y2={128} stroke={danger} strokeWidth={3} />
      {stopped ? <Label x={236} y={128} size={16} weight={600} fill={danger}>ไม่ผ่าน</Label> : null}
      {good ? (
        <>
          <SketchArrow seedKey="p31/cp/good" x1={148} y1={188} x2={318} y2={188} stroke={success} strokeWidth={3} />
          <Label x={236} y={170} size={16} weight={600} fill={success}>ผ่าน</Label>
        </>
      ) : null}
      {step === 'two' ? <Label x={78} y={250} size={16} fill={danger}>ไม่มี ack</Label> : null}
      {step === 'off' && wrong === undefined ? <Label x={300} y={278} size={16} anchor="start" fill={danger}>ยังไม่มีใครอ่าน</Label> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={236} y={30} n={1} />
          <Dot x={166} y={82} n={2} />
          <Dot x={306} y={278} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
