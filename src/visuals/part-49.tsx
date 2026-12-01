import { roleColour, SketchArrow, SketchRect } from '../components';

const server = roleColour('primary');
const accent = roleColour('accent');
const success = roleColour('success');
const danger = roleColour('danger');

export function RoomDeparture({ highlight }: { highlight?: 'before' | 'after' }) {
  const before = highlight === 'before';
  const after = highlight === 'after';
  const beforeColour = before ? success : server;
  const afterColour = after ? danger : server;

  return (
    <svg
      viewBox="0 0 420 202"
      className="rs-figure"
      role="img"
      aria-label="ตอน disconnecting b อยู่ในห้อง client.id และ general ตอน disconnect b ออกจากทั้งสองห้องแล้ว"
    >
      <g textAnchor="middle" dominantBaseline="middle" fontSize={18} fontWeight={600}>
        <text x={109} y={32} fill={beforeColour}>disconnecting</text>
        <text x={332} y={32} fill={afterColour}>disconnect</text>

        <SketchRect seedKey="p49/before" x={14} y={58} w={190} h={112} rounded stroke={beforeColour} strokeWidth={before ? 3 : 2} fill={before ? success : undefined} />
        <SketchRect seedKey="p49/after" x={258} y={58} w={148} h={112} rounded stroke={afterColour} strokeWidth={after ? 3 : 2} fill={after ? danger : undefined} />
        <SketchArrow seedKey="p49/cleanup" x1={213} y1={114} x2={249} y2={114} stroke={accent} strokeWidth={2.5} />

        <text x={109} y={86} fill="#2b2b2b">client.rooms</text>
        <text x={332} y={86} fill="#2b2b2b">client.rooms</text>

        <SketchRect seedKey="p49/private-room" x={25} y={109} w={84} h={42} rounded stroke={server} />
        <text x={67} y={130} fill={server} fontSize={16}>client.id</text>
        <SketchRect seedKey="p49/general" x={118} y={109} w={74} h={42} rounded stroke={success} />
        <text x={155} y={130} fill={success} fontSize={16}>general</text>
        <text x={332} y={130} fill={afterColour}>0 ห้อง</text>
      </g>
    </svg>
  );
}
