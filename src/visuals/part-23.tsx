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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p23/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The cross that says "this way is closed": two short lines over the return lane. */
function Cross(props: { x: number; y: number }) {
  const danger = roleColour('danger');
  return (
    <g>
      <SketchLine seedKey="p23/cross/a" x1={props.x - 9} y1={props.y - 9} x2={props.x + 9} y2={props.y + 9} stroke={danger} strokeWidth={2.6} />
      <SketchLine seedKey="p23/cross/b" x1={props.x + 9} y1={props.y - 9} x2={props.x - 9} y2={props.y + 9} stroke={danger} strokeWidth={2.6} />
    </g>
  );
}

export type EmitStep = 'have' | 'send' | 'noreply' | 'numbered';

/**
 * One drawing for the whole Part: browser on the left with the socket and its listeners, server on the right with the
 * `note:send` handler and the `received` box, and two lanes between them. Every element sits in the same place on every
 * slide; a step lights one thing, and each `wrong` state puts the mistake in the danger colour.
 * - have: the store's socket and the listener are there, the line is open, nothing has been sent
 * - send: `note:send` with `'ต่อแล้ว'` goes to the handler, which stores it
 * - noreply: the send, and the browser moves on: no answer is asked for
 * - numbered: the send with dot 1 on the event name and dot 2 on the data
 * `highlight="data"` lights the data label and the received box. `wrong="name"` sends `note:add`, which has no handler;
 * `wrong="data"` sends no data; `wrong="reply"` sends `note:list` and waits for the list that plain emit never asks for.
 */
export function EmitLine(props: { step: EmitStep; highlight?: 'data'; wrong?: 'name' | 'data' | 'reply' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const sent = step !== 'have';
  const nameWrong = wrong === 'name';
  const dataWrong = wrong === 'data';
  const reply = wrong === 'reply';
  const plateLit = (sent || reply) && !nameWrong;
  const laneColour = nameWrong ? danger : sent ? accent : INK;
  const laneWidth = sent && !nameWrong ? 2.8 : 1.8;
  const eventName = nameWrong ? 'note:add' : reply ? 'note:list' : 'note:send';
  const plateName = reply ? 'note:list' : 'note:send';
  const methodName = reply ? 'list()' : 'onNote()';
  const received = reply ? "['ต่อแล้ว']" : dataWrong ? 'ผิด' : nameWrong || !sent ? '—' : "'ต่อแล้ว'";
  const receivedColour = nameWrong || !sent ? MUTED : dataWrong ? danger : accent;
  const dataLit = highlight === 'data';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ส่ง event ไปยัง handler ของ server">
      <Label x={73} y={64} weight={600} fill={browser}>browser</Label>
      <SketchRect seedKey="p23/browser" x={14} y={40} w={118} h={224} rounded stroke={browser} strokeWidth={1.8} />
      <SketchRect seedKey="p23/socket" x={28} y={92} w={90} h={32} rounded stroke={browser} strokeWidth={1.4} />
      <Label x={73} y={108}>socket</Label>
      <SketchRect seedKey="p23/listener" x={28} y={136} w={90} h={32} rounded stroke={browser} strokeWidth={1.4} />
      <Label x={73} y={152}>listener</Label>

      <Label x={383} y={52} weight={600} fill={server}>server</Label>
      <SketchRect seedKey="p23/server" x={320} y={28} w={126} h={244} rounded stroke={server} strokeWidth={1.8} />
      <SketchRect
        seedKey="p23/plate"
        x={330}
        y={72}
        w={106}
        h={60}
        rounded
        stroke={plateLit ? accent : server}
        strokeWidth={plateLit ? 2.4 : 1.6}
        fill={plateLit ? accent : undefined}
      />
      <Label x={383} y={92} weight={600}>{plateName}</Label>
      <Label x={383} y={118} size={16}>{methodName}</Label>
      <SketchRect
        seedKey="p23/received"
        x={330}
        y={152}
        w={106}
        h={60}
        rounded
        stroke={plateLit ? accent : server}
        strokeWidth={plateLit ? 2 : 1.4}
        fill={plateLit ? accent : undefined}
      />
      <Label x={383} y={172} fill={plateLit ? INK : MUTED}>received</Label>
      <Label x={383} y={198} fill={receivedColour}>{received}</Label>
      {nameWrong ? <Label x={383} y={244} fill={danger}>ไม่ถูกเรียก</Label> : null}

      <Label x={226} y={64} fill={MUTED}>lesson23</Label>
      <SketchArrow seedKey="p23/out" x1={136} y1={116} x2={316} y2={116} stroke={laneColour} strokeWidth={laneWidth} />
      <SketchArrow seedKey="p23/back" x1={316} y1={220} x2={136} y2={220} stroke={reply ? danger : MUTED} strokeWidth={reply ? 2.4 : 1.4} dashed={step === 'noreply'} />
      {sent || reply ? (
        <g>
          <SketchRect
            seedKey="p23/name"
            x={184}
            y={84}
            w={84}
            h={24}
            rounded
            stroke={nameWrong ? danger : accent}
            strokeWidth={nameWrong ? 2 : 1.4}
            fill={nameWrong ? danger : dataLit ? undefined : accent}
          />
          <Label x={226} y={96} fill={nameWrong ? danger : accent} weight={600}>{eventName}</Label>
        </g>
      ) : null}
      {sent && !reply && !dataWrong ? (
        <g>
          <SketchRect
            seedKey="p23/data"
            x={192}
            y={128}
            w={68}
            h={24}
            rounded
            stroke={dataLit ? accent : accent}
            strokeWidth={dataLit ? 2.4 : 1.4}
            fill={dataLit ? accent : undefined}
          />
          <Label x={226} y={140} fill={accent}>'ต่อแล้ว'</Label>
        </g>
      ) : null}
      {dataWrong ? (
        <g>
          <SketchRect seedKey="p23/data" x={192} y={128} w={68} h={24} rounded stroke={danger} strokeWidth={2} dashed />
          <Label x={226} y={140} fill={danger}>—</Label>
        </g>
      ) : null}
      {step === 'have' ? <Label x={226} y={168} fill={MUTED}>ยังไม่ส่ง</Label> : null}
      {step === 'noreply' ? (
        <g>
          <Label x={73} y={244} fill={success} weight={600}>ไปต่อ</Label>
          <Label x={226} y={244} fill={MUTED}>ไม่ได้ขอคำตอบ</Label>
        </g>
      ) : null}
      {reply ? (
        <g>
          <Label x={73} y={244} fill={danger} weight={600}>รอ…</Label>
          <Cross x={226} y={220} />
          <Label x={226} y={244} fill={danger}>return ไม่ถูกส่ง</Label>
        </g>
      ) : null}
      {step === 'numbered' && !wrong ? (
        <g>
          <Dot x={288} y={96} n={1} />
          <Dot x={288} y={140} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
