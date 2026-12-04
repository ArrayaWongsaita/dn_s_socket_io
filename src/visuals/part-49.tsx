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

const PAGE = { x: 12, y: 12, w: 140, h: 288 };
const SERVER = { x: 252, y: 12, w: 196, h: 46 };
const GENERAL = { x: 252, y: 78, w: 196, h: 108 };
const OTHER = { x: 252, y: 192, w: 196, h: 108 };

const TAG_H = 60;
const DAO = { x: 258, w: 88, y: 118, name: 'dao', id: 'ojIckS…' };
const BOB = { x: 354, w: 88, y: 118, name: 'bob', id: 'ojIck7…' };
const PLOY = { x: 258, w: 88, y: 232, name: 'ploy', id: 'ojIckQ…' };
const NEW_ID = 'ojIckX…';

export type WhoStep = 'known' | 'trace' | 'numbered';
export type WhoHighlight = 'none' | 'server' | 'all' | 'room' | 'arrow' | 'reply' | 'data' | 'tags';
export type WhoWrong = 'promise' | 'noroom' | 'id' | 'reconnect';

/**
 * One drawing for the whole Part: the chat page on the left, the server on the right with the room `general`
 * (dao, bob) and `other` (ploy), and the three things that happen when the page asks who is in a room.
 * Every element sits in the same place on every slide.
 * - known: the page has messages from two ways but cannot name a member; the tags sit grey
 * - trace: the question goes to the server, the server reads the room, the answer `dao, bob` comes back
 * - numbered: the same picture with the dots 1–5 in the order of the parts slides
 * `highlight` lights the piece under discussion: the server box, every tag, the room, the fetch arrow,
 * the reply arrow, or the `data` line of the tags.
 * `wrong` draws a mistake in the danger colour: the Promise that never became a list, the room left out
 * (ploy comes too), `socket.id` read as the name, or a new id after a reconnect.
 */
