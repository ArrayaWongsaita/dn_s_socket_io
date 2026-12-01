import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="middle"
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono)' : undefined}
    >
      {children}
    </text>
  );
}

type Leg = 'polling' | 'upgrade' | 'websocket';

/**
 * ทางต่อของ Engine.IO จากซ้ายไปขวา: browser กับ server
 * 1 polling = HTTP request ค้างไว้ แล้ว upgrade ย้ายไป 3 websocket สายเดียว
 *   focus="polling"  = สายแรก (HTTP) · "upgrade" = ก้าวที่ย้ายสาย · "websocket" = สายที่ได้มา
 *   ช่วงที่ไม่ใช่ focus จางลง เพื่อให้เห็นว่าสไลด์กำลังพูดถึงท่อนไหน
 */
export function TransportLine(props: { focus?: Leg }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const neutral = roleColour('neutral');
  const polling = focus === 'polling';
  const upgrade = focus === 'upgrade';
  const fade = (on: boolean) => (focus === undefined || on ? 1 : 0.35);
  const pollColour = polling ? accent : INK;
  const upColour = upgrade ? accent : MUTED;
  const pipeColour = upgrade ? accent : success;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ต่อด้วย polling ก่อน แล้ว upgrade เป็น websocket">
      <SketchRect seedKey="p14/line/browser" x={14} y={50} w={96} h={232} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={62} y={166} size={17} weight={600}>browser</Label>
      <SketchRect seedKey="p14/line/server" x={350} y={50} w={96} h={232} rounded stroke={server} strokeWidth={1.8} />
      <Label x={398} y={166} size={17} weight={600}>server</Label>

      <g opacity={fade(polling)}>
        <SketchArrow seedKey="p14/line/get" x1={116} y1={92} x2={344} y2={92} stroke={pollColour} strokeWidth={polling ? 2.8 : 1.8} />
        <Label x={230} y={72} size={16} fill={pollColour} weight={600}>1 polling</Label>
        <SketchArrow seedKey="p14/line/back" x1={344} y1={124} x2={116} y2={124} stroke={pollColour} strokeWidth={polling ? 2.4 : 1.6} />
        <Label x={230} y={144} size={16} fill={polling ? pollColour : MUTED}>รอจนมีของ</Label>
      </g>

      <g opacity={fade(upgrade)}>
        <SketchArrow seedKey="p14/line/switch" x1={168} y1={160} x2={168} y2={198} stroke={upColour} strokeWidth={upgrade ? 3 : 1.8} />
        <Label x={184} y={178} size={16} anchor="start" fill={upColour} weight={600}>2 upgrade</Label>
      </g>

      <g opacity={fade(upgrade || focus === 'websocket')}>
        <SketchRect seedKey="p14/line/pipe" x={116} y={206} w={228} h={36} rounded stroke={pipeColour} strokeWidth={2.6} fill={pipeColour} />
        <Label x={230} y={224} size={16} fill={pipeColour} weight={600}>3 websocket</Label>
        <Label x={230} y={266} size={16} fill={neutral}>สายเดียว เปิดค้าง</Label>
      </g>
    </svg>
  );
}

type Level = { pill: string; note: string; role: 'secondary' | 'accent' | 'success' };

/** ชั้นที่ซ้อนอยู่ใต้ socket เรียงลงมา: socket → .io (manager) → .engine → .transport → .name */
const LEVELS: Level[] = [
  { pill: 'socket', note: 'ที่ io() คืนมา', role: 'secondary' },
  { pill: '.io', note: 'manager · ถือสายจริง', role: 'secondary' },
  { pill: '.engine', note: 'engine · เลือกสายให้', role: 'accent' },
  { pill: '.transport', note: 'สายที่ใช้อยู่ตอนนี้', role: 'accent' },
  { pill: '.name', note: 'polling / websocket', role: 'success' },
];
const TOP = 18;
const PITCH = 62;
const H = 44;
const PILL = { x: 24, w: 172 };
const NOTE_X = 214;
const markRow = { socket: 0, engine: 2 } as const;

/**
 * ห้าชั้นเรียงลงมา อ่านจากบนลงล่าง: socket ที่ถืออยู่ → manager ที่ถือสายจริง → engine → transport → name
 *   event = ชั้นที่ event 'upgrade' เข้ามาถึง
 *     "engine" = ที่ที่มันมาถึงจริง (ขีดถูก) · "socket" = ที่ที่มือใหม่ไปรอ (ขีดผิด)
 */
export function UnderSocket(props: { event?: 'socket' | 'engine' }) {
  const { event } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const marked = event === undefined ? -1 : markRow[event];
  const on = event === 'socket' ? danger : accent;
  const markTop = TOP + marked * PITCH;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ชั้นใต้ socket: manager, engine, transport และชื่อสาย">
      {LEVELS.map((level, index) => {
        const top = TOP + index * PITCH;
        const mid = top + H / 2;
        const lit = index === marked;
        const stroke = lit ? on : roleColour(level.role);
        return (
          <g key={level.pill}>
            {index > 0 ? (
              <SketchArrow seedKey={`p14/under/down/${index}`} x1={110} y1={top - 18} x2={110} y2={top - 1} stroke={MUTED} strokeWidth={1.6} head={7} />
            ) : null}
            <SketchRect
              seedKey={`p14/under/pill/${index}`}
              x={PILL.x}
              y={top}
              w={PILL.w}
              h={H}
              rounded
              stroke={stroke}
              strokeWidth={lit ? 2.8 : 1.8}
              fill={lit ? stroke : undefined}
            />
            <Label x={PILL.x + PILL.w / 2} y={mid} size={17} weight={600} mono>{level.pill}</Label>
            {lit ? null : (
              <Label x={NOTE_X} y={mid} size={16} anchor="start" fill={MUTED}>{level.note}</Label>
            )}
          </g>
        );
      })}

      {marked < 0 ? null : (
        <g>
          <SketchArrow
            seedKey="p14/under/event"
            x1={440}
            y1={markTop + H / 2 + 12}
            x2={204}
            y2={markTop + H / 2 + 12}
            stroke={on}
            strokeWidth={2.4}
            dashed={event === 'socket'}
          />
          <Label x={300} y={markTop + H / 2 - 8} size={16} fill={on} weight={600} mono>{"'upgrade'"}</Label>
          {event === 'socket' ? (
            <>
              <SketchLine seedKey="p14/under/cross1" x1={354} y1={markTop + 6} x2={370} y2={markTop + 22} stroke={danger} strokeWidth={2.6} />
              <SketchLine seedKey="p14/under/cross2" x1={370} y1={markTop + 6} x2={354} y2={markTop + 22} stroke={danger} strokeWidth={2.6} />
            </>
          ) : (
            <>
              <SketchLine seedKey="p14/under/tick1" x1={352} y1={markTop + 15} x2={358} y2={markTop + 22} stroke={success} strokeWidth={2.6} />
              <SketchLine seedKey="p14/under/tick2" x1={358} y1={markTop + 22} x2={372} y2={markTop + 6} stroke={success} strokeWidth={2.6} />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
