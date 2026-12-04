import { roleColour, SketchEllipse, SketchLine, SketchRect } from '../components';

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
      <SketchEllipse seedKey={`p10/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type GatewayStep = 'known' | 'class' | 'namespace' | 'providers' | 'all' | 'numbered';
export type GatewayHighlight = 'tag' | 'namespace' | 'providers';

/**
 * The server end of the Socket.IO line: browser on the left, the Nest server on the right, the gateway class inside it,
 * its namespace on the wire and its entry in the module's providers. Every element sits in the same place on every slide.
 * - known: what Part 09 left: the line reaches a gateway that was given (dashed)
 * - class: the given class becomes Lesson10Gateway with its @WebSocketGateway tag
 * - namespace: the wire is named /lesson10 and the class declares its namespace
 * - providers: the module's providers card appears with the class in it
 * - all: everything for the Summary; numbered: the same with dots 1 tag, 2 namespace, 3 providers
 * `wrong="noproviders"` draws the providers card empty and the class dashed in the danger colour, with the client's real error.
 */
export function Gateway(props: { step: GatewayStep; highlight?: GatewayHighlight; wrong?: 'noproviders' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const showClass = !known;
  const showNamespace = !known && (step === 'namespace' || step === 'providers' || step === 'all' || step === 'numbered');
  const showProviders = step === 'namespace' || step === 'providers' || step === 'all' || step === 'numbered';
  const tagLit = highlight === 'tag' || step === 'class';
  const namespaceLit = highlight === 'namespace' || step === 'namespace';
  const providersLit = highlight === 'providers' || step === 'providers';
  const bad = wrong === 'noproviders';
  const wireLabel = showNamespace ? '/lesson10' : 'Socket.IO';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="gateway ฝั่ง server: browser ต่อเข้า class ที่มี namespace และอยู่ใน providers">
      <SketchRect seedKey="p10/browser" x={14} y={112} w={88} h={104} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={58} y={164} size={16} weight={600}>browser</Label>

      <Label x={321} y={34} size={17} weight={600} fill={server}>server</Label>
      <SketchRect seedKey="p10/server" x={196} y={54} w={250} h={242} rounded stroke={server} strokeWidth={1.8} />
      <SketchLine seedKey="p10/wire" x1={102} y1={164} x2={212} y2={164} stroke={bad ? danger : namespaceLit ? accent : INK} strokeWidth={2.2} />
      <Label x={154} y={142} size={16} fill={bad ? danger : namespaceLit ? accent : MUTED}>{wireLabel}</Label>

      {known ? (
        <g>
          <SketchRect seedKey="p10/gateway/known" x={212} y={78} w={218} h={100} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <Label x={321} y={116} size={16} fill={MUTED}>class ที่ให้มา</Label>
          <Label x={321} y={146} size={16} fill={MUTED}>บท 09</Label>
        </g>
      ) : null}

      {showClass ? (
        <g>
          <SketchRect
            seedKey="p10/gateway"
            x={212}
            y={78}
            w={218}
            h={100}
            rounded
            stroke={bad ? danger : tagLit ? accent : server}
            strokeWidth={tagLit ? 2.6 : 1.8}
            fill={tagLit && !bad ? accent : undefined}
            dashed={bad}
          />
          <Label x={321} y={102} size={16} weight={tagLit ? 700 : 500} fill={bad ? danger : INK}>@WebSocketGateway</Label>
          <Label x={321} y={134} size={17} weight={600} fill={bad ? danger : INK}>Lesson10Gateway</Label>
          {showNamespace ? (
            <Label x={321} y={162} size={16} weight={namespaceLit ? 700 : 500} fill={namespaceLit ? accent : MUTED}>namespace: lesson10</Label>
          ) : null}
        </g>
      ) : null}

      {showProviders ? (
        <g>
          <SketchRect
            seedKey="p10/providers"
            x={212}
            y={192}
            w={218}
            h={76}
            rounded
            stroke={bad ? danger : providersLit ? accent : server}
            strokeWidth={providersLit ? 2.6 : 1.8}
            fill={providersLit && !bad ? accent : undefined}
            dashed={bad}
          />
          <Label x={321} y={214} size={16} weight={600} fill={bad ? danger : providersLit ? INK : server}>providers</Label>
          {bad ? (
            <Label x={321} y={240} size={16} fill={danger}>ไม่มี class นี้</Label>
          ) : (
            <Label x={321} y={240} size={16} fill={INK}>[Lesson10Gateway]</Label>
          )}
        </g>
      ) : null}

      {bad ? <Label x={230} y={316} size={16} fill={danger}>client ต่อไม่ได้: Invalid namespace</Label> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={218} y={102} n={1} />
          <Dot x={154} y={116} n={2} />
          <Dot x={226} y={214} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
