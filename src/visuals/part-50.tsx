import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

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
      <SketchEllipse seedKey={`p50/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type Tag = { name: string; x: number; w: number };

const GENERAL: Tag[] = [
  { name: 'dao', x: 28, w: 80 },
  { name: 'bob', x: 116, w: 80 },
  { name: 'b', x: 204, w: 80 },
];
const OTHER: Tag = { name: 'ploy', x: 328, w: 100 };
const TAG_Y = 116;
const TAG_H = 66;

export type RoomDepartureStep =
  | 'known'
  | 'trace'
  | 'after'
  | 'numbered'
  | 'event'
  | 'rooms'
  | 'send'
  | 'wrongAfter'
  | 'wrongAll';

/**
 * One drawing for the whole Part: server on top, the room general with dao, bob and b, another room with ploy,
 * and two moments below — disconnecting (rooms still full) and disconnect (rooms empty).
 * - known: the Part 49 picture: server asks general with fetchSockets()
 * - trace: b's line is about to drop; the disconnecting moment appears with its rooms
 * - after: the disconnect moment joins it; b is greyed and the rooms are 0
 * - numbered: the three parts marked (the event, the rooms, the send)
 * - event / rooms / send: one part of the picture lit
 * - wrongAfter: the after moment in danger (reading rooms there gives 0)
 * - wrongAll: the send also reaches the other room (danger)
 */
export function RoomDeparture({ step }: { step: RoomDepartureStep }) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const known = step === 'known';
  const trace = step === 'trace';
  const after = step === 'after' || step === 'wrongAfter';
  const wrongAfter = step === 'wrongAfter';
  const wrongAll = step === 'wrongAll';
  const numbered = step === 'numbered';
  const event = step === 'event';
  const rooms = step === 'rooms';
  const send = step === 'send' || numbered || wrongAll;

  const showLeft = !known;
  const showRight = !known && !trace;
  const bLeaving = !known && !after;
  const bGone = after;
  const bStroke = bGone ? MUTED : bLeaving ? accent : browser;
  const bFill = bLeaving ? accent : undefined;
  const bText = bGone ? MUTED : bLeaving ? accent : INK;

  const otherStroke = wrongAll ? danger : server;
  const ployStroke = wrongAll ? danger : browser;
  const ployFill = wrongAll ? danger : undefined;
  const ployText = wrongAll ? danger : INK;

  const leftStroke = event || rooms || trace ? success : server;
  const leftFill = event ? success : undefined;
  const leftTitle = event || trace ? success : server;
  const chipStroke = rooms ? success : send ? success : server;
  const generalChipStroke = send ? accent : rooms ? success : server;
  const generalChipFill = send ? accent : rooms ? success : undefined;
  const idChipStroke = send ? MUTED : rooms ? success : server;
  const idChipFill = rooms ? success : undefined;

  const rightStroke = wrongAfter ? danger : server;
  const rightFill = wrongAfter ? danger : undefined;
  const rightTitle = wrongAfter ? danger : server;
  const rightText = wrongAfter ? danger : after ? accent : MUTED;

  const description = known
    ? 'server ถามห้อง general ด้วย fetchSockets ได้ dao bob และ b; ห้องอื่นมี ploy; ทุกสายยังต่ออยู่'
    : wrongAfter
      ? 'อ่าน client.rooms ตอน disconnect จึงว่าง; ต้องอ่านตอน disconnecting'
      : wrongAll
        ? 'ส่ง chat:left ไปถึงห้องอื่นด้วย; ต้องส่งเข้าห้องที่ b อยู่ทีละห้อง'
        : after
          ? 'ตอน disconnect b ออกจากทุกห้องแล้ว; client.rooms เหลือ 0 ห้อง'
          : send
            ? 'บอกห้อง general ว่าออกแล้ว; ข้ามห้องชื่อ id ของตัวเอง'
            : rooms
              ? 'ตอน disconnecting client.rooms ยังมี general กับห้องชื่อ id'
              : 'b กำลังจะหลุด; ตอน disconnecting ห้องของ b ยังมี general กับห้องชื่อ id';

  const tag = (item: Tag, lit: boolean, gone: boolean) => (
    <g key={item.name}>
      <SketchRect
        seedKey={`p50/tag/${item.name}`}
        x={item.x}
        y={TAG_Y}
        w={item.w}
        h={TAG_H}
        rounded
        stroke={gone ? MUTED : lit ? accent : item.name === 'ploy' ? ployStroke : browser}
        strokeWidth={gone ? 1.4 : lit ? 2.8 : wrongAll && item.name === 'ploy' ? 2.8 : 1.7}
        fill={gone ? undefined : lit ? accent : item.name === 'ploy' ? ployFill : undefined}
      />
      <SketchEllipse seedKey={`p50/hole/${item.name}`} cx={item.x + item.w / 2} cy={TAG_Y + 11} w={7} h={7} stroke={MUTED} strokeWidth={1.2} />
      <Label x={item.x + item.w / 2} y={TAG_Y + 39} weight={600} fill={gone ? MUTED : lit ? accent : item.name === 'ploy' ? ployText : INK}>
        {item.name}
      </Label>
    </g>
  );

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p50/server" x={150} y={12} w={160} h={42} rounded stroke={server} strokeWidth={2} fill={server} />
      <Label x={230} y={33} size={18} weight={600}>server</Label>

      {known ? (
        <g>
          <SketchArrow seedKey="p50/fetch" x1={230} y1={54} x2={230} y2={70} stroke={accent} strokeWidth={2.2} />
          <Label x={230} y={252} size={18} fill={success} weight={600}>ทุกสายยังต่ออยู่</Label>
        </g>
      ) : null}

      <SketchRect
        seedKey="p50/general"
        x={14}
        y={72}
        w={286}
        h={142}
        rounded
        dashed
        stroke={server}
        strokeWidth={1.8}
      />
      <SketchRect
        seedKey="p50/other"
        x={310}
        y={72}
        w={136}
        h={142}
        rounded
        dashed
        stroke={otherStroke}
        strokeWidth={wrongAll ? 2.6 : 1.8}
        fill={wrongAll ? danger : undefined}
      />
      <Label x={28} y={92} size={17} fill={server} anchor="start" weight={600}>ห้อง general</Label>
      <Label x={324} y={92} size={17} fill={wrongAll ? danger : server} anchor="start" weight={600}>ห้องอื่น</Label>

      {GENERAL.map((item) => tag(item, item.name === 'b' && bLeaving, item.name === 'b' && bGone))}
      {tag(OTHER, false, false)}

      {bLeaving ? <SketchLine seedKey="p50/drop" x1={244} y1={182} x2={244} y2={200} stroke={danger} strokeWidth={2.2} dashed /> : null}

      {send ? (
        <g>
          <SketchArrow
            seedKey="p50/chat"
            x1={244}
            y1={116}
            x2={150}
            y2={106}
            stroke={accent}
            strokeWidth={numbered ? 2.2 : 3.2}
          />
          <Label x={197} y={100} size={16} fill={accent} weight={600}>chat:left</Label>
        </g>
      ) : null}

      {wrongAll ? (
        <SketchArrow seedKey="p50/all" x1={244} y1={116} x2={330} y2={106} stroke={danger} strokeWidth={3.2} />
      ) : null}

      {showLeft ? (
        <g>
          <SketchRect
            seedKey="p50/left"
            x={14}
            y={228}
            w={226}
            h={90}
            rounded
            stroke={leftStroke}
            strokeWidth={event || trace ? 2.8 : 1.8}
            fill={leftFill}
          />
          <Label x={127} y={248} size={17} fill={leftTitle} weight={600}>disconnecting</Label>

          <SketchRect seedKey="p50/id-chip" x={26} y={262} w={78} h={34} rounded stroke={idChipStroke} strokeWidth={rooms ? 2.6 : 1.7} fill={idChipFill} />
          <Label x={65} y={280} size={16} fill={send ? MUTED : rooms ? success : INK} weight={send ? undefined : rooms ? 600 : undefined}>b-id</Label>
          {send ? (
            <g>
              <SketchLine seedKey="p50/id-x1" x1={31} y1={270} x2={45} y2={288} stroke={MUTED} strokeWidth={2.2} />
              <SketchLine seedKey="p50/id-x2" x1={45} y1={270} x2={31} y2={288} stroke={MUTED} strokeWidth={2.2} />
            </g>
          ) : null}

          <SketchRect
            seedKey="p50/room-chip"
            x={114}
            y={262}
            w={94}
            h={34}
            rounded
            stroke={generalChipStroke}
            strokeWidth={send || rooms ? 2.6 : 1.7}
            fill={generalChipFill}
          />
          <Label x={161} y={280} size={16} fill={send || rooms ? accent : INK} weight={send || rooms ? 600 : undefined}>general</Label>
        </g>
      ) : null}

      {showRight ? (
        <g>
          <SketchRect
            seedKey="p50/right"
            x={252}
            y={228}
            w={194}
            h={90}
            rounded
            stroke={rightStroke}
            strokeWidth={wrongAfter ? 2.8 : 1.8}
            fill={rightFill}
          />
          <Label x={349} y={248} size={17} fill={rightTitle} weight={600}>disconnect</Label>
          <Label x={349} y={284} size={22} fill={rightText} weight={700}>0 ห้อง</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={30} y={242} n={1} />
          <Dot x={222} y={262} n={2} />
          <Dot x={250} y={100} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
