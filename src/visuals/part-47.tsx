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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p47/dot/${props.n}`} cx={props.x} cy={props.y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The ask: the page's url, in the lines the tab has room for. */
const URL_LINES = ['GET /lesson47/', 'rooms/general/', 'messages', '?limit=2'];
/** The generic room's rows, then the row of another room at the bottom of the table. */
const ROW_YS = [78, 112, 146];
const SPARE_Y = 180;
const OTHER_Y = 250;
const SLOT_YS = [200, 234];
const STALE_SLOT_Y = 270;

export type HistoryStep = 'stored' | 'ask' | 'numbered' | 'values' | 'where' | 'orderBy' | 'take';
export type HistoryWrong = 'noWhere' | 'noOrder' | 'stale';

type Tone = 'accent' | 'muted' | 'danger' | 'success';

/**
 * One drawing for the whole Part: the page's tab on the left, its request and the list it gets; `findMany` with its three options
 * in the middle; the `Message` table on the right. Every element sits in the same place on every slide.
 * - stored: the table is full and the page's list is still empty (the bridge from Part 46)
 * - ask: one ask traced — the url, the request, findMany, the two newest rows back in the list
 * - numbered: ask with dots 1–3 on where, orderBy, take
 * - values: ask with the two values the route hands over (room from the path, limit from `?limit=2`)
 * - where: only the rows of the requested room pass
 * - orderBy: the list comes back newest first
 * - take: only the two newest rows of the list are kept
 * `highlight` lights one option's label; `wrong` draws the mistake in the danger colour.
 */
export function MessageHistory(props: { step: HistoryStep; highlight?: 'where' | 'orderBy' | 'take'; wrong?: HistoryWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const show = step !== 'stored';
  const values = step === 'values';
  const stale = wrong === 'stale';
  const wrongWhere = wrong === 'noWhere';
  const wrongOrder = wrong === 'noOrder';
  const lit = highlight ?? (step === 'where' || step === 'orderBy' || step === 'take' ? step : undefined);
  const listIds = wrongWhere ? ['ห้องอื่น', '#3'] : wrongOrder ? ['#1', '#2'] : ['#3', '#2'];
  const listTone: Tone = wrongWhere || wrongOrder ? 'danger' : step === 'take' ? 'success' : 'accent';
  // A slide shows where the mistake is: on `noWhere` only the row that came from the other room is wrong.
  const slotTones: Tone[] = wrongWhere ? ['danger', 'accent'] : [listTone, listTone];
  const keep = step === 'take';

  const tone = (name: Tone) => (name === 'muted' ? MUTED : name === 'danger' ? danger : name === 'success' ? success : accent);

  const row = (key: string, id: string, y: number, rowTone: Tone, thick: boolean) => (
    <g key={key}>
      <SketchRect
        seedKey={`p47/row/${key}`}
        x={338}
        y={y}
        w={100}
        h={30}
        rounded
        stroke={tone(rowTone)}
        strokeWidth={thick ? 2.6 : 1.6}
        dashed={rowTone === 'muted'}
        fill={thick ? tone(rowTone) : undefined}
      />
      <Label x={388} y={y + 15} weight={thick ? 700 : 500} fill={rowTone === 'muted' ? MUTED : rowTone === 'accent' ? INK : tone(rowTone)}>
        {id}
      </Label>
    </g>
  );

  const generalrows = ROW_YS.map((y, index) => {
    const id = `#${index + 1}`;
    if (keep) return row(id, id, y, index === 0 ? 'muted' : 'success', index !== 0);
    if (wrongOrder && index < 2) return row(id, id, y, 'danger', true);
    if (step === 'where' && !wrongWhere && !stale) return row(id, id, y, 'accent', true);
    return row(id, id, y, 'accent', false);
  });

  const otherRow = row(
    'other',
    'ห้องอื่น',
    OTHER_Y,
    wrongWhere ? 'danger' : step === 'where' && !stale ? 'muted' : keep ? 'muted' : 'accent',
    wrongWhere || (step === 'where' && !stale),
  );

  const slot = (y: number, id: string, slotTone: Tone) => (
    <g key={`slot/${y}`}>
      <SketchRect seedKey={`p47/slot/${y}`} x={24} y={y} w={132} h={28} rounded stroke={tone(slotTone)} strokeWidth={1.8} fill={tone(slotTone)} />
      <Label x={90} y={y + 14} weight={700} fill={slotTone === 'accent' ? INK : tone(slotTone)}>{id}</Label>
    </g>
  );

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="หน้าเว็บขอประวัติของห้อง findMany อ่านตาราง Message แล้วได้รายการ">
      {/* หน้าเว็บ: ที่อยู่ที่ขอ และรายการที่ได้ */}
      <SketchRect seedKey="p47/tab" x={14} y={16} w={152} h={300} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={90} y={40} size={18} weight={600} fill={browser}>หน้าเว็บ</Label>
      {show
        ? URL_LINES.map((line, index) => (
            <Label key={line} x={90} y={70 + index * 24} fill={values ? accent : INK} weight={values ? 600 : undefined}>
              {line}
            </Label>
          ))
        : null}
      {show && !values ? <SketchLine seedKey="p47/tab/rule" x1={26} y1={162} x2={154} y2={162} stroke={MUTED} strokeWidth={1.2} dashed /> : null}
      {values ? (
        <g>
          <SketchRect seedKey="p47/values/room" x={24} y={170} w={132} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={90} y={187} weight={600} fill={INK}>room: general</Label>
          <SketchRect seedKey="p47/values/limit" x={24} y={214} w={132} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={90} y={231} weight={600} fill={INK}>limit: &quot;2&quot;</Label>
        </g>
      ) : (
        <g>
          <Label x={90} y={184} weight={600} fill={listTone === 'danger' ? danger : INK}>ผลที่ได้</Label>
          {step === 'stored' ? (
            <g>
              {SLOT_YS.map((y) => (
                <SketchRect key={`empty/${y}`} seedKey={`p47/slot/empty/${y}`} x={24} y={y} w={132} h={28} rounded stroke={MUTED} strokeWidth={1.4} dashed />
              ))}
              <Label x={90} y={286} fill={MUTED}>ยังไม่มีข้อความ</Label>
            </g>
          ) : (
            <g>
              {SLOT_YS.map((y, index) => slot(y, listIds[index] ?? '', slotTones[index] ?? listTone))}
              {stale ? (
                <g>
                  <SketchRect seedKey="p47/slot/stale" x={24} y={STALE_SLOT_Y} w={132} h={28} rounded stroke={danger} strokeWidth={2} dashed />
                  <Label x={62} y={STALE_SLOT_Y + 14} weight={700} fill={danger}>#4</Label>
                  <Label x={116} y={STALE_SLOT_Y + 14} weight={600} fill={danger}>ใหม่</Label>
                </g>
              ) : null}
              {lit === 'orderBy' && !wrongOrder ? <Label x={90} y={284} weight={600} fill={accent}>ใหม่ → เก่า</Label> : null}
              {lit === 'take' ? <Label x={90} y={284} weight={600} fill={success}>2 แถว</Label> : null}
              {wrongOrder ? <Label x={90} y={284} weight={600} fill={danger}>ของเก่า 2 แถว</Label> : null}
              {wrongWhere ? <Label x={90} y={284} weight={600} fill={danger}>ห้องอื่นปนมา</Label> : null}
            </g>
          )}
        </g>
      )}

      {/* findMany กับสามอย่างที่รับ */}
      {show ? (
        <g>
          <SketchRect seedKey="p47/findMany" x={196} y={56} w={104} h={160} rounded stroke={server} strokeWidth={1.8} />
          <Label x={248} y={78} weight={600} fill={server}>findMany</Label>
          <Label x={248} y={112} weight={lit === 'where' ? 700 : 400} fill={wrongWhere ? danger : lit === 'where' ? accent : INK}>where</Label>
          <Label x={248} y={146} weight={lit === 'orderBy' ? 700 : 400} fill={wrongOrder ? danger : lit === 'orderBy' ? accent : INK}>orderBy</Label>
          <Label x={248} y={180} weight={lit === 'take' ? 700 : 400} fill={lit === 'take' ? accent : INK}>take</Label>
          {wrongWhere ? <SketchLine seedKey="p47/strike/where" x1={226} y1={112} x2={270} y2={112} stroke={danger} strokeWidth={2.4} /> : null}
          {wrongOrder ? <SketchLine seedKey="p47/strike/orderBy" x1={212} y1={146} x2={284} y2={146} stroke={danger} strokeWidth={2.4} /> : null}
          <SketchArrow seedKey="p47/ask" x1={168} y1={90} x2={194} y2={90} stroke={accent} strokeWidth={2.4} />
          <SketchArrow seedKey="p47/read" x1={302} y1={90} x2={328} y2={90} stroke={accent} strokeWidth={2.4} />
          {values ? null : (
            <g>
              <SketchArrow seedKey="p47/answer" x1={248} y1={218} x2={170} y2={252} stroke={accent} strokeWidth={2.4} />
            </g>
          )}
          {step === 'numbered' ? (
            <g>
              <Dot x={188} y={112} n={1} />
              <Dot x={188} y={146} n={2} />
              <Dot x={188} y={180} n={3} />
            </g>
          ) : null}
        </g>
      ) : null}

      {/* ตาราง Message: ห้อง general สามแถว กับแถวของห้องอื่นอีกหนึ่ง */}
      <SketchRect seedKey="p47/table" x={330} y={6} w={116} h={282} rounded stroke={server} strokeWidth={1.8} />
      <Label x={340} y={28} anchor="start" weight={600} fill={server}>ตาราง</Label>
      <Label x={340} y={48} anchor="start" weight={600} fill={server}>Message</Label>
      <Label x={340} y={68} anchor="start" weight={600} fill={step === 'where' && !wrongWhere && !stale ? accent : INK}>general</Label>
      {generalrows}
      {stale ? row('spare', '#4', SPARE_Y, 'danger', true) : null}
      <Label x={340} y={240} anchor="start" weight={600} fill={wrongWhere ? danger : MUTED}>random</Label>
      {otherRow}
    </svg>
  );
}
