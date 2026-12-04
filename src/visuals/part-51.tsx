import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

function Dot({ x, y, n }: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p51/dot/${n}`} cx={x} cy={y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={x} y={y + 1} size={16} weight={700} fill={accent}>{String(n)}</Label>
    </g>
  );
}

type MemberTone = 'socket' | 'joined' | 'gone' | 'waiting';

function ClientBox(props: { y: number; h: number; id: string; mutedId?: boolean; roomLit?: boolean }) {
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const { y, h, id, mutedId, roomLit } = props;
  return (
    <g>
      <SketchRect seedKey={`p51/client/${y}`} x={94} y={y} w={140} h={h} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={164} y={y + 26} size={16} fill={mutedId ? MUTED : INK} weight={600}>{`id ${id}`}</Label>
      {roomLit ? <SketchRect seedKey="p51/client/room/lit" x={102} y={y + 40} w={124} h={24} rounded stroke={accent} strokeWidth={2.2} fill={accent} /> : null}
      <Label x={164} y={y + 52} size={16} fill={roomLit ? accent : INK} weight={roomLit ? 700 : 500}>room = general</Label>
    </g>
  );
}

function RoomBox(props: { y: number; h: number; member: string; tone: MemberTone; lit?: boolean }) {
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const { y, h, member, tone, lit } = props;
  const filled = tone === 'socket' || tone === 'joined';
  const colour = tone === 'socket' ? accent : tone === 'joined' ? (lit ? accent : success) : tone === 'gone' ? danger : MUTED;
  return (
    <g>
      <SketchRect seedKey={`p51/server/${y}`} x={316} y={y} w={132} h={h} rounded stroke={server} strokeWidth={1.8} />
      <Label x={382} y={y + 24} size={16} fill={server} weight={600}>general</Label>
      <SketchRect seedKey={`p51/server/member/${y}`} x={340} y={y + 38} w={84} h={26} rounded dashed={!filled} stroke={colour} strokeWidth={memberStroke(tone)} fill={filled ? colour : undefined} />
      <Label x={382} y={y + 51} size={16} fill={filled ? INK : colour} weight={filled ? 700 : 600}>{member}</Label>
    </g>
  );
}

/** A socket chip is drawn heavier; an empty room is a dashed chip. */
function memberStroke(tone: MemberTone): number {
  return tone === 'gone' ? 2.4 : tone === 'waiting' ? 1.6 : 2;
}

/**
 * One drawing for the whole Part: the page's socket on the left, the server's room `general` on the right, in time from top to bottom.
 * - bridge: the two states Part 50 ended on — before the drop A1 is in general, after the drop the line is cut and general is empty.
 * - newid: a reconnection gives id B2 while the page still remembers `room = general`; general is empty.
 * - connect: the same, with the `connect` event on the new socket.
 * - full: the client sends `room:join` with the remembered room, and B2 is in general again.
 * `highlight` lights the connect event, the remembered room, or the join arrow.
 * `wrong="once"` draws the mistake: the event is listened to with `once`, so no `room:join` is sent and general stays empty.
 * `dots` numbers the three parts for the parts intro (connect, room, room:join).
 */
export function RoomRejoin(props: { step: 'bridge' | 'newid' | 'connect' | 'full'; highlight?: 'connect' | 'room' | 'join'; wrong?: 'once'; dots?: boolean }) {
  const { step, highlight, wrong, dots } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const bridge = step === 'bridge';
  const showRow3 = !bridge;
  const showPill = step === 'connect' || step === 'full';
  const showJoin = step === 'full';
  const joined = showJoin && !wrong;
  const once = wrong === 'once';
  const pillColour = once ? danger : highlight === 'connect' ? accent : roleColour('success');
  const joinColour = once ? danger : accent;
  const joinLabel = once ? 'ไม่ส่ง' : 'room:join';
  const description = bridge
    ? 'ก่อนหลุด socket id A1 อยู่ในห้อง general; พอสายหลุด เส้นขาดและห้อง general ว่าง'
    : `ต่อใหม่ได้ socket id B2 และ room = general ใน store แต่ยังอยู่นอกห้อง general${showPill ? '; event connect มาอีกครั้ง' : ''}${joined ? '; ส่ง room:join แล้ว B2 กลับเข้าห้อง general' : ''}${once ? '; ใช้ once ทำให้ไม่ส่ง room:join และยังอยู่นอกห้อง' : ''}`;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <Label x={164} y={16} size={16} weight={600} fill={roleColour('secondary')}>client</Label>
      <Label x={382} y={16} size={16} weight={600} fill={roleColour('primary')}>server</Label>

      <Label x={44} y={64} size={17} weight={600}>ก่อนหลุด</Label>
      <ClientBox y={30} h={68} id="A1" />
      <RoomBox y={30} h={68} member="A1" tone="socket" />
      <SketchLine seedKey="p51/link/before" x1={238} y1={64} x2={312} y2={64} stroke={muted} strokeWidth={1.6} />

      <Label x={44} y={152} size={17} weight={600} fill={danger}>หลุด</Label>
      <ClientBox y={118} h={68} id="A1" mutedId />
      <RoomBox y={118} h={68} member="ว่าง" tone="gone" />
      <SketchLine seedKey="p51/link/gone" x1={238} y1={152} x2={312} y2={152} stroke={danger} strokeWidth={1.8} dashed />
      <Label x={275} y={130} size={16} fill={danger} weight={600}>ขาด</Label>

      {showRow3 ? (
        <g>
          <Label x={44} y={244} size={17} weight={600}>ต่อใหม่</Label>
          <ClientBox y={206} h={76} id="B2" roomLit={highlight === 'room'} />
          <RoomBox
            y={206}
            h={76}
            member={joined ? 'B2' : 'ว่าง'}
            tone={joined ? 'joined' : once ? 'gone' : 'waiting'}
            lit={highlight === 'join'}
          />
          {showPill ? (
            <g>
              <SketchRect seedKey="p51/connect" x={124} y={192} w={80} h={24} rounded stroke={pillColour} strokeWidth={once || highlight === 'connect' ? 3 : 2} fill={pillColour} />
              <Label x={164} y={204} size={16} weight={700}>{once ? 'once' : 'connect'}</Label>
            </g>
          ) : null}
          {showJoin ? (
            <g>
              <SketchArrow seedKey="p51/join" x1={238} y1={244} x2={312} y2={244} stroke={joinColour} strokeWidth={once || highlight === 'join' ? 3.4 : 2.4} dashed={once} />
              <Label x={275} y={205} size={16} fill={joinColour} weight={once || highlight === 'join' ? 700 : 500}>{joinLabel}</Label>
            </g>
          ) : null}
          {dots ? (
            <g>
              <Dot x={212} y={204} n={1} />
              <Dot x={86} y={258} n={2} />
              <Dot x={275} y={270} n={3} />
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}
