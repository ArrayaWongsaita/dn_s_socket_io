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
      <SketchEllipse seedKey={`p35/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The three lines into the namespace, in the order the slides take them: the sender, its other tab, another person. */
const ROWS = [
  { key: 'a', y: 96, name: 'แท็บ A', sub: 'คนส่ง', subWrong: 'ได้ของตัวเอง' },
  { key: 'a2', y: 176, name: 'แท็บ A2', sub: 'อีกแท็บของ A', other: true },
  { key: 'b', y: 256, name: 'แท็บ B', sub: 'คนอื่น' },
];
const TAB = { x: 12, w: 132, h: 68 };
const TAB_END = TAB.x + TAB.w;
const BOX = { x: 300, y: 48, w: 148, h: 242 };
const RING = { x: BOX.x - 14, y: 82, w: 28, h: 28 };
const CUT_X = 252;
const LABEL_X = 230;

export type ShoutStep = 'known' | 'trace' | 'other';
export type ShoutHighlight = 'client' | 'broadcast' | 'emit';
export type ShoutWrong = 'namespace' | 'server';

/**
 * One drawing for the whole Part: the tabs of the namespace on the left, the server on the right, and one event running
 * from the server into a tab. Every element sits in the same place on every slide; a step only adds or lights one thing.
 * - known: what Part 34 does — `server.emit` sends `shout` down every line, the sender's included
 * - trace: the same fan-out, now `shout:notice`, with the sender's line cut ("ยกเว้น") at its own socket
 * - other: the sender's other tab arrives and receives too — the exception is a socket, not a person
 * `numbered` puts the three part numbers on the picture, in slide order. `highlight` lights one part:
 * `client` the sender's socket on the server side, `broadcast` the cut, `emit` the send and its event name.
 * `wrong` draws a mistake in the danger colour: `namespace` (no `broadcast` there, so nothing leaves) or `server`
 * (the notice sent with `server.emit`, so the sender gets its own).
 */
export function ShoutNotice(props: { step: ShoutStep; highlight?: ShoutHighlight; wrong?: ShoutWrong; numbered?: boolean }) {
  const { step, highlight, wrong, numbered } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const known = step === 'known';
  const withOther = step === 'other';
  const noBroadcast = wrong === 'namespace';
  const sentByServer = wrong === 'server';
  const event = known ? 'shout' : 'shout:notice';

  const litClient = highlight === 'client';
  const litCut = highlight === 'broadcast';
  const litEmit = highlight === 'emit';
  const dim = (own: boolean) => (highlight && !own ? 0.45 : 1);

  const box = noBroadcast ? danger : server;
  const receives = (key: string) => {
    if (noBroadcast) return false;
    if (sentByServer) return true;
    if (known) return true;
    return key !== 'a';
  };
  const rows = ROWS.filter((row) => !row.other || withOther);
  const cut = !known && !noBroadcast && !sentByServer;

  /** The ring (the sender's socket) and the cut are the two parts a `highlight` can light. */
  const ringOpacity = highlight === 'emit' ? 0.45 : 1;
  const cutOpacity = highlight === 'client' || highlight === 'emit' ? 0.45 : 1;
  const tabOpacity = (key: string) => (highlight === 'client' && key !== 'a' ? 0.45 : 1);
  const arrowWeight = highlight === 'emit' ? 3 : highlight === 'broadcast' ? 2.6 : 1.8;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่ง event ให้แท็บใน namespace ยกเว้นแท็บที่ส่งมา">
      <SketchRect seedKey="p35/server" x={BOX.x} y={BOX.y} w={BOX.w} h={BOX.h} rounded stroke={box} strokeWidth={noBroadcast ? 3 : 1.8} fill={noBroadcast ? danger : undefined} />
      <Label x={374} y={244} size={20} weight={600}>server</Label>
      <Label x={374} y={278} size={16} fill={MUTED}>/lesson35</Label>
      {noBroadcast ? (
        <Label x={374} y={170} fill={danger} weight={600}>ไม่มี broadcast</Label>
      ) : null}

      {cut ? (
        <g opacity={cutOpacity}>
          <SketchLine seedKey="p35/cut" x1={RING.x} y1={96} x2={CUT_X} y2={96} stroke={litCut ? accent : MUTED} strokeWidth={litCut ? 3 : 1.8} dashed />
          <SketchLine seedKey="p35/bar" x1={CUT_X} y1={87} x2={CUT_X} y2={105} stroke={litCut ? accent : MUTED} strokeWidth={3} />
          <Label x={200} y={96} fill={litCut ? accent : MUTED} weight={litCut ? 600 : undefined}>ยกเว้น</Label>
        </g>
      ) : null}

      {!known && !noBroadcast ? (
        <g opacity={ringOpacity}>
          <SketchRect seedKey="p35/client" x={RING.x} y={RING.y} w={RING.w} h={RING.h} rounded stroke={litClient ? accent : server} strokeWidth={litClient ? 2.6 : 1.6} fill={litClient ? accent : undefined} />
          <Label x={330} y={96} anchor="start" fill={litClient ? accent : INK} weight={600}>client</Label>
        </g>
      ) : null}

      {rows.map((row) => {
        const got = receives(row.key);
        const mine = row.key === 'a';
        return (
          <g key={row.key} opacity={tabOpacity(row.key)}>
            <SketchRect
              seedKey={`p35/tab/${row.key}`}
              x={TAB.x}
              y={row.y - TAB.h / 2}
              w={TAB.w}
              h={TAB.h}
              rounded
              dashed={mine && sentByServer}
              stroke={mine && sentByServer ? danger : browser}
              strokeWidth={mine && sentByServer ? 2.6 : 1.8}
              fill={mine && sentByServer ? danger : undefined}
            />
            <Label x={TAB.x + TAB.w / 2} y={row.y - 8} size={18} weight={600} fill={mine && sentByServer ? danger : INK}>{row.name}</Label>
            <Label
              x={TAB.x + TAB.w / 2}
              y={row.y + 18}
              fill={mine && sentByServer ? danger : MUTED}
              weight={mine && sentByServer ? 600 : undefined}
            >
              {mine && sentByServer ? row.subWrong! : row.sub}
            </Label>
            {got ? (
              <>
                <SketchArrow
                  seedKey={`p35/send/${row.key}`}
                  x1={mine && !known && !noBroadcast ? RING.x : BOX.x}
                  y1={row.y}
                  x2={TAB_END}
                  y2={row.y}
                  stroke={sentByServer ? danger : accent}
                  strokeWidth={arrowWeight}
                />
                <Label x={LABEL_X} y={row.y - 20} fill={sentByServer ? danger : accent} weight={litEmit ? 600 : undefined}>
                  {event}
                </Label>
              </>
            ) : null}
          </g>
        );
      })}

      {noBroadcast ? <Label x={374} y={205} fill={danger}>ไม่ได้ส่ง</Label> : null}

      {numbered ? (
        <g>
          <Dot x={330} y={74} n={1} />
          <Dot x={270} y={124} n={2} />
          <Dot x={252} y={292} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
