import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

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
      <SketchEllipse seedKey={`p4/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type WireStep = 'open' | 'round' | 'later' | 'numbered';
export type WireHighlight = 'send' | 'onmessage' | 'data';
export type WireWrong = 'event' | 'nobody';

/**
 * One drawing for the whole Part: browser on the left, the echo server on the right, and the line that stays open between
 * them with two lanes — out (send) and back (echo). The list the browser keeps sits under the browser's end.
 * - open: the line is open and empty (what บท 03 left)
 * - round: one message out, the same one back, and it lands in messages
 * - later: the send is finished (faded) and the reply is still on its way (dashed), so messages is still empty
 * - numbered: round, with the three pieces numbered in slide order
 * `highlight` lights one lane or the list. `wrong` draws a mistake in the danger colour: the whole event kept in messages
 * (`event`), or a reply arriving at a browser that never set onmessage (`nobody`).
 */
export function Wire(props: { step: WireStep; highlight?: WireHighlight; wrong?: WireWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const later = step === 'later';
  const lanes = step !== 'open';
  const got = step === 'round' || step === 'numbered';
  const value = wrong === 'event' ? '[object MessageEvent]' : got ? '["สวัสดี"]' : '[]';
  const dataWrong = wrong === 'event';
  const dataColour = dataWrong ? danger : highlight === 'data' ? accent : INK;
  const dataWeight = dataWrong || highlight === 'data' ? 700 : undefined;
  const outColour = later ? MUTED : accent;
  const backColour = wrong === 'nobody' ? danger : accent;
  const backDashed = later && wrong !== 'nobody';
  return (
    <svg viewBox="0 0 460 250" className="rs-figure" role="img" aria-label="ข้อความวิ่งออกไปและกลับมาในสายที่เปิดค้าง">
      <SketchRect seedKey="p4/wire/browser" x={10} y={16} w={112} h={160} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={88} size={18} weight={600}>browser</Label>
      {wrong === 'nobody' ? <Label x={66} y={116} fill={danger} weight={600}>ไม่มีใครฟัง</Label> : null}
      <SketchRect seedKey="p4/wire/server" x={338} y={16} w={112} h={160} rounded stroke={server} strokeWidth={1.8} />
      <Label x={394} y={80} size={18} weight={600}>server</Label>
      <Label x={394} y={108} fill={MUTED}>echo</Label>

      <SketchRect seedKey="p4/wire/pipe" x={126} y={16} w={208} h={160} rounded stroke={success} strokeWidth={1.8} fill={success} />
      <Label x={232} y={32} fill={success} weight={600}>สายเปิดค้าง</Label>

      {lanes ? (
        <g opacity={later ? 0.55 : 1}>
          <SketchArrow seedKey="p4/wire/out" x1={264} y1={70} x2={334} y2={70} stroke={outColour} strokeWidth={highlight === 'send' ? 3.2 : 2} />
          <SketchRect seedKey="p4/wire/outbox" x={150} y={48} w={110} h={44} rounded stroke={outColour} strokeWidth={highlight === 'send' ? 3 : 1.8} fill={later ? undefined : accent} />
          <Label x={205} y={70} fill={outColour} weight={600}>สวัสดี</Label>
        </g>
      ) : null}
      {later ? <Label x={298} y={88} fill={MUTED}>จบแล้ว</Label> : null}

      {lanes ? (
        <g>
          <SketchArrow seedKey="p4/wire/back" x1={196} y1={138} x2={126} y2={138} stroke={backColour} strokeWidth={highlight === 'onmessage' ? 3.2 : 2} dashed={backDashed} />
          <SketchRect seedKey="p4/wire/backbox" x={200} y={116} w={110} h={44} rounded stroke={backColour} strokeWidth={highlight === 'onmessage' ? 3 : 1.8} fill={backDashed ? undefined : accent} dashed={backDashed} />
          <Label x={255} y={138} fill={backColour} weight={600}>สวัสดี</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p4/wire/messages" x={10} y={186} w={268} h={54} rounded stroke={dataColour} strokeWidth={dataWrong || highlight === 'data' ? 2.6 : 1.4} fill={dataWrong ? danger : highlight === 'data' ? accent : undefined} />
      <Label x={144} y={200} fill={dataColour} weight={dataWeight}>messages</Label>
      <Label x={144} y={226} fill={dataColour} weight={dataWeight}>{value}</Label>
      {highlight === 'data' ? (
        <g>
          <SketchArrow seedKey="p4/wire/data-in" x1={330} y1={214} x2={288} y2={214} stroke={accent} strokeWidth={2.6} />
          <Label x={392} y={214} fill={accent} weight={600}>event.data</Label>
        </g>
      ) : null}
      {dataWrong ? (
        <g>
          <SketchArrow seedKey="p4/wire/event-in" x1={330} y1={214} x2={288} y2={214} stroke={danger} strokeWidth={2.6} />
          <Label x={392} y={214} fill={danger} weight={600}>event</Label>
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={300} y={96} n={1} />
          <Dot x={160} y={162} n={2} />
          <Dot x={300} y={213} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
