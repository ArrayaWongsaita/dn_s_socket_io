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

function Dot(props: { x: number; y: number; n: number; seed: string }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p9/dot/${props.seed}/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type Layer = 'socketio' | 'engine' | 'transport';
const LAYERS: { key: Layer; label: string; y: number }[] = [
  { key: 'socketio', label: 'Socket.IO', y: 44 },
  { key: 'engine', label: 'Engine.IO', y: 106 },
  { key: 'transport', label: 'ทางส่ง', y: 168 },
];
const LH = 52;
const NOTE: Record<Layer, string> = { socketio: 'event มีชื่อ · หลายคน · ต่อใหม่', engine: 'sid · ping · เลือกทางส่ง', transport: 'HTTP polling หรือ WebSocket' };

/**
 * The layers on each side: browser on the left, server on the right, Socket.IO on top, Engine.IO in the middle, the transport at the bottom,
 * and the wire between the two bottom layers. Every element sits in the same place on every slide.
 * - raw: only the bottom layer (a plain WebSocket) and the jobs the learner did by hand, in the space the upper layers will take
 * - layers: the three layers on both sides
 * - trace: a message "hello" travelling down the left stack, across the wire and up the right stack
 * - numbered: layers with dots 1–3
 * `highlight` lights one layer on both sides; `wrong="plain"` draws a browser with only a plain WebSocket, which cannot connect.
 */
export function Stack(props: { step: 'raw' | 'layers' | 'trace' | 'numbered'; highlight?: Layer; wrong?: 'plain' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const raw = step === 'raw';
  const side = (x: number, colour: string, who: 'b' | 's') =>
    LAYERS.map((layer) => {
      const lit = highlight === layer.key;
      const missing = (raw && layer.key !== 'transport') || (wrong === 'plain' && who === 'b' && layer.key !== 'transport');
      if (missing) {
        if (raw) return null;
        return (
          <g key={`${who}${layer.key}`}>
            <SketchRect seedKey={`p9/stack/${who}/${layer.key}/missing`} x={x} y={layer.y} w={150} h={LH} rounded stroke={danger} strokeWidth={1.4} dashed />
            <Label x={x + 75} y={layer.y + LH / 2} size={16} fill={danger}>ไม่มี</Label>
          </g>
        );
      }
      const plain = (raw || (wrong === 'plain' && who === 'b')) && layer.key === 'transport';
      const stroke = wrong === 'plain' && who === 'b' ? danger : lit ? accent : colour;
      return (
        <g key={`${who}${layer.key}`}>
          <SketchRect seedKey={`p9/stack/${who}/${layer.key}`} x={x} y={layer.y} w={150} h={LH} rounded stroke={stroke} strokeWidth={lit || plain ? 2.6 : 1.6} fill={lit ? accent : wrong === 'plain' && who === 'b' ? danger : undefined} />
          <Label x={x + 75} y={layer.y + LH / 2} size={17} weight={lit ? 700 : 500} fill={wrong === 'plain' && who === 'b' ? danger : INK}>
            {plain ? (who === 'b' ? 'new WebSocket' : 'WebSocket') : layer.label}
          </Label>
        </g>
      );
    });
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ชั้นของ Socket.IO">
      <Label x={115} y={22} weight={600} fill={browser}>browser</Label>
      <Label x={345} y={22} weight={600} fill={server}>server</Label>
      {side(40, browser, 'b')}
      {side(270, server, 's')}
      <SketchLine seedKey="p9/stack/wire" x1={190} y1={210} x2={270} y2={210} stroke={wrong === 'plain' ? danger : INK} strokeWidth={2} dashed={wrong === 'plain'} />
      {wrong === 'plain' ? <Label x={230} y={240} size={16} fill={danger}>ต่อไม่ติด</Label> : null}
      {raw ? (
        <g>
          <SketchRect seedKey="p9/stack/byhand" x={60} y={44} w={340} h={112} rounded stroke={danger} strokeWidth={1.4} dashed />
          <Label x={230} y={68} size={17} fill={danger}>ฟิลด์ type เอง</Label>
          <Label x={230} y={100} size={17} fill={danger}>วนส่งหาทุกคนเอง</Label>
          <Label x={230} y={132} size={17} fill={danger}>ต่อใหม่เองเมื่อสายหลุด</Label>
        </g>
      ) : null}
      {step === 'trace' ? (
        <g>
          <SketchArrow seedKey="p9/stack/down" x1={24} y1={56} x2={24} y2={226} stroke={accent} strokeWidth={3} />
          <SketchArrow seedKey="p9/stack/across" x1={30} y1={234} x2={430} y2={234} stroke={accent} strokeWidth={3} />
          <SketchArrow seedKey="p9/stack/up" x1={436} y1={226} x2={436} y2={56} stroke={accent} strokeWidth={3} />
          <SketchRect seedKey="p9/stack/msg" x={170} y={250} w={120} h={40} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={230} y={270} size={17} fill={INK}>"hello"</Label>
        </g>
      ) : null}
      {step === 'numbered' ? LAYERS.map((layer, i) => <Dot key={layer.key} seed="stack" x={230} y={layer.key === 'transport' ? layer.y + 16 : layer.y + LH / 2} n={i + 1} />) : null}
      {highlight ? <Label x={230} y={270} size={17} fill={accent}>{NOTE[highlight]}</Label> : null}
    </svg>
  );
}

/**
 * The first request: browser on the left, server on the right. The question goes on top, the answer below, and (from step
 * "upgrade") the WebSocket line at the bottom. `wrong="noeio"` draws a question without EIO and its 400 answer in red.
 */
export function Handshake(props: { step: 'ask' | 'upgrade' | 'full' | 'numbered'; wrong?: 'noeio' }) {
  const { step, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const up = step === 'upgrade' || step === 'full';
  const ask = wrong ? danger : accent;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="คำถามแรกของ Socket.IO">
      <SketchRect seedKey="p9/hs/browser" x={14} y={30} w={90} h={230} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={59} y={145} size={16} weight={600}>browser</Label>
      <SketchRect seedKey="p9/hs/server" x={356} y={30} w={90} h={230} rounded stroke={server} strokeWidth={1.8} />
      <Label x={401} y={145} size={16} weight={600}>server</Label>
      <SketchArrow seedKey="p9/hs/req" x1={110} y1={92} x2={350} y2={92} stroke={ask} strokeWidth={2.6} />
      <Label x={230} y={50} size={16} fill={ask}>GET /socket.io/</Label>
      <Label x={230} y={72} size={16} fill={ask}>{wrong ? '?transport=polling' : '?EIO=4&transport=polling'}</Label>
      <SketchArrow seedKey="p9/hs/res" x1={350} y1={136} x2={110} y2={136} stroke={wrong ? danger : INK} strokeWidth={2} />
      <Label x={230} y={160} size={16} fill={wrong ? danger : INK}>{wrong ? '400' : '0{"sid":"…", …}'}</Label>
      {wrong ? <Label x={230} y={184} size={16} fill={danger}>Unsupported protocol version</Label> : null}
      {step === 'ask' && !wrong ? (
        <g>
          <SketchRect seedKey="p9/hs/ticket" x={160} y={196} w={140} h={44} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <Label x={230} y={218} size={17}>เลขคิว = sid</Label>
        </g>
      ) : null}
      {up ? (
        <g>
          <SketchLine seedKey="p9/hs/ws1" x1={104} y1={222} x2={356} y2={222} stroke={success} strokeWidth={3} />
          <SketchLine seedKey="p9/hs/ws2" x1={104} y1={232} x2={356} y2={232} stroke={success} strokeWidth={3} />
          <Label x={230} y={204} size={16} fill={success}>WebSocket · sid เดิม</Label>
          <Label x={230} y={290} size={16} fill={MUTED}>เริ่มที่ HTTP แล้วย้ายไปสาย</Label>
        </g>
      ) : null}
      {step === 'numbered' ? (
        <g>
          <Dot seed="hs" x={230} y={22} n={1} />
          <Dot seed="hs" x={318} y={160} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
