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
      <SketchEllipse seedKey={`p34/dot/${props.seed}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>
        {String(props.n)}
      </Label>
    </g>
  );
}

type Step = 'one' | 'all' | 'numbered';
type Highlight = 'server' | 'emit' | 'sender';

const TABS = [
  { name: 'แท็บ A', y: 100 },
  { name: 'แท็บ B', y: 222 },
];

/**
 * One drawing for the whole Part: the server on the left, two browser tabs inside the `/lesson34` namespace on the right,
 * and the namespace handle `this.server` between them. Every element sits in the same place on every slide.
 * - one: what the learner has today, tab A asks and gets the ack back alone; B sees nothing
 * - all: the server emits once and every tab gets "hi", including the sender (tab A is marked "คนส่ง")
 * - numbered: all with dots 1 (this.server) and 2 (the fan out)
 * `highlight` lights the namespace handle (`server`), the fan (`emit`) or the sender tab (`sender`);
 * `wrong="single"` draws the mistake: only tab A gets it, through `client.emit`, in the danger colour.
 */
export function FanOut({ step = 'all', highlight, wrong }: { step?: Step; highlight?: Highlight; wrong?: 'single' }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const one = step === 'one';
  const single = wrong === 'single';
  const showHub = !one;
  const litServer = highlight === 'server';
  const litEmit = highlight === 'emit';
  const markSender = !one && !single && (highlight === undefined || highlight === 'sender' || step === 'numbered');
  const question = one ? 'ถาม' : 'shout: hi';
  const label = single
    ? 'ส่งจาก socket เดียว แท็บ B ไม่ได้รับ'
    : one
      ? 'แท็บ A ถาม server แล้วได้ ack กลับมาคนเดียว'
      : 'server ส่ง event ถึงทุกแท็บใน namespace';

  const status = (index: number) => {
    if (single) return index === 0 ? 'hi' : 'ไม่ได้รับ';
    if (one) return index === 0 ? 'ได้' : 'ไม่เห็น';
    return 'hi';
  };
  const statusColour = (index: number) => {
    if (single) return index === 0 ? accent : danger;
    if (one) return index === 0 ? success : MUTED;
    return accent;
  };

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={label}>
      <SketchRect seedKey="p34/server" x={14} y={40} w={100} h={160} rounded stroke={server} strokeWidth={2} />
      <Label x={64} y={120} size={18} weight={600}>
        server
      </Label>

      <SketchRect
        seedKey="p34/namespace"
        x={176}
        y={20}
        w={270}
        h={286}
        rounded
        dashed
        stroke={litServer ? server : MUTED}
        strokeWidth={litServer ? 2.6 : 1.4}
        fill={litServer ? server : undefined}
      />
      <Label x={311} y={292} size={16} fill={litServer ? server : MUTED} weight={litServer ? 600 : 500}>
        namespace /lesson34
      </Label>

      <SketchArrow seedKey="p34/ask" x1={320} y1={84} x2={114} y2={60} stroke={accent} strokeWidth={2} />
      <Label x={217} y={56} size={16} fill={accent}>
        {question}
      </Label>

      {one ? (
        <g>
          <SketchArrow seedKey="p34/ack" x1={114} y1={104} x2={316} y2={104} stroke={accent} strokeWidth={2.2} />
          <Label x={217} y={90} size={16} fill={accent}>
            ack
          </Label>
        </g>
      ) : null}

      {showHub ? (
        <g>
          <SketchLine seedKey="p34/nest-line" x1={114} y1={158} x2={188} y2={158} stroke={server} strokeWidth={litServer ? 3 : 2} />
          <Label x={145} y={118} size={16} fill={litServer ? server : MUTED} weight={litServer ? 600 : 500}>
            Nest
          </Label>
          <Label x={145} y={138} size={16} fill={litServer ? server : MUTED} weight={litServer ? 600 : 500}>
            ใส่ให้
          </Label>
          <SketchRect
            seedKey="p34/hub"
            x={188}
            y={140}
            w={96}
            h={36}
            rounded
            stroke={server}
            strokeWidth={litServer ? 2.8 : 1.8}
            fill={litServer ? server : undefined}
          />
          <Label x={236} y={158} size={16} weight={litServer ? 700 : 500}>
            this.server
          </Label>
        </g>
      ) : null}

      {!one && !single ? (
        <g>
          <SketchLine seedKey="p34/fan-trunk" x1={284} y1={158} x2={296} y2={158} stroke={accent} strokeWidth={litEmit ? 3.2 : 2.4} />
          {TABS.map((tab, index) => (
            <SketchArrow
              key={tab.name}
              seedKey={`p34/fan/${index}`}
              x1={296}
              y1={158}
              x2={316}
              y2={tab.y}
              stroke={accent}
              strokeWidth={litEmit ? 3.2 : 2.4}
            />
          ))}
        </g>
      ) : null}

      {single ? (
        <g>
          <SketchArrow seedKey="p34/single" x1={114} y1={104} x2={316} y2={104} stroke={danger} strokeWidth={3} />
          <Label x={250} y={90} size={16} fill={danger} weight={600}>
            client.emit
          </Label>
        </g>
      ) : null}

      {markSender ? (
        <Label x={379} y={54} size={16} weight={700} fill={success}>
          คนส่ง
        </Label>
      ) : null}

      {TABS.map((tab, index) => {
        const sender = markSender && index === 0;
        return (
          <g key={tab.name}>
            <SketchRect
              seedKey={`p34/tab/${index}`}
              x={320}
              y={tab.y - 32}
              w={118}
              h={64}
              rounded
              stroke={sender ? success : browser}
              strokeWidth={sender ? 2.6 : 2}
              fill={sender ? success : undefined}
            />
            <Label x={379} y={tab.y - 13} size={16} weight={sender ? 700 : 600} fill={sender ? success : INK}>
              {tab.name}
            </Label>
            <Label x={379} y={tab.y + 13} size={16} weight={litEmit && !one && !single ? 700 : 500} fill={statusColour(index)}>
              {status(index)}
            </Label>
          </g>
        );
      })}

      {step === 'numbered' ? (
        <g>
          <Dot x={151} y={158} n={1} seed="1" />
          <Dot x={296} y={158} n={2} seed="2" />
        </g>
      ) : null}
    </svg>
  );
}
