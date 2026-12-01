import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

type Mode = 'overview' | 'trace' | 'earlyAck';

export function JoinRoom({ mode = 'overview' }: { mode?: Mode }) {
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const message = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const earlyAck = mode === 'earlyAck';
  const trace = mode === 'trace';
  const roomTop = earlyAck ? 230 : 140;
  const ackY = earlyAck ? 148 : 268;
  const ackColour = earlyAck ? danger : success;
  const label = earlyAck
    ? 'แท็บขอเข้าห้อง general แล้วได้ ack ก่อนเวลา แท็บส่งข้อความก่อนที่ server จะเพิ่ม socket เข้าห้อง'
    : 'แท็บขอเข้าห้อง general แล้ว server เพิ่ม socket ของแท็บเข้าห้องก่อนตอบ ack';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={label}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={18}
      fontWeight={600}
      fill="#2b2b2b"
    >
      <SketchRect seedKey="p43/tab" x={26} y={20} w={108} h={40} rounded stroke={browser} fill={browser} />
      <text x={80} y={40}>แท็บ dao</text>
      <SketchRect seedKey="p43/server" x={326} y={20} w={108} h={40} rounded stroke={server} fill={server} />
      <text x={380} y={40}>server</text>

      <SketchLine seedKey="p43/tab-lane" x1={80} y1={64} x2={80} y2={301} stroke={browser} dashed />
      <SketchLine seedKey="p43/server-lane" x1={380} y1={64} x2={380} y2={roomTop - 4} stroke={server} dashed />
      {!earlyAck && (
        <SketchLine seedKey="p43/server-lane-end" x1={380} y1={roomTop + 79} x2={380} y2={301} stroke={server} dashed />
      )}

      <SketchArrow seedKey="p43/request" x1={84} y1={104} x2={376} y2={104} stroke={message} strokeWidth={2.2} />
      <text x={230} y={83} fill={message}>room:join · general</text>

      <SketchRect
        seedKey="p43/room"
        x={316}
        y={roomTop}
        w={128}
        h={75}
        rounded
        stroke={trace ? success : server}
        strokeWidth={trace ? 3 : 1.8}
        fill={trace ? success : undefined}
      />
      <text x={380} y={roomTop + 18} fontSize={16}>ห้อง general</text>
      <SketchRect seedKey="p43/socket" x={326} y={roomTop + 33} w={108} h={33} rounded stroke={browser} />
      <text x={380} y={roomTop + 49} fontSize={16}>socket dao</text>

      <SketchArrow seedKey="p43/ack" x1={376} y1={ackY} x2={84} y2={ackY} stroke={ackColour} strokeWidth={trace || earlyAck ? 3 : 2.2} />
      <text x={230} y={ackY - 20} fill={ackColour}>{earlyAck ? 'ack ก่อนเวลา' : 'ack เข้าแล้ว'}</text>

      {earlyAck && (
        <>
          <SketchArrow seedKey="p43/chat" x1={84} y1={202} x2={376} y2={202} stroke={danger} strokeWidth={2.2} dashed />
          <text x={230} y={182} fill={danger}>ส่งข้อความ</text>
        </>
      )}
    </svg>
  );
}
