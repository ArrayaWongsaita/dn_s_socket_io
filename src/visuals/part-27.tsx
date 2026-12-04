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
      <SketchEllipse seedKey={`p27/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type AskStep = 'known' | 'trace' | 'event' | 'numbered';
export type AskHighlight = 'question' | 'return' | 'answer';
export type AskWrong = 'noreturn' | 'emit';

/**
 * One drawing for the whole Part: the tab on the left, the server on the right, the question on top and the reply below.
 * - known: the way the learner already answers — a new event (`emit('welcome')`) the tab hears with `on('welcome')`
 * - trace: the answer of that question — the handler returns a value and the same tab gets it, with no event name
 * - event: the same exchange answered with a new event (`emit('answer')`) the tab hears with `on('answer')`
 * - numbered: trace with the three parts numbered (question, return, who gets it)
 * `highlight` lights one part; `wrong` draws a real mistake in the danger colour (no return, or an event instead of the ack).
 * Every element sits in the same place in every state; the tab's inner box is the ear in the event way and the answer slot in the ack way.
 */
export function AskReply(props: { step: AskStep; highlight?: AskHighlight; wrong?: AskWrong }) {
  const { step, highlight, wrong } = props;
  const tab = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const known = step === 'known';
  const event = step === 'event';
  const numbered = step === 'numbered';
  const emit = known || event || wrong === 'emit';
  const noreturn = wrong === 'noreturn';
  const mistaken = wrong === 'emit';
  const asking = highlight === 'question';
  const returning = highlight === 'return';
  const answering = highlight === 'answer';

  const handler = known ? 'note:send' : 'double(n)';
  const reply = known ? "emit('welcome')" : emit ? 'client.emit' : noreturn ? 'ไม่ return' : 'return n * 2';
  const slot = known ? "on('welcome')" : wrong ? 'รอ…' : event ? "on('answer')" : 'ได้ 8';
  const downLabel = known ? "'welcome'" : emit ? "'answer'" : noreturn ? '' : '8';
  const downNote = noreturn ? 'ไม่มี ack' : emit ? 'event ใหม่' : 'คำตอบ';

  const topColour = asking ? accent : INK;
  const downColour = wrong ? danger : accent;
  const downNoteColour = wrong ? danger : MUTED;
  const replyColour = returning ? accent : noreturn || mistaken ? danger : server;
  const replyFill = returning ? accent : noreturn || mistaken ? danger : undefined;
  const replyLabel = noreturn || mistaken ? danger : INK;
  const replyStroke = returning ? 3 : noreturn || mistaken ? 2.4 : 1.8;
  const slotFill = wrong ? danger : accent;
  const slotStroke = wrong ? danger : accent;
  const slotLabel = wrong ? danger : INK;
  const slotWidth = answering ? 3 : wrong ? 2.2 : 2;
  const dimmed = 0.5;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บถาม server แล้วได้คำตอบของคำถามนั้นกลับมา">
      <SketchRect seedKey="p27/ask/tab" x={14} y={44} w={118} h={200} rounded stroke={tab} strokeWidth={1.8} />
      <Label x={73} y={80} size={18} fill={tab} weight={600}>แท็บ</Label>

      <g opacity={asking || returning ? dimmed : 1}>
        <SketchRect seedKey="p27/ask/slot" x={22} y={148} w={106} h={52} rounded stroke={slotStroke} strokeWidth={slotWidth} fill={slotFill} dashed={Boolean(wrong)} />
        <Label x={75} y={174} size={16} fill={slotLabel} weight={answering ? 600 : undefined}>{slot}</Label>
      </g>

      <SketchRect seedKey="p27/ask/server" x={306} y={44} w={140} h={200} rounded stroke={server} strokeWidth={1.8} />
      <Label x={376} y={70} size={16} fill={server} weight={600}>server</Label>

      <SketchRect seedKey="p27/ask/handler" x={318} y={88} w={116} h={44} rounded stroke={server} strokeWidth={1.8} />
      <Label x={376} y={110} size={16} weight={600}>{handler}</Label>

      <g opacity={asking ? dimmed : 1}>
        <SketchRect seedKey="p27/ask/reply" x={318} y={known ? 148 : 156} w={116} h={known ? 56 : 44} rounded stroke={replyColour} strokeWidth={replyStroke} fill={replyFill} dashed={noreturn} />
        {known ? (
          <>
            <Label x={376} y={164} size={16} weight={600}>client.emit</Label>
            <Label x={376} y={192} size={16} weight={600}>{"'welcome'"}</Label>
          </>
        ) : (
          <Label x={376} y={178} size={16} weight={600} fill={replyLabel}>{reply}</Label>
        )}
      </g>

      <g opacity={answering ? dimmed : 1}>
        <SketchArrow seedKey="p27/ask/req" x1={132} y1={110} x2={304} y2={110} stroke={topColour} strokeWidth={asking ? 3.2 : 1.8} />
        {known ? (
          <Label x={222} y={78} size={16} fill={topColour} weight={asking ? 600 : undefined}>note:send</Label>
        ) : (
          <>
            <Label x={222} y={68} size={16} fill={topColour} weight={asking ? 600 : undefined}>math:double</Label>
            <Label x={222} y={90} size={16} fill={topColour} weight={asking ? 600 : undefined}>4</Label>
          </>
        )}
      </g>

      <g opacity={asking || returning ? dimmed : 1}>
        {noreturn ? (
          <Label x={222} y={178} size={16} fill={danger} weight={600}>ไม่มี ack</Label>
        ) : (
          <>
            <SketchArrow seedKey="p27/ask/res" x1={314} y1={178} x2={132} y2={178} stroke={downColour} strokeWidth={answering ? 3.2 : 1.8} />
            {downLabel ? <Label x={222} y={152} size={16} fill={downColour} weight={answering ? 600 : undefined}>{downLabel}</Label> : null}
            <Label x={222} y={204} size={16} fill={downNoteColour}>{downNote}</Label>
          </>
        )}
      </g>

      {answering ? (
        <g>
          <SketchRect seedKey="p27/ask/tab2" x={14} y={262} w={118} h={52} rounded stroke={tab} strokeWidth={1.6} dashed />
          <Label x={73} y={288} size={16} fill={tab}>อีกแท็บ: ไม่ได้</Label>
        </g>
      ) : null}

      {numbered ? (
        <>
          <Dot x={160} y={88} n={1} />
          <Dot x={300} y={156} n={2} />
          <Dot x={160} y={200} n={3} />
        </>
      ) : null}
    </svg>
  );
}
