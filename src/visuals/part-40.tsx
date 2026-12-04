import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#8a8a8a';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p40/dot/${props.n}`} cx={props.x} cy={props.y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The address written in its general form, so no slide carries the exercise's own namespace. */
function Address(props: { x: number; y: number; highlight?: 'url' | 'tail' | 'bus'; wrong?: boolean }) {
  const { x, y, highlight, wrong } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  if (wrong) {
    return (
      <g>
        <Label x={x} y={y - 28} fill={danger}>{'io(url, {'}</Label>
        <Label x={x} y={y - 2} fill={danger}>{'namespace})'}</Label>
      </g>
    );
  }
  return (
    <text x={x} y={y} fontSize={16} fill={INK} textAnchor="middle" dominantBaseline="middle">
      <tspan fill={highlight === 'url' ? accent : INK} fontWeight={highlight === 'url' ? 700 : undefined}>{'<url>'}</tspan>
      <tspan>/</tspan>
      <tspan fill={highlight === 'tail' ? accent : INK} fontWeight={highlight === 'tail' ? 700 : undefined}>{'<ns>'}</tspan>
    </text>
  );
}

/**
 * One drawing for the whole Part: the browser on the left holding one socket per channel, the server on the right with
 * one channel per namespace, and one line between them that every socket rides. Every element sits in the same place on
 * every slide.
 * - step: "one" is Part 39 (one socket, the other channel idle), "two" adds the second socket on the same line.
 * - trace: `who` asked on the news socket and its answer, both on the news row of the line.
 * - highlight: the url part of the addresses (which server, so which line), or the line itself.
 * - numbered: the two parts of an address dotted in the order the parts slides take them.
 * - wrong: the namespace left out of the address or put in the options (`options`), or the news channel disconnected
 *   before the second one is opened (`disconnect`), drawn in the danger colour.
 */
export function SharedLine(props: {
  step?: 'one' | 'two';
  trace?: boolean;
  numbered?: boolean;
  highlight?: 'url' | 'tail' | 'bus';
  wrong?: 'options' | 'disconnect';
}) {
  const { step = 'two', trace, numbered, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const both = step === 'two';
  const dead = wrong === 'disconnect';
  const busLit = highlight === 'bus';
  const description = both
    ? 'หน้าเว็บถือ socket ช่องละตัว สอง socket ใช้สายเส้นเดียวไปยัง server ที่มีสองช่อง'
    : 'หน้าเว็บถือ socket ตัวเดียว ต่อได้ทีละช่อง';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p40/browser" x={14} y={40} w={130} h={244} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={79} y={62} size={17} weight={600}>หน้าเว็บ</Label>

      <SketchRect seedKey="p40/server" x={316} y={40} w={130} h={244} rounded stroke={server} strokeWidth={1.8} />
      <Label x={381} y={62} size={17} weight={600}>server</Label>

      {/* the line both sockets ride */}
      <SketchLine
        seedKey="p40/bus"
        x1={236}
        y1={104}
        x2={236}
        y2={238}
        stroke={busLit ? accent : browser}
        strokeWidth={busLit ? 5 : 3.4}
      />
      <Label x={236} y={262} fill={busLit ? accent : MUTED}>สายเดียว</Label>

      {/* the news row: a socket, its address, the line to its channel */}
      <SketchRect
        seedKey="p40/socket/news"
        x={20}
        y={84}
        w={118}
        h={80}
        rounded
        stroke={dead ? danger : browser}
        strokeWidth={dead ? 2.6 : 1.8}
      />
      <Label x={79} y={104} fill={dead ? danger : INK}>socket news</Label>
      <Address x={79} y={156} highlight={highlight} wrong={wrong === 'options'} />
      <SketchLine
        seedKey="p40/link/news"
        x1={144}
        y1={124}
        x2={316}
        y2={124}
        stroke={dead || wrong === 'options' ? MUTED : browser}
        strokeWidth={1.8}
        dashed={dead || wrong === 'options'}
      />
      {wrong ? null : (
        <SketchEllipse seedKey="p40/joint/news" cx={236} cy={124} w={9} h={9} stroke={browser} strokeWidth={1.6} fill={browser} />
      )}
      <SketchRect
        seedKey="p40/channel/news"
        x={320}
        y={84}
        w={118}
        h={80}
        rounded
        stroke={wrong === 'options' ? MUTED : server}
        strokeWidth={1.8}
        dashed={wrong === 'options'}
      />
      <Label x={379} y={124} size={17} fill={wrong === 'options' ? MUTED : INK}>ช่อง news</Label>

      {/* the sports row, from the step that holds a second socket */}
      {both ? (
        <g>
          <SketchRect seedKey="p40/socket/sports" x={20} y={178} w={118} h={80} rounded stroke={browser} strokeWidth={1.8} />
          <Label x={79} y={198}>socket sports</Label>
          <Address x={79} y={250} highlight={highlight} />
          <SketchLine seedKey="p40/link/sports" x1={144} y1={218} x2={316} y2={218} stroke={browser} strokeWidth={1.8} />
        </g>
      ) : null}
      {both ? (
        <SketchEllipse seedKey="p40/joint/sports" cx={236} cy={218} w={9} h={9} stroke={browser} strokeWidth={1.6} fill={browser} />
      ) : null}
      <SketchRect
        seedKey="p40/channel/sports"
        x={320}
        y={178}
        w={118}
        h={80}
        rounded
        stroke={both ? server : MUTED}
        strokeWidth={1.8}
        dashed={!both}
      />
      <Label x={379} y={218} size={17} fill={both ? INK : MUTED}>ช่อง sports</Label>

      {/* one question traced through the news row: asked on its socket, answered to that socket only */}
      {trace ? (
        <g>
          <SketchArrow seedKey="p40/trace/ask" x1={148} y1={124} x2={312} y2={124} stroke={accent} strokeWidth={3.2} />
          <Label x={196} y={104} fill={accent}>who</Label>
          <SketchArrow seedKey="p40/trace/reply" x1={312} y1={146} x2={148} y2={146} stroke={success} strokeWidth={2.8} />
          <Label x={196} y={166} fill={success}>news</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={54} y={131} n={1} />
          <Dot x={104} y={131} n={2} />
        </g>
      ) : null}

      {wrong === 'options' ? (
        <g>
          <SketchArrow seedKey="p40/wrong/option" x1={148} y1={124} x2={232} y2={124} stroke={danger} strokeWidth={2.4} dashed />
          <Label x={196} y={104} fill={danger}>ช่อง /</Label>
        </g>
      ) : null}

      {dead ? <Label x={184} y={104} fill={danger}>ตัดไปแล้ว</Label> : null}
    </svg>
  );
}
