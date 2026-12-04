import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const EDGE = '#b5b5b5';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

const SERVER = { x: 14, y: 12, w: 432, h: 194 };
const CH_Y = 44;
const CH_H = 138;
const CH_W = 196;
const NEWS_X = 26;
const SPORTS_X = 238;
const NEWS_C = NEWS_X + CH_W / 2;
const SPORTS_C = SPORTS_X + CH_W / 2;
const TAB_Y = 238;
const TAB_H = 60;
const TAB_W = 142;
const NEWS_TAB_X = 53;
const SPORTS_TAB_X = 265;
const HANDLER_Y = 98;
const HANDLER_H = 30;
const ROOM_Y = 136;
const ROOM_H = 28;

type ChannelKey = 'news' | 'sports';

/** One namespace: the channel's name, its gateway, its `who` handler and one room inside it. */
function Channel(props: {
  channel: ChannelKey;
  x: number;
  title: string;
  gateway: string;
  lit?: boolean;
  borderLit?: boolean;
  roomLit?: boolean;
  nameLit?: boolean;
  faded?: boolean;
  tone?: string;
  showRoom?: boolean;
  error?: string;
}) {
  const { channel, x, title, gateway, lit, borderLit, roomLit, nameLit, faded, tone, showRoom = true, error } = props;
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const centre = x + CH_W / 2;
  const channelBorder = tone ?? (lit || borderLit ? accent : primary);
  const handlerBorder = lit ? accent : tone ?? primary;
  return (
    <g opacity={faded ? 0.35 : 1}>
      <SketchRect seedKey={`p39/channel/${channel}`} x={x} y={CH_Y} w={CH_W} h={CH_H} rounded stroke={channelBorder} strokeWidth={lit || borderLit ? 2.6 : 1.8} fill={lit || borderLit ? accent : undefined} />
      <Label x={centre} y={62} size={18} weight={nameLit || lit ? 600 : 500} fill={nameLit ? accent : tone ?? INK}>
        {title}
      </Label>
      {nameLit ? <SketchLine seedKey={`p39/name/${channel}`} x1={centre - 55} y1={72} x2={centre + 55} y2={72} stroke={accent} strokeWidth={2.4} /> : null}
      <Label x={centre} y={86} size={16} weight={lit ? 600 : 500} fill={lit ? accent : tone ?? INK}>
        {gateway}
      </Label>
      <SketchRect seedKey={`p39/handler/${channel}`} x={centre - 42} y={HANDLER_Y} w={84} h={HANDLER_H} rounded stroke={handlerBorder} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
      <Label x={centre} y={HANDLER_Y + HANDLER_H / 2} size={16} weight={lit ? 700 : 500}>
        who
      </Label>
      {showRoom ? (
        <g>
          {([-1, 1] as const).map((side) => {
            const roomX = centre + (side === -1 ? -78 : 8);
            return (
              <g key={side}>
                <SketchRect seedKey={`p39/room/${channel}/${side}`} x={roomX} y={ROOM_Y} w={70} h={ROOM_H} rounded stroke={roomLit ? accent : MUTED} strokeWidth={roomLit ? 2.2 : 1.3} dashed />
                <Label x={roomX + 35} y={ROOM_Y + ROOM_H / 2} size={16} fill={roomLit ? accent : MUTED}>
                  ห้อง
                </Label>
              </g>
            );
          })}
        </g>
      ) : null}
      {error ? (
        <Label x={centre} y={160} size={16} fill={danger}>
          {error}
        </Label>
      ) : null}
    </g>
  );
}

function Tab(props: { x: number; label: string; lit?: boolean; danger?: boolean }) {
  const { x, label, lit, danger } = props;
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey={`p39/tab/${label}`} x={x} y={TAB_Y} w={TAB_W} h={TAB_H} rounded stroke={danger ? dangerColour : lit ? accent : secondary} strokeWidth={lit ? 2.6 : 1.8} fill={lit ? accent : undefined} />
      <Label x={x + TAB_W / 2} y={TAB_Y + TAB_H / 2} size={17} weight={lit ? 600 : 500} fill={danger ? dangerColour : INK}>
        {label}
      </Label>
    </g>
  );
}

/**
 * One drawing for the whole Part: one server with two namespace channels, each with its gateway, its `who` handler and a room,
 * and one browser tab per channel below. Every element sits in the same place on every slide; a step adds or lights one thing.
 * - known: the learner's world before this Part, one server with the news channel only
 * - two: the sports channel and its tab appear; the divider between the channels
 * - trace: `who` goes from the news tab into the news channel and `news` comes back; the sports side fades
 * - both: both channels and both tabs are connected (the summary's bridge to Part 40)
 * `highlight="name"` lights the two channel names; `highlight="room"` lights the channel border and the room inside.
 * `wrong="missing"`: the sports gateway is still in `/`, so the sports tab asks for a channel that does not exist (`Invalid namespace`).
 * `wrong="base"`: the news tab connects to the base URL, lands in `/`, and waits for an answer that never comes.
 */
