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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p41/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type AuthStep = 'known' | 'carry' | 'ask' | 'numbered' | 'later';

/**
 * One drawing for the whole Part: the tab on the left with the options it sends, the connect to the server with the box
 * that travels with it, and the server's card that keeps the name next to `socket.id`. Every element sits in the same
 * place on every slide.
 * - known: the connect and its address only; the server knows `socket.id` and `handshake.auth` is still empty
 * - carry: the `auth` option and its object appear in the tab, with the same box on the connect
 * - ask: the box lands in `handshake.auth`, and `whoami` is answered from it
 * - numbered: ask with the four parts numbered (options, `auth`, the object, the server's card)
 * `wrong="string"` sends a string (the slot stays empty, `whoami` answers `(ไม่มีชื่อ)`); `wrong="changed"` changes the
 * object after the connect, while the server keeps what arrived.
 */
export function HandshakeAuth(props: { step: AuthStep; highlight?: 1 | 3; wrong?: 'string' | 'changed' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const carries = step !== 'known';
  const settled = step === 'ask' || step === 'numbered' || step === 'later';
  const stringWrong = wrong === 'string';
  const changedWrong = wrong === 'changed';
  const showAsk = settled || stringWrong;
  const valueText = stringWrong || changedWrong ? danger : INK;
  const optionFill = highlight === 1 ? accent : undefined;
  const valueFill = highlight === 3 ? accent : undefined;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ส่งชื่อไปกับตอนต่อ และ server อ่านที่ handshake.auth">
      <SketchRect seedKey="p41/browser" x={12} y={22} w={140} h={52} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={82} y={48} weight={600}>แท็บ</Label>

      {carries ? (
        <g>
          <SketchLine seedKey="p41/connect/tail" x1={156} y1={70} x2={166} y2={70} stroke={MUTED} strokeWidth={1.8} />
          <SketchArrow seedKey="p41/connect/head" x1={300} y1={70} x2={310} y2={70} stroke={MUTED} strokeWidth={1.8} />
        </g>
      ) : (
        <SketchArrow seedKey="p41/connect" x1={156} y1={70} x2={310} y2={70} stroke={MUTED} strokeWidth={1.8} />
      )}
      <Label x={228} y={30} size={16} fill={MUTED}>/lesson41</Label>
      <Label x={228} y={108} size={16} fill={MUTED}>ตอนต่อ</Label>

      {carries ? (
        <g>
          <SketchRect
            seedKey="p41/option"
            x={12}
            y={88}
            w={140}
            h={150}
            rounded
            stroke={highlight === 1 ? accent : browser}
            strokeWidth={highlight === 1 ? 2.8 : 1.6}
            fill={optionFill}
          />
          <Label x={82} y={106} size={16} fill={MUTED}>options</Label>
          <SketchRect seedKey="p41/key" x={20} y={116} w={124} h={32} rounded stroke={accent} strokeWidth={1.6} />
          <Label x={82} y={132} weight={700}>auth</Label>
          <SketchRect seedKey="p41/value" x={24} y={158} w={124} h={38} rounded stroke={accent} strokeWidth={highlight === 3 ? 2.8 : 1.6} fill={valueFill} />
          <Label x={86} y={177} size={16} fill={valueText}>{stringWrong ? "'x'" : changedWrong ? "{ name: 'y' }" : "{ name: 'x' }"}</Label>
          {changedWrong ? <Label x={86} y={214} size={16} fill={danger}>ไม่วิ่งไป</Label> : null}
          <SketchRect seedKey="p41/box" x={166} y={52} w={134} h={38} rounded stroke={stringWrong ? danger : accent} strokeWidth={2} />
          <Label x={233} y={71} size={16} fill={stringWrong ? danger : INK}>{stringWrong ? "'x'" : "{ name: 'x' }"}</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p41/server" x={310} y={22} w={136} h={254} rounded stroke={server} strokeWidth={1.8} />
      <Label x={378} y={44} weight={600}>server</Label>
      <SketchRect seedKey="p41/id" x={320} y={58} w={116} h={34} rounded stroke={server} strokeWidth={1.6} />
      <Label x={378} y={75} size={16}>socket.id</Label>
      <Label x={378} y={114} size={16} fill={MUTED}>handshake.auth</Label>
      <SketchRect
        seedKey="p41/slot"
        x={320}
        y={132}
        w={116}
        h={40}
        rounded
        stroke={settled ? accent : stringWrong ? danger : MUTED}
        strokeWidth={settled ? 2 : 1.4}
        dashed={!settled}
      />
      <Label x={378} y={152} size={16} fill={settled ? INK : stringWrong ? danger : MUTED}>
        {settled ? "{ name: 'x' }" : 'ยังว่าง'}
      </Label>

      {showAsk ? (
        <g>
          <SketchArrow seedKey="p41/ask" x1={156} y1={210} x2={310} y2={210} stroke={accent} strokeWidth={1.8} />
          <Label x={228} y={190} size={16}>whoami</Label>
          <SketchArrow seedKey="p41/answer" x1={310} y1={244} x2={156} y2={244} stroke={stringWrong ? danger : accent} strokeWidth={1.8} />
          <Label x={228} y={258} size={16} weight={700} fill={stringWrong ? danger : accent}>{stringWrong ? '(ไม่มีชื่อ)' : 'x'}</Label>
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={168} y={104} n={1} />
          <Dot x={168} y={132} n={2} />
          <Dot x={168} y={177} n={3} />
          <Dot x={300} y={152} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
