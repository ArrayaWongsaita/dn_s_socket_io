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
      <SketchEllipse seedKey={`p5/echo/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type EchoStep = 'known' | 'port' | 'connect' | 'echo' | 'numbered';
export type EchoHighlight = 'socket' | 'message' | 'reply';
export type EchoWrong = 'atwss' | 'buffer';

/**
 * One drawing for the whole Part: a tab on the left, the server on the right, the port it opened above the server,
 * one socket box inside the server for each line that connected, and the message going out and the echo coming back.
 * Every element sits in the same place on every slide.
 * - known: what Part 04 ended on — one tab, "สวัสดี" out and back, the server already written for us
 * - port: nobody has connected yet; the port is open and the server waits
 * - connect: the first line arrives and the server gets a socket for it
 * - echo: a second line is connected but silent; the reply leaves the socket the message came in on
 * - numbered: the four parts of the topic, numbered in the order the slides take them
 * `wrong` draws a mistake in the danger colour: 'message' listened for on the server instead of the socket, or the
 * Buffer sent straight back so the tab gets a Blob.
 */
export function Echo(props: { step: EchoStep; highlight?: EchoHighlight; wrong?: EchoWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const waiting = step === 'port';
  const connected = step === 'connect' || step === 'echo' || step === 'numbered';
  const second = step === 'echo' || step === 'numbered';
  const reply = step === 'known' || step === 'echo' || step === 'numbered';
  const litSocket = highlight === 'socket' && wrong === undefined;
  const socketStroke = wrong === 'atwss' ? MUTED : server;
  const socketLabel = wrong === 'atwss' ? MUTED : INK;
  const outStroke = wrong === 'atwss' ? danger : accent;
  const outWidth = wrong === 'atwss' || highlight === 'message' ? 3.4 : 1.8;
  const backStroke = wrong === 'buffer' ? danger : accent;
  const backWidth = wrong === 'buffer' || highlight === 'reply' ? 3.4 : 1.8;
  // The direction the slide is not about steps back, so the one it names is the only thing the eye lands on.
  const outOpacity = highlight === 'reply' ? 0.45 : 1;
  const backOpacity = highlight === 'message' ? 0.45 : 1;
  const status =
    step === 'known' ? { text: 'เขียนไว้ให้แล้ว', fill: MUTED }
      : waiting ? { text: 'รอรับสาย', fill: success }
        : connected ? { text: "on('connection')", fill: wrong === 'atwss' ? MUTED : success }
          : { text: 'socket.send', fill: accent };
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="แท็บต่อสายถึง server หนึ่ง socket ต่อหนึ่งสาย แล้ว server ตอบกลับในสายเดิม">
      <g opacity={waiting ? 0.32 : 1}>
        <SketchRect seedKey="p5/echo/client1" x={12} y={92} w={100} h={72} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={62} y={122} weight={600}>แท็บ 1</Label>
      </g>
      {second ? (
        <g opacity={highlight || wrong ? 0.45 : 1}>
          <SketchRect seedKey="p5/echo/client2" x={12} y={206} w={100} h={64} rounded stroke={browser} strokeWidth={1.8} />
          <Label x={62} y={238} weight={600}>แท็บ 2</Label>
        </g>
      ) : null}
      <SketchRect seedKey="p5/echo/server" x={300} y={76} w={148} h={200} rounded stroke={server} strokeWidth={1.8} />
      <Label x={374} y={90} size={18} weight={600}>server</Label>
      {step !== 'known' ? (
        <g>
          <SketchRect seedKey="p5/echo/port" x={300} y={20} w={148} h={34} rounded stroke={server} strokeWidth={waiting ? 3 : 1.8} fill={waiting ? server : undefined} />
          <Label x={374} y={37} fill={waiting ? INK : MUTED} weight={600}>พอร์ต 3105</Label>
        </g>
      ) : null}
      {connected ? (
        <g>
          <SketchRect
            seedKey="p5/echo/socket1"
            x={314}
            y={104}
            w={120}
            h={48}
            rounded
            stroke={socketStroke}
            strokeWidth={litSocket ? 3 : 2}
            fill={litSocket ? server : undefined}
            dashed={wrong === 'atwss'}
          />
          <Label x={374} y={128} fill={socketLabel} weight={600}>socket</Label>
        </g>
      ) : null}
      {second ? (
        <g opacity={highlight || wrong ? 0.45 : 1}>
          <SketchLine seedKey="p5/echo/line2" x1={116} y1={238} x2={312} y2={238} stroke={success} strokeWidth={1.4} dashed />
          <SketchRect seedKey="p5/echo/socket2" x={314} y={214} w={120} h={48} rounded stroke={server} strokeWidth={2} />
          <Label x={374} y={238} fill={INK} weight={600}>socket</Label>
        </g>
      ) : null}
      {step !== 'port' ? (
        <g opacity={outOpacity}>
          <SketchArrow seedKey="p5/echo/out" x1={116} y1={118} x2={wrong === 'atwss' ? 296 : 312} y2={118} stroke={outStroke} strokeWidth={outWidth} />
          <Label x={206} y={100} fill={accent} weight={highlight === 'message' ? 600 : undefined}>สวัสดี</Label>
        </g>
      ) : null}
      {reply && wrong !== 'atwss' ? (
        <g opacity={backOpacity}>
          <SketchArrow seedKey="p5/echo/back" x1={312} y1={142} x2={116} y2={142} stroke={backStroke} strokeWidth={backWidth} />
          <Label x={206} y={160} fill={backStroke} weight={highlight === 'reply' || wrong === 'buffer' ? 600 : undefined}>{wrong === 'buffer' ? 'Buffer' : 'สวัสดี'}</Label>
        </g>
      ) : null}
      {wrong === 'atwss' ? (
        <g>
          <SketchRect seedKey="p5/echo/atwss" x={326} y={168} w={96} h={34} rounded stroke={danger} strokeWidth={2} fill={danger} />
          <Label x={374} y={185} fill={danger} weight={600}>'message'</Label>
        </g>
      ) : null}
      {wrong === 'buffer' ? <Label x={16} y={182} fill={danger} anchor="start" weight={600}>[object Blob]</Label> : null}
      {step === 'known' ? <Label x={206} y={186} fill={success} weight={600}>สายเปิดค้าง</Label> : null}
      <Label x={374} y={296} fill={status.fill} weight={600}>{status.text}</Label>
      {step === 'numbered' ? (
        <g>
          <Dot x={312} y={37} n={1} />
          <Dot x={150} y={100} n={2} />
          <Dot x={420} y={146} n={3} />
          <Dot x={150} y={158} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
