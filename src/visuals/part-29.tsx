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

export type DeadlineStep = 'known' | 'limit' | 'late';

/**
 * One drawing for the whole Part: browser on the left, server on the right, the ask on top, the ack below, and between them
 * a time bar with the arrival of the ack. Every element sits in the same place on every slide.
 * - known: the picture the learner has from Part 28: a wait with no deadline
 * - limit: the deadline at 1000 ms; the ack arrived before it
 * - late: the ack arrived after the deadline and was dropped; the server kept working
 * `highlight="ms"` lights the number on the deadline.
 * `wrong="uncaught"` draws the rejected promise in the danger colour, with no catch.
 * `wrong="tooShort"` draws a deadline shorter than the work: the late ack is dropped.
 */
export function Deadline(props: { step: DeadlineStep; highlight?: 'ms'; wrong?: 'uncaught' | 'tooShort' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const known = step === 'known';
  const late = step === 'late';
  const uncaught = wrong === 'uncaught';
  const tooShort = wrong === 'tooShort';
  const stopped = late || uncaught || tooShort;
  const showAnswer = !uncaught;
  const showDot = !uncaught;
  const dotX = late || tooShort ? 282 : 230;
  const dotColour = tooShort ? danger : late ? danger : success;
  const value = uncaught ? "'-'" : late || tooShort ? 'Error' : "'pong'";
  const valueColour = uncaught ? MUTED : late || tooShort ? danger : success;
  const valueFill = uncaught ? undefined : late || tooShort ? danger : undefined;
  const deadlineColour = tooShort ? danger : highlight === 'ms' ? accent : INK;
  const deadlineWidth = tooShort || highlight === 'ms' ? 2.6 : 1.8;
  const deadlineLabel = known ? 'ไม่มีเส้นตาย' : tooShort ? 'ms สั้นไป' : '1000 ms';
  const deadlineLabelColour = known ? MUTED : tooShort ? danger : highlight === 'ms' ? accent : INK;
  const deadlineLabelWeight = tooShort || highlight === 'ms' ? 600 : undefined;
  const answerColour = tooShort ? danger : late ? MUTED : success;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ถาม ping แล้วรอ ack จาก server โดยมีเส้นตาย 1000 ms; คำตอบที่มาหลังเส้นตายถูกทิ้ง">
      <SketchRect seedKey="p29/deadline/browser" x={14} y={36} w={130} h={222} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={79} y={60} weight={600} fill={browser}>browser</Label>

      <SketchRect
        seedKey="p29/deadline/value"
        x={26}
        y={116}
        w={106}
        h={86}
        rounded
        stroke={valueColour}
        strokeWidth={uncaught ? 1.6 : late || tooShort ? 2.4 : 1.6}
        fill={valueFill}
      />
      <Label x={79} y={132} size={16}>pingReply</Label>
      <Label x={79} y={160} size={16} fill={valueColour} weight={uncaught ? undefined : late || tooShort ? 600 : undefined}>{value}</Label>

      <SketchRect seedKey="p29/deadline/server" x={316} y={36} w={130} h={222} rounded stroke={server} strokeWidth={1.8} />
      <Label x={381} y={60} weight={600} fill={server}>server</Label>
      <SketchRect seedKey="p29/deadline/handler" x={328} y={116} w={106} h={86} rounded stroke={server} strokeWidth={1.6} />
      <Label x={381} y={136} size={16}>ping()</Label>
      <Label x={381} y={164} size={16}>return</Label>
      <Label x={381} y={192} size={16}>'pong'</Label>
      {stopped ? <Label x={381} y={222} size={16} fill={MUTED}>ยังทำต่อ</Label> : null}

      <SketchArrow seedKey="p29/deadline/ask" x1={150} y1={82} x2={310} y2={82} stroke={accent} strokeWidth={2.4} />
      <Label x={230} y={60} size={16} fill={accent} weight={600}>ping</Label>

      <SketchLine seedKey="p29/deadline/bar" x1={158} y1={150} x2={302} y2={150} stroke={MUTED} strokeWidth={1.6} />
      <Label x={160} y={176} size={16} fill={MUTED}>0</Label>
      <Label x={230} y={112} size={16} fill={deadlineLabelColour} weight={deadlineLabelWeight}>{deadlineLabel}</Label>
      {known ? null : <SketchLine seedKey="p29/deadline/limit" x1={250} y1={128} x2={250} y2={172} stroke={deadlineColour} strokeWidth={deadlineWidth} dashed />}
      {showDot ? (
        <g>
          <SketchEllipse seedKey={`p29/deadline/dot/${dotX}`} cx={dotX} cy={150} w={12} h={12} stroke={dotColour} strokeWidth={2} fill={dotColour} />
          <Label x={dotX} y={176} size={16} fill={dotColour}>ถึง</Label>
        </g>
      ) : null}
      {!uncaught && (late || tooShort) ? <Label x={282} y={208} size={16} fill={danger} weight={600}>ถูกทิ้ง</Label> : null}

      {uncaught ? (
        <g>
          <SketchArrow seedKey="p29/deadline/console-arrow" x1={79} y1={204} x2={79} y2={266} stroke={danger} strokeWidth={2} />
          <SketchRect seedKey="p29/deadline/console" x={14} y={270} w={130} h={48} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
          <Label x={79} y={284} size={16}>console</Label>
          <Label x={79} y={304} size={16} fill={danger} weight={600}>Uncaught</Label>
        </g>
      ) : null}

      {showAnswer ? (
        <g>
          <SketchArrow seedKey="p29/deadline/answer" x1={310} y1={234} x2={150} y2={234} stroke={answerColour} strokeWidth={late || tooShort ? 1.8 : 2.4} dashed={late || tooShort} />
          <Label x={230} y={254} size={16} fill={answerColour} weight={late || tooShort ? undefined : 600}>pong</Label>
        </g>
      ) : null}
    </svg>
  );
}
