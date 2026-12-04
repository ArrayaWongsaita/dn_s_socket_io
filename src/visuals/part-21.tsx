import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: {
  x: number;
  y: number;
  children: string;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
}) {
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
      <SketchEllipse seedKey={`p21/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type CardLook = { fill?: string; stroke?: string; labelFill?: string; dashed?: boolean; muted?: boolean; thick?: boolean };

function Card(props: { y: number; label: string; look: CardLook }) {
  const { y, label, look } = props;
  const stroke = look.stroke ?? INK;
  return (
    <g>
      <SketchRect
        seedKey={`p21/card/${y}`}
        x={196}
        y={y}
        w={248}
        h={40}
        rounded
        stroke={stroke}
        strokeWidth={look.thick ? 2.6 : 1.6}
        fill={look.fill}
        dashed={look.dashed}
      />
      <Label x={320} y={y + 20} fill={look.labelFill ?? (look.muted ? MUTED : stroke)}>{label}</Label>
    </g>
  );
}

export type ListenersStep = 'known' | 'trace' | 'list' | 'numbered' | 'off' | 'offAll';
export type ListenersHighlight = 'on' | 'event' | 'handler';
export type ListenersWrong = 'new' | 'twice';

/**
 * One drawing for the whole Part: the server on the left, the store that holds the socket under it, and on the right
 * the socket's list of listeners, a card each. Every element sits in the same place on every slide.
 * - known: the socket connected in the store (which crosses renders), with the one listener the given init hung on it
 * - trace: one `announce` arrives, its listener runs (accent outline) and the news lands in the store (accent fill)
 * - list: a second listener of the same `announce` is in the list; each `.on` call adds one card
 * - numbered: dots 1-4 for the four parts (socket, .on, event, handler)
 * - off: the second `announce` card is taken out, the other one stays
 * - offAll: every card of the list is cleared
 * `highlight` lights one piece; `wrong` draws a mistake in the danger colour.
 */
export function Listeners(props: { step: ListenersStep; highlight?: ListenersHighlight; wrong?: ListenersWrong }) {
  const { step, highlight, wrong } = props;
  const store = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');

  const connected = step !== 'known';
  const allClear = step === 'offAll';
  const numbered = step === 'numbered';
  const second = step === 'list' || step === 'off' || step === 'offAll' || wrong !== undefined;
  const onCard = highlight === 'handler';
  const onName = highlight === 'event';
  const onSecond = highlight === 'on' && step === 'list' && !wrong;
  const newFunction = wrong === 'new';
  const twice = wrong === 'twice';
  const tracing = step === 'trace' && !highlight && !wrong;
  const taken = step === 'off';

  const plain: CardLook = {};
  const ghost: CardLook = { stroke: neutral, dashed: true, muted: true };

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่ง event มาที่ socket ใน store แล้วเรียก listener ในรายการ">
      <SketchRect seedKey="p21/server" x={14} y={14} w={96} h={44} rounded stroke={server} strokeWidth={1.8} />
      <Label x={62} y={36} size={17} weight={600} fill={server}>server</Label>
      <Label x={320} y={28} fill={MUTED}>listener ของ socket</Label>

      <SketchRect seedKey="p21/store" x={14} y={84} w={96} h={96} rounded stroke={store} strokeWidth={1.8} />
      <Label x={62} y={102} fill={MUTED}>store</Label>
      <SketchRect seedKey="p21/socket" x={26} y={116} w={72} h={36} rounded stroke={store} strokeWidth={2} />
      <Label x={62} y={134} weight={600} fill={store}>socket</Label>
      <Label x={62} y={198} fill={MUTED}>ข้าม render</Label>

      {connected ? (
        <g>
          <SketchArrow seedKey="p21/event" x1={62} y1={60} x2={62} y2={82} stroke={onName ? accent : INK} strokeWidth={onName ? 2.8 : 1.8} />
          <Label x={76} y={70} anchor="start" fill={onName ? accent : INK} weight={onName ? 600 : undefined}>announce</Label>
        </g>
      ) : (
        <g>
          <SketchLine seedKey="p21/idle" x1={62} y1={60} x2={62} y2={82} stroke={neutral} strokeWidth={1.4} dashed />
          <Label x={76} y={70} anchor="start" fill={success}>ต่อแล้ว</Label>
        </g>
      )}

      <SketchArrow seedKey="p21/call" x1={114} y1={112} x2={190} y2={112} stroke={INK} strokeWidth={1.8} />
      {connected && !numbered ? <Label x={152} y={132}>เรียก</Label> : null}

      <Card y={44} label={allClear ? 'connect · ถอดแล้ว' : 'connect · ตั้งสถานะ'} look={allClear ? ghost : plain} />

      {connected ? (
        allClear ? (
          <Card y={92} label="announce · ถอดแล้ว" look={ghost} />
        ) : taken ? (
          <Card y={92} label="announce · เก็บข่าว" look={plain} />
        ) : (
          <Card
            y={92}
            label="announce · เก็บข่าว"
            look={{
              fill: onCard ? accent : undefined,
              stroke: onCard || tracing ? accent : INK,
              labelFill: onName || onCard ? accent : INK,
              thick: onCard || tracing,
            }}
          />
        )
      ) : null}

      {second ? (
        allClear ? (
          <Card y={140} label="announce · ถอดแล้ว" look={ghost} />
        ) : newFunction ? (
          <Card y={140} label="announce · เก็บข่าว" look={plain} />
        ) : taken ? (
          <Card y={140} label="ถอดออกแล้ว" look={ghost} />
        ) : twice ? (
          <Card y={140} label="announce · เก็บข่าว" look={{ stroke: danger, dashed: true, thick: true }} />
        ) : (
          <Card
            y={140}
            label="announce · เก็บข่าว"
            look={onSecond ? { stroke: accent, labelFill: accent, thick: true } : plain}
          />
        )
      ) : null}

      {newFunction ? <Card y={188} label="function ใหม่ · ถอดไม่ได้" look={{ stroke: danger, dashed: true, thick: true }} /> : null}

      {connected ? (
        <g>
          <SketchRect
            seedKey="p21/news"
            x={196}
            y={244}
            w={248}
            h={48}
            rounded
            stroke={twice ? danger : accent}
            strokeWidth={twice ? 2.4 : 1.6}
            fill={tracing ? accent : twice ? danger : undefined}
          />
          <Label x={320} y={268} fill={twice ? danger : INK}>{twice ? 'ข่าว: ข่าวใหม่, ข่าวใหม่' : "ข่าว: 'ข่าวใหม่'"}</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={62} y={164} n={1} />
          <Dot x={150} y={94} n={2} />
          <Dot x={176} y={70} n={3} />
          <Dot x={420} y={112} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
