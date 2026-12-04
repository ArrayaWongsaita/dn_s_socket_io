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
      <SketchEllipse seedKey={`p7/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** A cross in the danger colour: the message does not go down that line. */
function Cross(props: { x: number; y: number; size?: number }) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const d = props.size ?? 9;
  return (
    <g>
      <SketchLine seedKey={`p7/cross/a/${props.x}/${props.y}`} x1={props.x - d} y1={props.y - d} x2={props.x + d} y2={props.y + d} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey={`p7/cross/b/${props.x}/${props.y}`} x1={props.x - d} y1={props.y + d} x2={props.x + d} y2={props.y - d} stroke={danger} strokeWidth={2.4} />
    </g>
  );
}

const ROWS = [
  { name: 'A', y: 102 },
  { name: 'B', y: 164 },
  { name: 'C', y: 226 },
];
const TABS = { x: 336, w: 110, h: 48 };
const CHIP = { x: 146, w: 88, h: 40 };
const BADGE_X = CHIP.x + CHIP.w + 14;
const BADGE_DY = -24;
const MID = 289;
const HI_X = 304;
const CROSS_X = 300;

export type BroadcastStep = 'reply' | 'loop' | 'stale' | 'guard';
export type BroadcastWrong = 'sender' | 'closed' | 'oneTab';

/**
 * One drawing for the whole Part: the server on the left, the three tabs of the chat room on the right, and — from the
 * second step on — `wss.clients` drawn as a dashed box that holds one chip per connected line. Every element sits in the
 * same place on every slide; a step only adds or lights one thing.
 * - reply: what Part 06 does: the answer goes down A's line only, B and C get nothing (no set, no chips yet)
 * - loop: the set with its three chips, and A's "hi" going down all three lines
 * - stale: chip C and tab C in danger with the badge 2: a closing line still sits in the set
 * - guard: the message goes to A and B only, C skipped (crossed) because it is not OPEN
 * `highlight="A"` lights A's chip and its arrow (the socket the learner gets in on('connection')).
 * `wrong` draws a mistake in the danger colour: skipping the sender, sending into the closed line, one tab only.
 * `numbered` puts the four part numbers on the picture, in slide order.
 */
export function Broadcast(props: { step: BroadcastStep; highlight?: 'A'; wrong?: BroadcastWrong; numbered?: boolean }) {
  const { step, highlight, wrong, numbered } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const reply = step === 'reply';
  const stale = step === 'stale';
  const guard = step === 'guard';
  const oneTab = wrong === 'oneTab';
  const showSet = !reply;
  const showStates = stale || guard || wrong === 'closed';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่งข้อความลงทุกสายใน wss.clients">
      <SketchRect seedKey="p7/bc/server" x={14} y={70} w={92} h={190} rounded stroke={server} strokeWidth={1.8} />
      <Label x={60} y={165} size={17} weight={600}>server</Label>

      {showSet ? (
        <g>
          <SketchRect seedKey="p7/bc/set" x={132} y={40} w={142} h={224} rounded dashed stroke={server} strokeWidth={1.4} />
          <Label x={203} y={28} fill={server}>wss.clients</Label>
        </g>
      ) : null}

      {ROWS.map((row) => {
        const noLine = oneTab && row.name !== 'A';
        const closing = row.name === 'C' && (stale || guard || wrong === 'closed');
        const lit = highlight === 'A' && row.name === 'A';
        const faint = highlight === 'A' && row.name !== 'A';
        const crossed = (wrong === 'sender' && row.name === 'A') || (guard && row.name === 'C');
        const sendsHere = noLine
          ? false
          : wrong === 'sender'
            ? row.name !== 'A'
            : reply || oneTab
              ? row.name === 'A'
              : wrong === 'closed'
                ? true
                : !(stale || guard) || row.name !== 'C';
        const arrowColour = wrong === 'closed' && row.name === 'C' ? danger : accent;
        const instead =
          reply && row.name === 'A'
              ? 'ถึงคนเดียว'
              : reply && row.name !== 'A'
                ? 'ไม่มีอะไร'
                : null;
        const hi = sendsHere && instead === null;
        return (
          <g key={row.name} opacity={faint ? 0.45 : 1}>
            <SketchRect
              seedKey={`p7/bc/tab/${row.name}`}
              x={TABS.x}
              y={row.y - TABS.h / 2}
              w={TABS.w}
              h={TABS.h}
              rounded
              dashed={noLine || closing}
              stroke={noLine || closing ? danger : browser}
              strokeWidth={1.8}
              fill={noLine || closing ? danger : undefined}
            />
            <Label x={TABS.x + TABS.w / 2} y={closing ? row.y - 13 : row.y} fill={noLine || closing ? danger : INK}>
              {`แท็บ ${row.name}`}
            </Label>
            {closing ? (
              <Label x={TABS.x + TABS.w / 2} y={row.y + 13} fill={danger}>ปิดแล้ว</Label>
            ) : null}

            {noLine ? null : (
              <g>
                <SketchLine seedKey={`p7/bc/in/${row.name}`} x1={106} y1={row.y} x2={CHIP.x} y2={row.y} stroke={MUTED} strokeWidth={1.4} />
                {reply ? (
                  <SketchLine seedKey={`p7/bc/mid/${row.name}`} x1={CHIP.x} y1={row.y} x2={CHIP.x + CHIP.w} y2={row.y} stroke={MUTED} strokeWidth={1.4} />
                ) : null}
                <SketchLine
                  seedKey={`p7/bc/out/${row.name}`}
                  x1={CHIP.x + CHIP.w}
                  y1={row.y}
                  x2={TABS.x - 6}
                  y2={row.y}
                  stroke={closing ? danger : MUTED}
                  strokeWidth={1.4}
                  dashed={closing && !sendsHere}
                />
              </g>
            )}

            {showSet && !noLine ? (
              <g>
                <SketchRect
                  seedKey={`p7/bc/chip/${row.name}`}
                  x={CHIP.x}
                  y={row.y - CHIP.h / 2}
                  w={CHIP.w}
                  h={CHIP.h}
                  rounded
                  stroke={closing ? danger : server}
                  strokeWidth={closing || lit ? 2.6 : 1.6}
                  fill={closing ? danger : lit ? accent : undefined}
                />
                <Label x={CHIP.x + CHIP.w / 2} y={row.y} fill={closing ? danger : INK} weight={lit ? 700 : undefined}>
                  {`socket ${row.name}`}
                </Label>
              </g>
            ) : null}

            {sendsHere ? (
              <SketchArrow
                seedKey={`p7/bc/arrow/${row.name}`}
                x1={CHIP.x + CHIP.w + 4}
                y1={row.y}
                x2={TABS.x - 6}
                y2={row.y}
                stroke={arrowColour}
                strokeWidth={lit || (closing && wrong === 'closed') ? 2.8 : 2.2}
              />
            ) : null}

            {hi ? <Label x={HI_X} y={row.y - 20} fill={arrowColour} weight={600}>hi</Label> : null}
            {instead ? (
              <Label
                x={MID}
                y={row.y - 20}
                fill={instead === 'ถึงคนเดียว' ? accent : instead === 'ไม่มีอะไร' ? MUTED : danger}
                weight={600}
              >
                {instead}
              </Label>
            ) : null}

            {crossed ? <Cross x={CROSS_X} y={row.y} /> : null}

            {showStates && !noLine ? (
              <g>
                <SketchEllipse
                  seedKey={`p7/bc/state/${row.name}`}
                  cx={BADGE_X}
                  cy={row.y + BADGE_DY}
                  w={26}
                  h={26}
                  stroke={closing ? danger : success}
                  strokeWidth={1.8}
                  fill={closing ? danger : success}
                />
                <Label x={BADGE_X} y={row.y + BADGE_DY + 1} weight={700} fill={closing ? danger : success}>
                  {closing ? '2' : '1'}
                </Label>
              </g>
            ) : null}
          </g>
        );
      })}

      {numbered ? (
        <g>
          <Dot x={136} y={26} n={1} />
          <Dot x={222} y={68} n={2} />
          <Dot x={222} y={192} n={3} />
          <Dot x={CROSS_X} y={252} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
