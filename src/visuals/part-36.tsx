import { roleColour, SketchArrow, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

type Mode = 'overview' | 'join' | 'fresh';

const ROOMS = [
  { name: 'ห้อง red', x: 30, chips: ['socket #a', 'socket #b'] },
  { name: 'ห้อง blue', x: 240, chips: ['socket #c'] },
];

/**
 * ห้องคือรายชื่อ socket ที่ server จดไว้: server (กรอบใหญ่) เก็บห้อง red / blue ซึ่งมี socket อยู่ในรายชื่อ
 *   overview = ภาพเต็ม: red มี socket #a กับ #b, blue มี #c และมี socket #d ที่ยังไม่เข้าห้องไหน
 *   join     = ตาม socket #d ที่เข้าห้อง red: ลูกศรจากที่ว่างขึ้นไปในห้อง red ที่สว่างขึ้น
 *   fresh    = ระวัง: ต่อใหม่ได้ socket ใหม่ที่ rooms ว่าง ยังไม่ได้อยู่ห้องไหน
 */
export function Rooms({ mode = 'overview' }: { mode?: Mode }) {
  const server = roleColour('primary');
  const socket = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const joining = mode === 'join';
  const fresh = mode === 'fresh';
  const outsider = fresh ? 'socket ใหม่' : 'socket #d';
  const outsiderColour = fresh ? danger : joining ? accent : socket;
  const lit = joining || fresh;
  const description = fresh
    ? 'socket ใหม่ที่ยังไม่เข้าห้องไหน rooms ว่าง ขณะที่ socket อื่นยังอยู่ในห้อง red และ blue'
    : joining
      ? 'socket #d เข้าห้อง red ที่ server จดรายชื่อ socket ไว้'
      : 'server จดรายชื่อ socket ของห้อง red และ blue และมี socket #d ที่ยังไม่เข้าห้องไหน';
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={description}>
      <SketchRect seedKey="p36/panel" x={14} y={12} w={432} h={296} rounded stroke={server} strokeWidth={1.8} />
      <Label x={30} y={36} anchor="start" fill={server} weight={600}>server</Label>

      {ROOMS.map((room) => {
        const inRoom = joining && room.name === 'ห้อง red';
        return (
          <g key={room.name}>
            <SketchRect
              seedKey={`p36/room/${room.name}`}
              x={room.x}
              y={52}
              w={190}
              h={136}
              rounded
              dashed
              stroke={server}
              strokeWidth={inRoom ? 3 : 1.8}
              fill={inRoom ? server : undefined}
            />
            <Label x={room.x + 14} y={74} anchor="start" size={17} weight={600}>{room.name}</Label>
            {room.chips.map((chip, i) => (
              <g key={chip}>
                <SketchRect seedKey={`p36/chip/${chip}`} x={room.x + 12} y={88 + i * 48} w={166} h={40} rounded stroke={socket} strokeWidth={1.8} />
                <Label x={room.x + 95} y={108 + i * 48}>{chip}</Label>
              </g>
            ))}
          </g>
        );
      })}

      {/* socket ที่ต่ออยู่แล้วแต่ยังไม่เข้าห้องไหน */}
      <SketchRect
        seedKey="p36/outsider"
        x={42}
        y={244}
        w={166}
        h={44}
        rounded
        stroke={outsiderColour}
        strokeWidth={lit ? 3 : 1.8}
        fill={lit ? outsiderColour : undefined}
      />
      <Label x={125} y={266} weight={lit ? 600 : undefined}>{outsider}</Label>

      {joining ? (
        <>
          <SketchArrow seedKey="p36/into" x1={125} y1={242} x2={125} y2={192} stroke={accent} strokeWidth={3} />
          <Label x={140} y={216} anchor="start" size={17} fill={accent} weight={600}>join</Label>
        </>
      ) : null}

      {fresh ? <Label x={222} y={266} anchor="start" fill={danger} weight={600}>rooms = []</Label> : null}
    </svg>
  );
}