export function WhoInRoom({ step, highlight = 'none', wrong }: { step: WhoStep; highlight?: WhoHighlight; wrong?: WhoWrong }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');

  const known = step === 'known';
  const asking = !known;
  const lost = wrong === 'promise';
  const noRoom = wrong === 'noroom';
  const idForName = wrong === 'id';
  const remade = wrong === 'reconnect';
  const litServer = highlight === 'server';
  const litRoom = highlight === 'room';
  const litFetch = highlight === 'arrow';
  const litReply = highlight === 'reply';
  const showData = highlight === 'data';
  const everyTag = highlight === 'all';

  const value = lost ? 'Promise' : noRoom ? 'dao, bob, ploy' : idForName ? DAO.id : remade ? NEW_ID : asking ? 'dao, bob' : '?';
  const valueColour = wrong ? danger : known ? MUTED : INK;
  const arrowBack = lost ? danger : litReply ? accent : asking ? accent : neutral;

  const tag = (item: { x: number; w: number; y: number; name: string; id: string }, isPloy: boolean) => {
    const wrongId = remade ? item.name === 'dao' : idForName && !isPloy;
    const lit = (!wrong || noRoom) && !known && (isPloy ? everyTag || noRoom : true);
    const caught = noRoom && isPloy;
    const stroke = wrongId || caught ? danger : noRoom ? success : wrong ? neutral : lit ? success : neutral;
    const label = wrongId ? (remade ? NEW_ID : item.id) : item.name;
    const note = remade && item.name === 'dao';
    return (
      <g key={item.name} opacity={lost && !isPloy ? 0.35 : 1}>
        <SketchRect
          seedKey={`p49/tag/${item.name}`}
          x={item.x}
          y={item.y}
          w={item.w}
          h={TAG_H}
          rounded
          stroke={stroke}
          strokeWidth={lit || wrongId || caught ? 2.6 : 1.8}
          fill={lit && !caught ? success : undefined}
        />
        <SketchEllipse seedKey={`p49/hole/${item.name}`} cx={item.x + 13} cy={item.y + 13} w={8} h={8} stroke={MUTED} strokeWidth={1.2} />
        <Label x={item.x + item.w / 2} y={showData || note ? item.y + 20 : item.y + 30} weight={600} fill={wrongId || caught ? danger : INK}>
          {label}
        </Label>
        {note ? (
          <Label x={item.x + item.w / 2} y={item.y + 46} fill={danger} weight={600}>id ใหม่</Label>
        ) : null}
        {showData && !wrongId ? (
          <Label x={item.x + item.w / 2} y={item.y + 46} fill={accent}>
            data
          </Label>
        ) : null}
      </g>
    );
  };

  const description = lost
    ? 'หน้าแชทได้ Promise แทนรายชื่อ จึงบอกไม่ได้ว่าใครอยู่ในห้อง general'
    : noRoom
      ? 'ไม่ได้เลือกห้อง รายชื่อจึงมี ploy ที่อยู่ห้อง other ติดมาด้วย'
      : idForName
        ? 'รายชื่อที่ได้เป็น socket.id ยาว ๆ ไม่ใช่ชื่อคน'
        : remade
          ? 'ต่อใหม่แล้ว socket.id ของ dao เปลี่ยนเป็นค่าใหม่'
          : known
            ? 'หน้าแชทมีข้อความสองทาง แต่ยังบอกไม่ได้ว่าใครอยู่ในห้อง general'
            : 'หน้าแชทถาม server ว่าใครอยู่ในห้อง general แล้วได้ dao กับ bob กลับมา';

  const focus = highlight !== 'none' && !wrong;
  const dimPage = focus && highlight !== 'reply' ? 0.3 : 1;
  const dimServer = focus && (highlight === 'room' || highlight === 'arrow' || highlight === 'reply' || highlight === 'data' || highlight === 'tags') ? 0.3 : 1;
  const dimRooms = focus && (highlight === 'server' || highlight === 'arrow' || highlight === 'reply') ? 0.3 : 1;
  const dimTags = focus && (highlight === 'server' || highlight === 'arrow' || highlight === 'reply') ? 0.3 : 1;
  const dimAsk = focus ? 0.3 : 1;
  const dimBack = focus && highlight !== 'reply' ? 0.3 : 1;
  const dimFetch = focus && highlight !== 'arrow' ? 0.3 : 1;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <g opacity={dimPage}>
        <SketchRect seedKey="p49/page" x={PAGE.x} y={PAGE.y} w={PAGE.w} h={PAGE.h} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={82} y={38} weight={600}>หน้าแชท</Label>
        <SketchRect seedKey="p49/page/messages" x={20} y={56} w={124} h={32} rounded dashed stroke={neutral} strokeWidth={1.4} />
        <Label x={82} y={72} fill={MUTED}>ข้อความ 2 ทาง</Label>
        <Label x={82} y={120} fill={MUTED}>สมาชิก</Label>
        <SketchRect
          seedKey="p49/page/value"
          x={20}
          y={136}
          w={124}
          h={56}
          rounded
          stroke={wrong ? danger : browser}
          strokeWidth={wrong ? 2.6 : 1.6}
          fill={wrong ? danger : undefined}
        />
        <Label x={82} y={164} fill={valueColour} weight={600}>{value}</Label>
        <SketchRect seedKey="p49/page/event" x={20} y={212} w={124} h={40} rounded dashed stroke={neutral} strokeWidth={1.4} />
        <Label x={82} y={232} fill={MUTED}>room:members</Label>
      </g>

      <g opacity={dimServer}>
        <SketchRect
          seedKey="p49/server"
          x={SERVER.x}
          y={SERVER.y}
          w={SERVER.w}
          h={SERVER.h}
          rounded
          stroke={server}
          strokeWidth={litServer ? 3 : 2}
          fill={server}
        />
        <Label x={SERVER.x + SERVER.w / 2} y={24} weight={600}>server</Label>
        <Label x={SERVER.x + SERVER.w / 2} y={44} size={16} fill={litServer ? accent : MUTED} weight={600}>
          /lesson49
        </Label>
      </g>

      <g opacity={dimRooms}>
        <SketchRect
          seedKey="p49/room/general"
          x={GENERAL.x}
          y={GENERAL.y}
          w={GENERAL.w}
          h={GENERAL.h}
          rounded
          dashed={!litRoom}
          stroke={litRoom ? accent : server}
          strokeWidth={litRoom ? 3 : 1.8}
        />
        <Label x={GENERAL.x + 14} y={GENERAL.y + 20} anchor="start" fill={server} weight={600}>ห้อง general</Label>
        <SketchRect
          seedKey="p49/room/other"
          x={OTHER.x}
          y={OTHER.y}
          w={OTHER.w}
          h={OTHER.h}
          rounded
          dashed
          stroke={noRoom ? danger : server}
          strokeWidth={noRoom ? 2.6 : 1.8}
        />
        <Label x={OTHER.x + 14} y={OTHER.y + 20} anchor="start" fill={server} weight={600}>ห้อง other</Label>
      </g>

      <g opacity={dimTags}>
        {tag(DAO, false)}
        {tag(BOB, false)}
        {tag(PLOY, true)}
      </g>

      {asking ? (
        <>
          <g opacity={dimAsk}>
            <SketchArrow seedKey="p49/ask" x1={156} y1={32} x2={246} y2={32} stroke={accent} strokeWidth={2.2} />
            <Label x={201} y={20} fill={accent} weight={600}>ถาม</Label>
          </g>
          <g opacity={dimBack}>
            <SketchArrow seedKey="p49/back" x1={246} y1={56} x2={156} y2={56} stroke={arrowBack} strokeWidth={litReply ? 3.4 : 2.2} dashed={lost} />
            <Label x={201} y={44} fill={arrowBack} weight={600}>ตอบ</Label>
          </g>
          <g opacity={dimFetch}>
            <SketchArrow seedKey="p49/fetch" x1={280} y1={60} x2={280} y2={76} stroke={litFetch ? accent : server} strokeWidth={litFetch ? 3.4 : 2} head={8} />
            <Label x={444} y={68} size={16} anchor="end" fill={litFetch ? accent : server} weight={600}>fetchSockets()</Label>
          </g>
        </>
      ) : null}

      {step === 'numbered' ? (
        <>
          <Dot x={272} y={26} n={1} />
          <Dot x={430} y={96} n={2} />
          <Dot x={306} y={68} n={3} />
          <Dot x={201} y={74} n={4} />
          <Dot x={240} y={164} n={5} />
        </>
      ) : null}
    </svg>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p49/dot/${props.n}`} cx={props.x} cy={props.y} w={20} h={20} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}
