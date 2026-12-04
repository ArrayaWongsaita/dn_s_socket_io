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
      <SketchEllipse seedKey={`p38/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type DirectStep = 'room' | 'own' | 'trace' | 'numbered' | 'who' | 'payload';
export type DirectWrong = 'self' | 'stale' | 'gone';

const TAB_W = 136;
const ROOM_Y = 172;
const ROOM_H = 140;
const TABS = [
  { key: 'a', name: 'แท็บ A', id: 'a1', x: 8 },
  { key: 'b', name: 'แท็บ B', id: 'b7', x: 162 },
  { key: 'c', name: 'แท็บ C', id: 'c3', x: 316 },
];

/**
 * One drawing for the whole Part: server on top, three browser tabs below, each tab in the room named after its own id.
 * Every element sits in the same place on every slide; a state adds one element to the same picture.
 * - room: the picture the learner already has (บท 37): one room, three tabs, `say: hi` reaches them all
 * - own: each tab sits in a room of its own, named by its id
 * - trace: `to('b7')` reaches แท็บ B only; A and C do not get it
 * - numbered: trace with the data box, numbered 1 (to), 2 (the id), 3 (the data)
 * - who: แท็บ A sends up to the server; its id is `client.id`, the recipient's is `to`
 * - payload: the data travels on the arrow to แท็บ B
 * `highlight="sender"` marks แท็บ A as the sender that gets nothing; `highlight="target"` lights the room of
 * แท็บ B and mutes the other two, the room that has one member.
 * `wrong` draws the mistake in the danger colour: to the sender's own id, to an id that is gone, or to a tab that left.
 */
export function Direct(props: { step?: DirectStep; highlight?: 'sender' | 'target'; wrong?: DirectWrong }) {
  const { step = 'room', highlight, wrong } = props;
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const room = roleColour('success');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const oneRoom = step === 'room';
  const full = step === 'numbered' || step === 'payload';
  const sender = highlight === 'sender';
  const target = highlight === 'target';
  const aria = wrong
    ? {
        self: 'server ส่งกลับมาที่แท็บ A ซึ่งเป็น id ของคนส่ง แท็บ B กับ C ไม่ได้รับ',
        stale: 'แท็บ B ต่อใหม่ได้ id ใหม่ k2 server ยังส่งไป b7 จึงไม่มีใครได้รับ',
        gone: 'แท็บ B หลุดไปแล้ว server ส่งไป b7 ที่ไม่มีคนอยู่ ข้อความหายไป',
      }[wrong]
    : step === 'who'
      ? 'แท็บ A ผู้ส่ง มี id a1 ส่งข้อความขึ้น server ซึ่งส่งต่อไปยัง id b7 ของแท็บ B'
      : step === 'own'
        ? 'server กับสามแท็บ A B C แต่ละแท็บอยู่ในห้องที่ชื่อเท่ากับ id ของตัวเอง'
        : oneRoom
          ? 'server ส่ง say: hi เข้าห้อง red ที่มีแท็บ A B C อยู่ ทุกแท็บได้รับ'
          : target
            ? 'ห้อง b7 มีสมาชิกคนเดียวคือแท็บ B ห้อง a1 กับ c3 จางลง server ส่งไปที่ b7 แท็บ B ได้รับ'
            : 'server ส่งไปที่ id b7 แท็บ B ได้รับ แท็บ A กับ C ไม่ได้รับ';

  const roomLabel = (t: (typeof TABS)[number]) => `ห้อง ${t.id}`;
  const idLabel = (t: (typeof TABS)[number]) => {
    if (wrong === 'stale' && t.key === 'b') return 'id ใหม่: k2';
    if (wrong === 'gone' && t.key === 'b') return 'หลุดไปแล้ว';
    if (step === 'who') return t.key === 'a' ? `client.id = ${t.id}` : t.key === 'b' ? `to: ${t.id}` : `id: ${t.id}`;
    return `id: ${t.id}`;
  };
  const status = (t: (typeof TABS)[number]) => {
    if (oneRoom) return { text: 'ได้ hi', fill: accent };
    if (step === 'own' || step === 'who') return t.key === 'b' && step === 'who' ? { text: 'ได้ hello', fill: accent } : { text: '', fill: MUTED };
    if (wrong === 'self') return t.key === 'a' ? { text: 'ได้เอง', fill: danger } : { text: 'ไม่ได้รับ', fill: MUTED };
    if (wrong === 'stale' || wrong === 'gone') return t.key === 'b' ? { text: 'ไม่ได้รับ', fill: danger } : { text: '', fill: MUTED };
    if (t.key === 'b') return { text: 'ได้ hello', fill: accent };
    return { text: 'ไม่ได้รับ', fill: sender && t.key === 'a' ? danger : MUTED };
  };

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={aria}>
      <SketchRect seedKey="p38/server" x={160} y={8} w={140} h={48} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={32} size={20} weight={600}>server</Label>

      {oneRoom ? (
        <g>
          <SketchRect seedKey="p38/room/one" x={8} y={ROOM_Y} w={444} h={ROOM_H} rounded stroke={room} strokeWidth={2.4} fill={room} />
          <Label x={24} y={190} size={16} anchor="start" fill={room} weight={600}>ห้อง red</Label>
        </g>
      ) : (
        TABS.map((t) => (
          <g key={`room-${t.key}`}>
            <SketchRect
              seedKey={`p38/room/${t.key}`}
              x={t.x}
              y={ROOM_Y}
              w={TAB_W}
              h={ROOM_H}
              rounded
              stroke={wrong === 'gone' && t.key === 'b' ? danger : sender && t.key === 'a' ? accent : room}
              strokeWidth={sender && t.key === 'a' ? 2.8 : target ? (t.key === 'b' ? 3 : 1.4) : 2}
              fill={target && t.key === 'b' ? room : undefined}
              dashed={wrong === 'gone' && t.key === 'b'}
            />
            <Label
              x={t.x + 12}
              y={190}
              size={16}
              anchor="start"
              fill={sender && t.key === 'a' ? accent : target && t.key !== 'b' ? MUTED : room}
              weight={600}
            >
              {roomLabel(t)}
            </Label>
          </g>
        ))
      )}

      {TABS.map((t) => {
        const line = status(t);
        const gone = wrong === 'gone' && t.key === 'b';
        return (
          <g key={t.key}>
            <SketchRect
              seedKey={`p38/tab/${t.key}`}
              x={t.x + 10}
              y={206}
              w={TAB_W - 20}
              h={48}
              rounded
              stroke={wrong === 'self' && t.key === 'a' ? danger : gone ? danger : tab}
              strokeWidth={wrong === 'self' && t.key === 'a' ? 2.6 : 1.8}
              dashed={gone}
            />
            <Label x={t.x + TAB_W / 2} y={230} size={17} weight={600} fill={gone ? MUTED : INK}>{t.name}</Label>
            {oneRoom ? null : (
              <Label
                x={t.x + TAB_W / 2}
                y={272}
                size={16}
                weight={step === 'who' ? 600 : undefined}
                fill={wrong === 'stale' && t.key === 'b' ? danger : gone ? danger : step === 'who' ? accent : MUTED}
              >
                {idLabel(t)}
              </Label>
            )}
            {line.text ? <Label x={t.x + TAB_W / 2} y={298} size={16} fill={line.fill} weight={600}>{line.text}</Label> : null}
          </g>
        );
      })}

      {wrong === 'self' ? (
        <g>
          <SketchLine seedKey="p38/self/down" x1={230} y1={58} x2={230} y2={78} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="p38/self/across" x1={230} y1={78} x2={76} y2={78} stroke={danger} strokeWidth={2.6} />
          <SketchArrow seedKey="p38/self/into" x1={76} y1={78} x2={76} y2={168} stroke={danger} strokeWidth={2.6} />
          <Label x={150} y={100} size={16} fill={danger} weight={600}>to('a1')</Label>
        </g>
      ) : wrong === 'stale' || wrong === 'gone' ? (
        <g>
          <SketchArrow seedKey={`p38/${wrong}/arrow`} x1={230} y1={58} x2={230} y2={150} stroke={danger} strokeWidth={2.6} dashed />
          <Label x={242} y={100} size={16} anchor="start" fill={danger} weight={600}>
            {wrong === 'stale' ? "to('b7') ไม่มีใคร" : "to('b7') ข้อความหาย"}
          </Label>
        </g>
      ) : full ? (
        <g>
          <SketchArrow seedKey="p38/data/up" x1={230} y1={58} x2={230} y2={88} stroke={accent} strokeWidth={2.6} />
          <SketchArrow seedKey="p38/data/down" x1={230} y1={132} x2={230} y2={168} stroke={accent} strokeWidth={2.6} />
          <SketchRect seedKey="p38/data/box" x={150} y={90} w={160} h={40} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={230} y={110} size={16} weight={600}>ใครส่ง + ข้อความ</Label>
        </g>
      ) : step === 'who' ? (
        <g>
          <SketchLine seedKey="p38/who/up" x1={76} y1={168} x2={76} y2={80} stroke={accent} strokeWidth={2.6} />
          <SketchLine seedKey="p38/who/across" x1={76} y1={80} x2={196} y2={80} stroke={accent} strokeWidth={2.6} />
          <SketchArrow seedKey="p38/who/into" x1={196} y1={80} x2={196} y2={56} stroke={accent} strokeWidth={2.6} />
          <SketchArrow seedKey="p38/who/down" x1={230} y1={58} x2={230} y2={168} stroke={accent} strokeWidth={2.6} />
          <Label x={118} y={102} size={16} anchor="start" fill={accent} weight={600}>{'{ to: b7 }'}</Label>
        </g>
      ) : step === 'own' ? null : (
        <g>
          <SketchArrow seedKey="p38/arrow" x1={230} y1={58} x2={230} y2={168} stroke={accent} strokeWidth={2.6} />
          <Label x={242} y={100} size={16} anchor="start" fill={accent} weight={600}>{oneRoom ? 'say: hi' : "to('b7')"}</Label>
        </g>
      )}

      {sender && !oneRoom && step !== 'own' ? <Label x={76} y={154} size={16} fill={accent} weight={600}>ผู้ส่ง</Label> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={196} y={73} n={1} />
          <Dot x={186} y={272} n={2} />
          <Dot x={134} y={110} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