export function Channels(props: { step: 'known' | 'two' | 'trace' | 'both'; highlight?: 'name' | 'room'; wrong?: 'missing' | 'base' }) {
  const { step, highlight, wrong } = props;
  const primary = roleColour('primary');
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const known = step === 'known';
  const trace = step === 'trace' && wrong === undefined;
  const both = step === 'both' && wrong === undefined;
  const missing = wrong === 'missing';
  const base = wrong === 'base';
  const nameLit = highlight === 'name';
  const roomLit = highlight === 'room';
  const aria = missing
    ? 'แท็บ sports ต่อเข้าช่องที่ไม่มีอยู่ จึงได้ Invalid namespace เพราะ SportsGateway ยังอยู่ช่อง /'
    : base
      ? 'แท็บ news ต่อที่ url เดิม จึงไปอยู่ช่อง / และรอคำตอบที่ไม่มี'
      : trace
        ? 'แท็บ news ส่ง who เข้าช่อง news และได้ news กลับมา ส่วนช่อง sports ไม่เห็น event นี้'
        : both
          ? 'server เดียวมีสองช่อง news และ sports ทั้งสองแท็บต่ออยู่'
          : known
            ? 'server หนึ่งตัวมีช่อง news ช่องเดียว และแท็บ news ต่ออยู่'
            : 'server เดียวมีสองช่อง news และ sports แต่ละช่องมี gateway และห้องของตัวเอง';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={aria}>
      <SketchRect seedKey="p39/server" x={SERVER.x} y={SERVER.y} w={SERVER.w} h={SERVER.h} rounded stroke={primary} strokeWidth={2} />
      <Label x={230} y={28} size={16} weight={600} fill={primary}>
        server
      </Label>

      <Channel channel="news" x={NEWS_X} title="ช่อง news" gateway="NewsGateway" lit={trace || both} borderLit={roomLit} roomLit={roomLit} nameLit={nameLit} faded={missing || base} />
      {!known ? (
        <Channel
          channel="sports"
          x={SPORTS_X}
          title={missing ? 'ช่อง /' : 'ช่อง sports'}
          gateway="SportsGateway"
          lit={both}
          borderLit={roomLit}
          roomLit={roomLit}
          nameLit={nameLit}
          faded={trace || base}
          tone={missing ? danger : undefined}
          showRoom={!missing}
          error={missing ? 'Invalid namespace' : undefined}
        />
      ) : null}
      {!known ? <SketchLine seedKey="p39/divider" x1={230} y1={52} x2={230} y2={176} stroke={EDGE} strokeWidth={1.4} dashed /> : null}

      {base ? (
        <g>
          <SketchRect seedKey="p39/default" x={26} y={184} w={408} h={18} rounded stroke={danger} strokeWidth={2} fill={danger} />
          <Label x={230} y={193} size={16} fill={danger}>
            ช่อง /
          </Label>
        </g>
      ) : null}

      <g opacity={missing ? 0.35 : 1}>
        <Tab x={NEWS_TAB_X} label="แท็บ news" lit={trace || both} />
        {base ? (
          <SketchArrow seedKey="p39/link/news/default" x1={NEWS_C} y1={TAB_Y} x2={NEWS_C} y2={202} stroke={danger} strokeWidth={2.8} />
        ) : trace ? (
          <>
            <SketchArrow seedKey="p39/link/news/who" x1={NEWS_C - 14} y1={TAB_Y} x2={NEWS_C - 14} y2={182} stroke={accent} strokeWidth={2.8} />
            <Label x={NEWS_C - 22} y={224} anchor="end" size={16} fill={accent}>
              who
            </Label>
            <SketchArrow seedKey="p39/link/news/news" x1={NEWS_C + 14} y1={182} x2={NEWS_C + 14} y2={TAB_Y} stroke={success} strokeWidth={2.8} />
            <Label x={NEWS_C + 24} y={224} anchor="start" size={16} fill={success}>
              news
            </Label>
          </>
        ) : (
          <SketchArrow seedKey="p39/link/news" x1={NEWS_C} y1={TAB_Y} x2={NEWS_C} y2={182} stroke={both ? success : secondary} strokeWidth={both ? 2.6 : 1.8} />
        )}
      </g>
      {base ? (
        <Label x={180} y={222} anchor="start" size={16} fill={danger}>
          รอคำตอบ…
        </Label>
      ) : null}

      {!known ? (
        <g opacity={trace || base ? 0.35 : 1}>
          <Tab x={SPORTS_TAB_X} label="แท็บ sports" lit={both} danger={missing} />
          {missing ? (
            <>
              <SketchArrow seedKey="p39/link/sports/missing" x1={SPORTS_C} y1={TAB_Y} x2={SPORTS_C} y2={182} stroke={danger} strokeWidth={2.6} dashed />
              <SketchLine seedKey="p39/x/one" x1={SPORTS_C - 10} y1={172} x2={SPORTS_C + 10} y2={192} stroke={danger} strokeWidth={3} />
              <SketchLine seedKey="p39/x/two" x1={SPORTS_C + 10} y1={172} x2={SPORTS_C - 10} y2={192} stroke={danger} strokeWidth={3} />
            </>
          ) : (
            <SketchArrow seedKey="p39/link/sports" x1={SPORTS_C} y1={TAB_Y} x2={SPORTS_C} y2={182} stroke={both ? success : secondary} strokeWidth={both ? 2.6 : 1.8} />
          )}
        </g>
      ) : null}
    </svg>
  );
}
