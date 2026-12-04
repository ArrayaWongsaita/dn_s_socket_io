import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p37/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type Step = 'known' | 'trace' | 'compare' | 'numbered';
type Highlight = 'server' | 'room' | 'emit' | 'one';
type SocketChip = { name: string; y: number; sender?: boolean };
type Room = { id: 'red' | 'blue'; label: string; x: number; sockets: SocketChip[] };

const ROOM_Y = 86;
const ROOM_W = 205;
const ROOM_H = 206;
const CHIP_H = 52;

const ROOMS: Room[] = [
  { id: 'red', label: 'ห้อง red', x: 14, sockets: [{ name: 'socket A', y: 128 }, { name: 'socket C', y: 192 }] },
  { id: 'blue', label: 'ห้อง blue', x: 241, sockets: [{ name: 'socket B', y: 128, sender: true }, { name: 'socket D', y: 192 }] },
];

/**
 * The rooms red and blue the server keeps, and one send into a room.
 * - known: the two rooms and the fan of `server.emit` the learner already has
 * - trace: the fan fades and `joined: blue` goes into blue only; B and D get it, red does not
 * - compare: the fan is back beside the one thick arrow into blue
 * - numbered: the trace with dots 1 (server), 2 (room), 3 (emit)
 * `highlight` lights the piece under discussion: server, room, emit or one socket.
 * `wrong="sender"` lights B, the sender, in danger; `wrong="noemit"` draws the selected room with no arrow.
 */
export function RoomSend(props: { step: Step; highlight?: Highlight; wrong?: 'sender' | 'noemit' }) {
  const { step, highlight, wrong } = props;
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const room = roleColour('success');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const trace = step === 'trace';
  const compare = step === 'compare';
  const numbered = step === 'numbered';
  const failSender = wrong === 'sender';
  const failNoemit = wrong === 'noemit';
  const sending = (trace || compare || numbered) && highlight !== 'room' && !failNoemit;
  const showResult = trace || compare || numbered || failSender || failNoemit;
  const fan = known || compare;
  const serverLit = highlight === 'server';
  const roomLit = highlight === 'room' || failNoemit;
  const emitLit = highlight === 'emit';
  const oneLit = highlight === 'one';
  const description = failNoemit
    ? 'เลือกห้อง blue แต่ไม่มี emit จึงไม่มีใครได้รับ joined'
    : failSender
      ? 'ส่ง joined เข้าห้อง blue: socket B คนส่งและ socket D ได้รับ ห้อง red ไม่ได้รับ'
      : sending
        ? 'ส่ง joined เข้าห้อง blue: socket B และ D ได้รับ ห้อง red ไม่ได้รับ'
        : known
          ? 'server กับสองห้อง red และ blue พร้อมลูกศร server.emit ไปทั้งสองห้อง'
          : 'server กับสองห้อง red และ blue';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect
        seedKey="p37/server"
        x={150}
        y={10}
        w={160}
        h={52}
        rounded
        stroke={server}
        strokeWidth={serverLit ? 3 : 2}
        fill={serverLit ? server : undefined}
      />
      <Label x={230} y={37} size={20} weight={600}>server</Label>

      {ROOMS.map((r) => {
        const litRoom = r.id === 'blue' && roomLit;
        const failRoom = r.id === 'blue' && failNoemit;
        return (
        <g key={r.id}>
          <SketchRect
            seedKey={`p37/room/${r.id}`}
            x={r.x}
            y={ROOM_Y}
            w={ROOM_W}
            h={ROOM_H}
            rounded
            dashed={failRoom}
            stroke={failRoom ? danger : litRoom ? accent : room}
            strokeWidth={litRoom ? 2.8 : 2}
            fill={failRoom ? danger : litRoom ? accent : undefined}
          />
          <Label x={r.x + 14} y={106} size={17} anchor="start" fill={failRoom ? danger : litRoom ? accent : room} weight={600}>{r.label}</Label>

          {r.sockets.map((s) => {
            const isSender = failSender && s.sender;
            const isOne = oneLit && s.sender;
            const lit = isSender || isOne;
            const second = showResult
              ? r.id === 'blue'
                ? isSender
                  ? 'ได้ joined · คนส่ง'
                  : sending
                    ? 'ได้ joined'
                    : 'ไม่ได้ joined'
                : 'ไม่ได้รับ'
              : null;
            const secondColour = isSender ? danger : r.id === 'blue' && sending ? accent : MUTED;
            return (
              <g key={s.name}>
                <SketchRect
                  seedKey={`p37/socket/${s.name}`}
                  x={r.x + 16}
                  y={s.y}
                  w={173}
                  h={CHIP_H}
                  rounded
                  stroke={isSender ? danger : isOne ? accent : tab}
                  strokeWidth={lit ? 3 : 1.8}
                  fill={isSender ? danger : isOne ? accent : undefined}
                />
                <Label x={r.x + 102} y={s.y + (second ? 16 : 27)} size={16} weight={600}>{s.name}</Label>
                {second ? (
                  <Label x={r.x + 102} y={s.y + 42} size={16} fill={secondColour} weight={isSender ? 700 : 600}>{second}</Label>
                ) : null}
              </g>
            );
          })}
        </g>
        );
      })}

      {fan ? (
        <>
          <SketchArrow seedKey="p37/fan/red" x1={210} y1={62} x2={116} y2={84} stroke={MUTED} strokeWidth={1.8} />
          <SketchArrow seedKey="p37/fan/blue" x1={250} y1={62} x2={344} y2={84} stroke={MUTED} strokeWidth={1.8} />
          <Label x={84} y={50} size={16} fill={MUTED} weight={600}>server.emit</Label>
        </>
      ) : null}

      {emitLit && sending ? (
        <SketchArrow seedKey="p37/send/halo" x1={300} y1={62} x2={344} y2={84} stroke="#f2c38b" strokeWidth={10} head={16} />
      ) : null}
      {sending ? (
        <SketchArrow seedKey="p37/send" x1={300} y1={62} x2={344} y2={84} stroke={accent} strokeWidth={emitLit ? 3.8 : 3} head={emitLit ? 14 : 12} />
      ) : null}

      {sending && !compare ? (
        <Label x={344} y={50} size={16} anchor="start" fill={accent} weight={emitLit ? 700 : 600}>joined: blue</Label>
      ) : null}
      {compare ? (
        <Label x={344} y={50} size={16} anchor="start" fill={accent} weight={600}>to('blue')</Label>
      ) : null}
      {failNoemit ? (
        <>
          <Label x={446} y={50} size={16} anchor="end" fill={danger} weight={600}>server.to('blue')</Label>
          <Label x={446} y={74} size={16} anchor="end" fill={danger} weight={600}>ไม่มีอะไรถูกส่ง</Label>
        </>
      ) : null}

      {numbered ? (
        <>
          <Dot x={136} y={22} n={1} />
          <Dot x={430} y={100} n={2} />
          <Dot x={326} y={50} n={3} />
        </>
      ) : null}
    </svg>
  );
}
