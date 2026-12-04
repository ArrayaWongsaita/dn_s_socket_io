import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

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
      <SketchEllipse seedKey={`p11/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type EventLineStep = 'empty' | 'trace' | 'numbered';
export type EventLineHighlight = 'name' | 'answer' | 'return';
export type EventLineWrong = 'name' | 'noReturn';

/**
 * The whole Part on one drawing: browser on the left, gateway on the right, the open line between them, and inside the
 * gateway a rack of "event name -> method". Every element sits in the same place on every slide.
 * - empty: the line is open but the rack is empty (the gateway from Part 10 has no handler)
 * - trace: the event 'hello' comes in, the 'hello' plate lights, hello() runs, and its return goes back as the answer
 * - numbered: trace with dot 1 on the plate and dot 2 on the answer, in the parts slides' order
 * `highlight="return"` lights the return line and the answer arrow.
 * `wrong="name"` sends 'helo' (danger) which no plate matches and dashes the answer; `wrong="noReturn"` matches
 * 'hello' but the method has no return, so the answer stays empty. Both mistakes are drawn in the danger colour.
 */
export function EventLine(props: { step: EventLineStep; highlight?: EventLineHighlight; wrong?: EventLineWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const empty = step === 'empty';
  const numbered = step === 'numbered';
  const nameWrong = wrong === 'name';
  const noReturn = wrong === 'noReturn';
  const showRack = !empty;
  const replyLit = highlight === 'return' && !nameWrong && !noReturn;
  const answerLit = (highlight === 'answer' || highlight === 'return') && !nameWrong && !noReturn;

  const eventText = nameWrong ? 'helo' : 'hello';
  const eventColour = nameWrong ? danger : empty ? MUTED : accent;
  const eventThickness = nameWrong ? 3 : empty ? 1.6 : 2.4;
  const tagColour = nameWrong ? MUTED : accent;
  const tagFill = !nameWrong && showRack ? accent : undefined;
  const answerColour = nameWrong || noReturn ? danger : answerLit ? success : empty ? MUTED : INK;
  const answerLabel = nameWrong || noReturn ? 'ไม่มีคำตอบ' : 'คำตอบ';
  const dashedAnswer = empty || nameWrong || noReturn;
  const returnText = noReturn ? 'ไม่มี return' : "return '…'";
  const returnColour = nameWrong ? MUTED : noReturn ? danger : replyLit ? success : INK;
  const methodColour = nameWrong ? MUTED : INK;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        nameWrong
          ? 'event ชื่อ helo ไม่ตรงกับ hello จึงไม่มีคำตอบ'
          : noReturn
            ? 'method hello ไม่ได้ return จึงไม่มีคำตอบ'
            : 'browser ส่ง event ชื่อ hello ไปที่ gateway แล้ว method hello ตอบกลับ'
      }
    >
      <SketchRect seedKey="p11/line/browser" x={10} y={108} w={94} h={126} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={57} y={171} weight={600}>browser</Label>

      <SketchRect seedKey="p11/line/gateway" x={248} y={22} w={202} h={286} rounded stroke={server} strokeWidth={1.8} />
      <Label x={349} y={42} weight={600}>gateway</Label>
      <Label x={349} y={72} size={16} fill={server}>/lesson11</Label>

      {empty ? (
        <g>
          <SketchRect seedKey="p11/line/empty" x={260} y={98} w={178} h={104} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <Label x={349} y={136} size={16} fill={MUTED}>ยังไม่มี method</Label>
          <Label x={349} y={162} size={16} fill={MUTED}>รับ event</Label>
        </g>
      ) : (
        <g>
          <SketchRect
            seedKey="p11/line/row-hello"
            x={260}
            y={88}
            w={178}
            h={92}
            rounded
            stroke={nameWrong ? MUTED : accent}
            strokeWidth={nameWrong ? 1.4 : 1.8}
          />
          <SketchRect seedKey="p11/line/tag-hello" x={270} y={104} w={68} h={30} rounded stroke={tagColour} strokeWidth={1.8} fill={tagFill} />
          <Label x={304} y={119} size={16} weight={600}>'hello'</Label>
          <SketchArrow seedKey="p11/line/tag-arrow" x1={340} y1={119} x2={362} y2={119} stroke={nameWrong ? MUTED : accent} strokeWidth={1.8} />
          <Label x={398} y={119} size={17} weight={nameWrong ? undefined : 600} fill={methodColour}>hello()</Label>
          <Label x={382} y={158} size={16} fill={returnColour} weight={noReturn || replyLit ? 600 : undefined}>{returnText}</Label>

          <SketchRect seedKey="p11/line/row-other" x={260} y={196} w={178} h={56} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <SketchRect seedKey="p11/line/tag-other" x={270} y={208} w={44} h={32} rounded stroke={MUTED} strokeWidth={1.4} />
          <Label x={292} y={224} size={16} fill={MUTED}>'…'</Label>
          <SketchArrow seedKey="p11/line/other-arrow" x1={316} y1={224} x2={338} y2={224} stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={386} y={224} size={16} fill={MUTED}>method อื่น</Label>
        </g>
      )}

      <Label x={349} y={278} size={16} fill={MUTED}>ชื่อ event → method</Label>

      <SketchArrow
        seedKey="p11/line/in"
        x1={104}
        y1={122}
        x2={248}
        y2={122}
        stroke={eventColour}
        strokeWidth={eventThickness}
        dashed={empty}
      />
      {!empty ? (
        <Label x={176} y={100} size={16} fill={eventColour} weight={nameWrong ? 700 : undefined}>{eventText}</Label>
      ) : null}

      <SketchArrow
        seedKey="p11/line/out"
        x1={248}
        y1={170}
        x2={104}
        y2={170}
        stroke={answerColour}
        strokeWidth={nameWrong || noReturn ? 2.6 : answerLit ? 3 : 2}
        dashed={dashedAnswer}
      />
      {empty ? <Label x={176} y={148} size={16} fill={success}>ต่อติดแล้ว</Label> : null}
      {!empty ? (
        <Label x={176} y={192} size={16} fill={answerColour} weight={nameWrong || noReturn ? 700 : answerLit ? 600 : undefined}>{answerLabel}</Label>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={292} y={80} n={1} />
          <Dot x={224} y={170} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
