import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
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
      <SketchEllipse seedKey={`p44/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type RoomJoinStep = 'known' | 'full' | 'numbered';
export type RoomJoinHighlight = 'ask' | 'name';
export type RoomJoinWrong = 'lie' | 'silent';

/**
 * The whole Part on one drawing: the tab on the left on the open line, the server on the right with the room it keeps.
 * - known: what the learner has (Part 43's name on the line, Part 36's ห้อง red with the socket in it); no arrows yet.
 * - full: the ask carrying `room:join` and the room name, the socket in ห้อง red, and the ack coming back with `ok · red`.
 * - numbered: full with dots 1 ชื่อ event, 2 ข้อมูล, 3 การเข้าห้อง, 4 คำตอบ, in the parts slides' order.
 * `highlight="ask"` lights the whole exchange (the ask, the room's list, the answer).
 * `highlight="name"` lights the two places the event name is written: the ask and the server's handler.
 * `wrong="lie"` draws the ack saying ok while ห้อง red's list is empty (danger).
 * `wrong="silent"` draws the answer missing: nothing comes back and the tab waits (danger).
 */
export function RoomJoin(props: { step: RoomJoinStep; highlight?: RoomJoinHighlight; wrong?: RoomJoinWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const numbered = step === 'numbered';
  const lie = wrong === 'lie';
  const silent = wrong === 'silent';
  const ask = highlight === 'ask' || lie || silent;
  const name = highlight === 'name';

  const showAsk = !known;
  const showAck = !known && !silent;
  const showReceipt = !known;
  const dim = name ? 0.4 : 1;
  const askStroke = ask ? 3.2 : 1.8;
  const ackStroke = ask ? 3.2 : 1.8;
  const nameColour = name ? accent : INK;
  const nameWeight = name ? 700 : undefined;
  const receiptText = silent ? 'รอ 4 วิ' : 'ok · red';
  const receiptColour = lie || silent ? danger : ask ? accent : INK;
  const receiptFill = lie || silent ? danger : ask ? accent : undefined;
  const memberText = lie ? 'ว่าง' : '#d';
  const memberColour = lie ? danger : ask ? accent : INK;
  const description = lie
    ? 'ack ตอบ ok · red กลับมาถึงแท็บ แต่รายชื่อของห้อง red ยังว่าง'
    : silent
      ? 'แท็บส่ง room:join ไปแล้ว ไม่มีลูกศร ack กลับมา และแท็บรอ 4 วินาที'
      : known
        ? 'แท็บมีชื่อ dao บนสาย และ server มีห้อง red ที่มี socket #d อยู่'
        : 'แท็บถาม room:join พร้อมชื่อห้อง red, server พา socket #d เข้าห้อง red แล้วตอบ ack ok · red กลับมา';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <g opacity={dim}>
        <SketchRect seedKey="p44/tab" x={12} y={44} w={124} h={112} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={74} y={66} size={17} weight={600} fill={browser}>แท็บ</Label>
        <SketchRect seedKey="p44/tab/name" x={26} y={80} w={96} h={28} rounded stroke={browser} strokeWidth={1.4} fill={browser} />
        <Label x={74} y={94} size={16}>dao</Label>
        {known ? <Label x={74} y={178} size={16} fill="#646464">ไม่เห็นห้อง</Label> : null}
      </g>

      <SketchRect seedKey="p44/server" x={268} y={12} w={180} h={248} rounded stroke={server} strokeWidth={1.8} />
      <Label x={280} y={32} anchor="start" size={17} weight={600} fill={server}>server</Label>

      {known ? null : (
        <g>
          <SketchRect seedKey="p44/server/tag" x={280} y={44} w={140} h={30} rounded stroke={name ? accent : server} strokeWidth={name ? 2.6 : 1.6} fill={name ? accent : server} />
          <Label x={350} y={59} size={16} fill={name ? accent : INK} weight={name ? 700 : undefined}>'room:join'</Label>
        </g>
      )}

      <g opacity={dim}>
        <SketchRect seedKey="p44/room" x={280} y={88} w={156} h={88} rounded dashed stroke={server} strokeWidth={2} />
        <Label x={292} y={110} anchor="start" size={17} weight={600} fill={server}>ห้อง red</Label>
        <SketchRect seedKey="p44/room/member" x={292} y={130} w={44} h={30} rounded stroke={lie ? danger : ask ? accent : server} strokeWidth={ask ? 2.4 : 1.6} fill={lie ? danger : ask ? accent : undefined} />
        <Label x={314} y={145} size={16} fill={memberColour} weight={ask ? 700 : undefined}>{memberText}</Label>
        <SketchRect seedKey="p44/socket" x={280} y={190} w={156} h={46} rounded stroke={browser} strokeWidth={1.4} fill={browser} />
        <Label x={358} y={213} size={16}>socket #d</Label>
      </g>

      {showAsk ? (
        <g>
          <SketchArrow seedKey="p44/ask" x1={142} y1={76} x2={262} y2={76} stroke={ask ? accent : INK} strokeWidth={askStroke} />
          <Label x={202} y={54} size={16} fill={name ? accent : INK} weight={nameWeight}>room:join</Label>
          <SketchRect seedKey="p44/ask/room" x={176} y={86} w={52} h={24} rounded stroke={ask ? accent : INK} strokeWidth={ask ? 2.2 : 1.4} fill={ask ? accent : undefined} />
          <Label x={202} y={98} size={16} fill={ask ? accent : INK} weight={ask ? 700 : undefined}>red</Label>
        </g>
      ) : null}

      {showAck ? (
        <g>
          <SketchArrow seedKey="p44/ack" x1={262} y1={152} x2={142} y2={152} stroke={ask ? accent : INK} strokeWidth={ackStroke} />
          <Label x={202} y={174} size={16} fill={ask ? accent : INK}>ack</Label>
        </g>
      ) : null}

      {silent ? <Label x={202} y={174} size={16} fill={danger} weight={600}>ไม่มี ack</Label> : null}

      {showReceipt ? (
        <g>
          <SketchRect seedKey="p44/receipt" x={14} y={192} w={200} h={66} rounded stroke={receiptColour} strokeWidth={lie || silent ? 2.6 : ask ? 2.2 : 1.6} fill={receiptFill} />
          <Label x={114} y={225} size={16} fill={receiptColour} weight={lie || silent || ask ? 700 : undefined}>{receiptText}</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={202} y={28} n={1} />
          <Dot x={202} y={128} n={2} />
          <Dot x={368} y={149} n={3} />
          <Dot x={236} y={225} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
