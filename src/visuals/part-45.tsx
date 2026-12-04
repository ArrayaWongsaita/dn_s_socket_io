import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="central" fontWeight={weight}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p45/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type ChatStep = 'joined' | 'trace' | 'numbered';
export type ChatHighlight = 'server' | 'room' | 'event' | 'payload';
export type ChatWrong = 'skipSender' | 'everyone';

/**
 * One drawing for the whole Part: server at the top with the names it keeps, the event that comes in on the left,
 * the event that goes out under the server, and the two rooms with their tabs at the bottom.
 * Every element sits in the same place on every slide.
 * - joined: what the learner has after Parts 43–44: two rooms, each tab inside one, the ack done
 * - trace: one message traced: `chat:send` in, `chat:message` out to a and b, c in the other room untouched
 * - numbered: trace with the four parts of the call numbered in slide order
 * `highlight` lights one part; `wrong` draws a mistake in the danger colour.
 */
export function ChatSend(props: { step?: ChatStep; highlight?: ChatHighlight; wrong?: ChatWrong }) {
  const { step = 'trace', highlight, wrong } = props;
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const dim = roleColour('neutral');
  const joined = step === 'joined';
  const litServer = highlight === 'server';
  const litRoom = highlight === 'room';
  const litEvent = highlight === 'event';
  const litPayload = highlight === 'payload';
  const skipSender = wrong === 'skipSender';
  const everyone = wrong === 'everyone';

  const incoming = litEvent ? dim : accent;
  const generalStroke = litRoom ? accent : success;
  const otherStroke = everyone ? danger : joined ? success : dim;
  const tabA = skipSender ? danger : browser;
  const tabB = browser;
  const tabC = everyone ? danger : browser;
  const labelC = joined || everyone ? INK : dim;

  const aria = joined
    ? 'แท็บ a กับ b เข้าห้อง general และ c อยู่ในห้อง other server เก็บชื่อของแต่ละแท็บไว้'
    : skipSender
      ? 'แท็บ a ส่งข้อความเข้าห้อง general แต่แท็บ a ไม่เห็นข้อความของตัวเอง'
      : everyone
        ? 'แท็บ a ส่งข้อความเข้าห้อง general แต่แท็บ c ที่อยู่ห้อง other ได้ข้อความนั้นด้วย'
        : 'แท็บ a ส่ง chat:send ให้ server แล้ว server ส่ง chat:message ให้ทุกคนในห้อง general รวมแท็บ a';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={aria}>
      <SketchRect seedKey="p45/server" x={166} y={12} w={148} h={66} rounded stroke={litServer ? accent : server} strokeWidth={litServer ? 3 : 1.8} fill={server} />
      <Label x={240} y={34} size={18} weight={600}>server</Label>
      <Label x={240} y={61} fill={litPayload ? accent : INK} weight={litPayload ? 600 : undefined}>ชื่อ a, b, c</Label>

      {joined ? null : (
        <g>
          <SketchLine seedKey="p45/in-up" x1={87} y1={104} x2={87} y2={45} stroke={incoming} strokeWidth={2} />
          <SketchArrow seedKey="p45/in-top" x1={87} y1={45} x2={162} y2={45} stroke={incoming} strokeWidth={2} />
          <SketchRect seedKey="p45/in" x={20} y={104} w={134} h={64} rounded stroke={incoming} strokeWidth={litEvent ? 1.4 : 2} fill={litEvent ? undefined : accent} />
          <Label x={87} y={124} size={17} weight={600} fill={litEvent ? dim : INK}>chat:send</Label>
          <Label x={87} y={152} fill={litEvent ? dim : litRoom ? accent : INK} weight={litRoom ? 600 : undefined}>general · hi</Label>
        </g>
      )}

      {joined ? null : (
        <g>
          <SketchArrow seedKey="p45/emit" x1={240} y1={78} x2={240} y2={100} stroke={accent} strokeWidth={2} />
          <SketchRect seedKey="p45/out" x={166} y={104} w={148} h={64} rounded stroke={accent} strokeWidth={litEvent || litPayload ? 3 : 2} fill={accent} />
          <Label x={240} y={124} size={17} weight={600} fill={litEvent ? accent : INK}>chat:message</Label>
          <Label x={240} y={152} weight={litPayload ? 600 : undefined} fill={litPayload ? accent : INK}>a: hi</Label>
        </g>
      )}

      {joined ? null : (
        <g>
          <SketchArrow seedKey="p45/deliver-b" x1={240} y1={168} x2={218} y2={238} stroke={accent} strokeWidth={litServer ? 2.8 : 2} />
          {skipSender ? null : (
            <SketchArrow seedKey="p45/deliver-a" x1={196} y1={168} x2={81} y2={238} stroke={accent} strokeWidth={litServer ? 2.8 : 2} />
          )}
        </g>
      )}

      {skipSender ? (
        <g>
          <SketchArrow seedKey="p45/skip" x1={196} y1={168} x2={81} y2={205} stroke={danger} strokeWidth={2} dashed />
          <Label x={32} y={198} fill={danger} weight={600}>ไม่เห็น</Label>
        </g>
      ) : null}

      {everyone ? (
        <g>
          <SketchArrow seedKey="p45/everyone" x1={290} y1={168} x2={381} y2={236} stroke={danger} strokeWidth={2} />
          <Label x={404} y={190} fill={danger} weight={600}>ได้ด้วย</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p45/general" x={14} y={216} w={284} h={100} rounded dashed stroke={generalStroke} strokeWidth={litRoom ? 3 : 2} />
      <SketchRect seedKey="p45/other" x={316} y={216} w={130} h={100} rounded dashed stroke={otherStroke} strokeWidth={everyone ? 3 : 2} />

      {joined ? (
        <g>
          <Label x={156} y={231} fill={success}>เข้าแล้ว</Label>
          <Label x={381} y={231} fill={success}>เข้าแล้ว</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p45/tab-a" x={29} y={246} w={104} h={34} rounded stroke={tabA} strokeWidth={skipSender ? 2.6 : 2} fill={skipSender ? undefined : browser} />
      <Label x={81} y={263} weight={600}>แท็บ a</Label>
      <SketchRect seedKey="p45/tab-b" x={166} y={246} w={104} h={34} rounded stroke={tabB} strokeWidth={2} fill={browser} />
      <Label x={218} y={263} weight={600}>แท็บ b</Label>
      <SketchRect seedKey="p45/tab-c" x={329} y={246} w={104} h={34} rounded stroke={tabC} strokeWidth={everyone ? 2.6 : 2} fill={everyone ? danger : browser} />
      <Label x={381} y={263} weight={600} fill={labelC}>แท็บ c</Label>

      <Label x={156} y={298} size={17} weight={600} fill={litRoom ? accent : success}>ห้อง general</Label>
      <Label x={381} y={298} size={17} weight={600} fill={everyone ? danger : joined ? success : dim}>ห้อง other</Label>

      {step === 'numbered' ? (
        <g>
          <Dot x={336} y={26} n={1} />
          <Dot x={156} y={231} n={2} />
          <Dot x={336} y={120} n={3} />
          <Dot x={336} y={152} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
