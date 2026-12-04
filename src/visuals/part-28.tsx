import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

/** The lanes run between the boxes; the ticket sits in a gap in the wire, so its number is never crossed by the line. */
const XB = 130;
const XS = 330;
const TICKET_LEFT = 212;
const TICKET_RIGHT = 248;
const TICKET_MIDDLE = 230;
const ASK_Y = 74;
const ANSWER_Y = 118;
const FIELD_X = 12;
const FIELD_W = 210;
const FIELD_MIDDLE = FIELD_X + FIELD_W / 2;
const FIELD_Y = 196;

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
      <SketchEllipse seedKey={`p28/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The number the question carries on the wire: the same ticket comes back with the answer. */
function Ticket(props: { y: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey={`p28/ticket/${props.y}`} x={TICKET_LEFT} y={props.y - 10} w={TICKET_RIGHT - TICKET_LEFT} h={20} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
      <Label x={TICKET_MIDDLE} y={props.y + 1} size={16} weight={700} fill={accent}>#1</Label>
    </g>
  );
}

export type AckAskStep = 'have' | 'ask' | 'numbered';

/**
 * The whole Part on one drawing: the browser on the left with the socket and the store's field, the server on the right
 * with the handler that returns the answer, the question on the top lane and the answer on the bottom lane. The question
 * carries a ticket (#1) and the answer comes back with the same ticket, so it lands in that question's field.
 * Every element sits in the same place on every slide.
 * - have: what the learner has (Part 23–27): emit asks without a ticket and the returned value has nowhere to land.
 * - ask: emitWithAck sends the question with the ticket and the answer lands in `pingReply`.
 * - numbered: ask with dot 1 on the call and dot 2 on the field, in the parts slides' order.
 * - waiting: the question is out and no answer has come back yet ("รอ…"), the field still holds '-'.
 * `highlight="value"` dims the rest and lights the answer lane and the field.
 * `wrong="noawait"` draws the mistake in danger: the field keeps the Promise, not the answer.
 * `wrong="noname"` draws the mistake in danger: the server has no handler with that name, so no answer comes.
 */
export function AckAsk(props: { step: AckAskStep; highlight?: 'value'; waiting?: boolean; wrong?: 'noawait' | 'noname' }) {
  const { step, highlight, waiting, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const have = step === 'have';
  const badAwait = wrong === 'noawait';
  const badName = wrong === 'noname';
  const pending = waiting === true || badName;
  const noAnswer = have || pending;
  const answered = !noAnswer;
  const landed = answered && !badAwait;
  const dim = highlight === 'value' ? 0.4 : 1;
  const field = badAwait ? 'pingReply = Promise' : landed ? "pingReply = 'pong'" : "pingReply = '-'";
  const fieldColour = badAwait ? danger : landed ? accent : MUTED;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        badName
          ? 'server ไม่มี handler ชื่อที่ถาม คำตอบจึงไม่กลับมา และ client รออยู่'
          : badAwait
            ? 'ลืม await: ได้ Promise ที่ยังไม่คลี่ ลงในช่อง pingReply'
            : pending
              ? 'ถาม emitWithAck ไปแล้ว และยังรอคำตอบอยู่'
              : have
                ? 'emit ส่งคำถามไปโดยไม่มีเลขที่ และค่าที่ handler return ไม่มีที่ลง'
                : 'emitWithAck ถามพร้อมเลขที่ของคำถาม คำตอบพกเลขเดิมกลับมาและลงใน pingReply'
      }
    >
      <g opacity={dim}>
        <SketchRect seedKey="p28/ack/browser" x={12} y={40} w={118} h={126} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={71} y={64} size={17} weight={600} fill={browser}>browser</Label>
        <SketchRect seedKey="p28/ack/chip" x={32} y={80} w={78} h={26} rounded stroke={browser} strokeWidth={1.2} fill={browser} />
        <Label x={71} y={93} size={16}>socket</Label>
        {pending ? <Label x={71} y={132} size={16} fill={accent} weight={600}>รอ…</Label> : null}
      </g>

      <g>
        <SketchRect seedKey="p28/ack/server" x={330} y={40} w={118} h={126} rounded stroke={server} strokeWidth={1.8} />
        <Label x={389} y={64} size={17} weight={600} fill={server}>server</Label>
        {badName ? (
          <g>
            <SketchRect seedKey="p28/ack/no-name" x={338} y={82} w={102} h={28} rounded dashed stroke={danger} strokeWidth={1.8} fill={danger} />
            <Label x={389} y={96} size={16} fill={danger} weight={600}>ไม่มี</Label>
          </g>
        ) : (
          <g>
            <Label x={389} y={96} size={16} weight={600}>ping()</Label>
            <Label x={389} y={124} size={16} fill={accent}>return</Label>
            <Label x={389} y={150} size={16} fill={accent} weight={700}>{'\'pong\''}</Label>
          </g>
        )}
      </g>

      <g opacity={dim}>
        {have ? (
          <SketchArrow seedKey="p28/ack/ask" x1={XB} y1={ASK_Y} x2={XS} y2={ASK_Y} stroke={accent} strokeWidth={2.4} />
        ) : (
          <g>
            <SketchLine seedKey="p28/ack/ask-out" x1={XB} y1={ASK_Y} x2={TICKET_LEFT} y2={ASK_Y} stroke={accent} strokeWidth={2.4} />
            <SketchArrow seedKey="p28/ack/ask-in" x1={TICKET_RIGHT} y1={ASK_Y} x2={XS} y2={ASK_Y} stroke={accent} strokeWidth={2.4} />
            <Ticket y={ASK_Y} />
          </g>
        )}
        <Label x={230} y={32} size={16} fill={accent} weight={600}>{have ? "emit 'ping'" : "emitWithAck 'ping'"}</Label>
      </g>

      {noAnswer ? (
        <g>
          <SketchLine
            seedKey="p28/ack/no-answer"
            x1={XS}
            y1={ANSWER_Y}
            x2={XB}
            y2={ANSWER_Y}
            stroke={badName ? danger : MUTED}
            strokeWidth={badName ? 2 : 1.6}
            dashed
          />
          <Label x={230} y={146} size={16} fill={badName ? danger : MUTED} weight={600}>
            {badName ? 'ไม่มีใครตอบ' : have ? 'ยังไม่มีที่รับ' : 'ยังไม่มีคำตอบ'}
          </Label>
        </g>
      ) : (
        <g>
          <SketchLine
            seedKey="p28/ack/answer-out"
            x1={XS}
            y1={ANSWER_Y}
            x2={TICKET_RIGHT}
            y2={ANSWER_Y}
            stroke={accent}
            strokeWidth={landed || highlight === 'value' ? 3.2 : 2.6}
          />
          <SketchArrow
            seedKey="p28/ack/answer-in"
            x1={TICKET_LEFT}
            y1={ANSWER_Y}
            x2={XB}
            y2={ANSWER_Y}
            stroke={accent}
            strokeWidth={landed || highlight === 'value' ? 3.2 : 2.6}
          />
          <Ticket y={ANSWER_Y} />
          <Label x={230} y={146} size={16} fill={accent} weight={600}>{'\'pong\''}</Label>
        </g>
      )}

      <g opacity={have ? 0.75 : 1}>
        <SketchArrow
          seedKey="p28/ack/into-field"
          x1={71}
          y1={166}
          x2={71}
          y2={FIELD_Y - 2}
          stroke={badAwait ? danger : landed ? accent : MUTED}
          strokeWidth={landed || badAwait ? 2 : 1.4}
          dashed={!landed && !badAwait}
          head={8}
        />
        <SketchRect
          seedKey="p28/ack/field"
          x={FIELD_X}
          y={FIELD_Y}
          w={FIELD_W}
          h={52}
          rounded
          stroke={fieldColour}
          strokeWidth={landed || badAwait ? 2.6 : 1.4}
          fill={landed || badAwait ? fieldColour : undefined}
          dashed={!landed && !badAwait}
        />
        <Label x={FIELD_MIDDLE} y={FIELD_Y + 26} size={16} fill={fieldColour} weight={landed || badAwait ? 700 : 400}>{field}</Label>
        {landed ? <Label x={FIELD_MIDDLE} y={FIELD_Y + 68} size={16} fill={MUTED}>ค่าที่ await ได้</Label> : null}
      </g>

      {step === 'numbered' ? (
        <g>
          <Dot x={150} y={58} n={1} />
          <Dot x={274} y={FIELD_Y + 26} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
