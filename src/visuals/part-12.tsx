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

function Dot(props: { x: number; y: number; n: number; seed: string }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p12/dot/${props.seed}/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type Highlight = 'io' | 'url' | 'namespace' | 'one';

/**
 * The address of io() and the channels of the gateway. Browser on the left, the server on the right with its two
 * channels: `/` (there on every server, no handler of ours) and `/lesson12` (ours, carrying `hello` and `ping`).
 * The address sits above the browser as two halves: url and the channel's name. Every element is in the same place
 * on every slide.
 * - ready: only the server and its channels; the browser is still empty
 * - connect: the address, the wire and the socket inside `/lesson12` (ping goes, pong comes back)
 * - numbered: dots 1–3 in the order the parts slides take them (the address, the server, the channel)
 * `highlight` lights one piece; `wrong="nonamespace"` sends the socket to the empty `/`,
 * `wrong="badnamespace"` aims at a channel this server does not have.
 */
export function NamespaceLine(props: { step: 'ready' | 'connect' | 'numbered'; highlight?: Highlight; wrong?: 'nonamespace' | 'badnamespace' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const present = step !== 'ready';
  const litAddress = highlight === 'io';
  const litUrl = litAddress || highlight === 'url';
  const litStripChannel = litAddress || highlight === 'namespace';
  const litChannel = litAddress || highlight === 'namespace' || highlight === 'one' || (present && !wrong);
  const socketInMain = wrong === 'nonamespace';
  const socketInChannel = present && !wrong;
  const exchange = present && !wrong;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ที่อยู่ของ io() กับช่องของ gateway">
      {present ? (
        <g>
          <Label x={86} y={31} size={17} anchor="end" weight={litAddress ? 700 : 500} fill={litAddress ? accent : INK}>io(</Label>
          <SketchRect
            seedKey="p12/addr/url"
            x={92}
            y={12}
            w={104}
            h={38}
            rounded
            stroke={litUrl ? accent : INK}
            strokeWidth={litUrl ? 2.6 : 1.8}
            fill={litUrl ? accent : undefined}
          />
          <Label x={144} y={31} weight={litUrl ? 700 : 500}>url</Label>
          {wrong === 'nonamespace' ? (
            <g>
              <SketchRect seedKey="p12/addr/none" x={196} y={12} w={132} h={38} rounded stroke={danger} strokeWidth={1.8} dashed />
              <Label x={262} y={31} fill={danger}>ไม่มีชื่อช่อง</Label>
            </g>
          ) : (
            <g>
              <SketchRect
                seedKey="p12/addr/channel"
                x={196}
                y={12}
                w={112}
                h={38}
                rounded
                stroke={wrong === 'badnamespace' ? danger : accent}
                strokeWidth={litStripChannel ? 2.6 : 1.8}
                fill={litStripChannel ? accent : undefined}
              />
              <Label x={252} y={31} weight={litStripChannel ? 700 : 500} fill={wrong === 'badnamespace' ? danger : INK}>
                {wrong === 'badnamespace' ? '/lesson13' : '/lesson12'}
              </Label>
            </g>
          )}
          <Label x={wrong === 'nonamespace' ? 336 : 314} y={31} size={17} anchor="start" weight={litAddress ? 700 : 500} fill={litAddress ? accent : INK}>)</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p12/browser" x={14} y={76} w={88} h={230} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={58} y={64} weight={600} fill={browser}>browser</Label>
      <SketchRect seedKey="p12/server" x={248} y={76} w={198} h={230} rounded stroke={highlight === 'url' ? accent : server} strokeWidth={highlight === 'url' ? 2.6 : 1.8} />
      <Label x={347} y={64} weight={600} fill={server}>server</Label>

      {step === 'ready' ? (
        <g>
          <SketchRect seedKey="p12/empty" x={27} y={166} w={62} h={28} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <Label x={58} y={181} fill={MUTED}>ยังไม่มี</Label>
        </g>
      ) : null}

      <SketchRect
        seedKey="p12/channel/main"
        x={260}
        y={88}
        w={174}
        h={66}
        rounded
        stroke={socketInMain ? danger : MUTED}
        strokeWidth={socketInMain ? 2.4 : 1.6}
        fill={socketInMain ? danger : highlight === 'one' ? MUTED : undefined}
        dashed
      />
      <Label x={272} y={106} size={18} anchor="start" fill={socketInMain ? danger : MUTED}>/</Label>
      <Label x={272} y={132} anchor="start" fill={socketInMain ? danger : MUTED}>
        {socketInMain ? 'ไม่มีใครตอบ' : highlight === 'one' ? 'ไม่เห็น' : 'ว่าง'}
      </Label>
      {socketInMain ? <SketchEllipse seedKey="p12/socket/main" cx={414} cy={119} w={26} h={26} stroke={danger} strokeWidth={2} fill={danger} /> : null}

      <SketchRect
        seedKey="p12/channel/lesson12"
        x={260}
        y={162}
        w={174}
        h={132}
        rounded
        stroke={litChannel ? accent : server}
        strokeWidth={litChannel ? 2.4 : 1.8}
        fill={litChannel ? accent : undefined}
      />
      <Label x={272} y={182} size={17} anchor="start" weight={600}>/lesson12</Label>
      <SketchRect seedKey="p12/tag/hello" x={272} y={196} w={72} h={28} rounded stroke={server} strokeWidth={1.6} />
      <Label x={308} y={210}>hello</Label>
      <SketchRect seedKey="p12/tag/ping" x={352} y={196} w={72} h={28} rounded stroke={server} strokeWidth={1.6} />
      <Label x={388} y={210}>ping</Label>
      {socketInChannel ? (
        <g>
          <Label x={398} y={266} anchor="end">socket</Label>
          <SketchEllipse seedKey="p12/socket/channel" cx={412} cy={266} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
        </g>
      ) : null}

      {exchange ? (
        <g>
          <SketchArrow seedKey="p12/wire/in" x1={102} y1={226} x2={244} y2={226} stroke={accent} strokeWidth={2.6} />
          <Label x={174} y={208} fill={accent}>ping</Label>
          <SketchArrow seedKey="p12/wire/out" x1={244} y1={252} x2={102} y2={252} stroke={INK} strokeWidth={2} />
          <Label x={174} y={270} fill={INK}>pong</Label>
        </g>
      ) : null}

      {wrong === 'nonamespace' ? (
        <g>
          <SketchArrow seedKey="p12/wire/lost" x1={102} y1={226} x2={244} y2={226} stroke={danger} strokeWidth={2.6} />
          <Label x={174} y={208} fill={danger}>ping</Label>
        </g>
      ) : null}

      {wrong === 'badnamespace' ? (
        <g>
          <SketchArrow seedKey="p12/wire/stop" x1={102} y1={226} x2={226} y2={226} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="p12/x/1" x1={232} y1={218} x2={248} y2={234} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="p12/x/2" x1={248} y1={218} x2={232} y2={234} stroke={danger} strokeWidth={2.6} />
          <Label x={174} y={204} fill={danger}>ต่อไม่ติด</Label>
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot seed="line" x={30} y={31} n={1} />
          <Dot seed="line" x={170} y={31} n={2} />
          <Dot seed="line" x={276} y={258} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
