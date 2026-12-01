import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const browser = roleColour('secondary');
const server = roleColour('primary');
const data = roleColour('accent');
const danger = roleColour('danger');
const success = roleColour('success');
const ink = '#2b2b2b';

function Label({ x, y, children, colour = ink }: { x: number; y: number; children: string; colour?: string }) {
  return (
    <text x={x} y={y} fill={colour} fontSize={17} fontWeight={600} textAnchor="middle" dominantBaseline="middle">
      {children}
    </text>
  );
}

export function ConnectionOutcome({ highlight, mode }: {
  highlight?: 'rejection' | 'data';
  mode?: 'offline';
}) {
  const offline = mode === 'offline';
  const focusData = highlight === 'data';
  const focusError = highlight === 'rejection' || offline;

  return (
    <svg
      viewBox={offline ? '0 0 460 168' : '0 0 460 278'}
      className="rs-figure"
      role="img"
      aria-label={offline
        ? 'เมื่อ server ปิดอยู่ browser ต่อไม่ถึงและได้ connect_error'
        : 'ต่อผ่านแล้ว server เก็บชื่อ dao ใน socket.data เมื่อถูกปฏิเสธ browser ได้ connect_error พร้อมข้อความ ไม่มีสิทธิ์'}
    >
      <Label x={85} y={30} colour={browser}>browser</Label>
      <Label x={366} y={30} colour={server}>server</Label>

      {!offline && (
        <g opacity={highlight === 'rejection' ? 0.5 : 1}>
          <SketchRect seedKey="p42/accepted" x={16} y={59} w={138} h={91} rounded stroke={browser} />
          <Label x={85} y={90} colour={success}>ต่อผ่าน</Label>
          <Label x={85} y={119}>dao</Label>
          <SketchRect seedKey="p42/data" x={290} y={59} w={152} h={91} rounded stroke={focusData ? data : server} strokeWidth={focusData ? 3 : 1.6} fill={data} />
          <Label x={366} y={90}>socket.data</Label>
          <Label x={366} y={119}>name: dao</Label>

          <Label x={222} y={69}>whoami</Label>
          <SketchArrow seedKey="p42/whoami" x1={160} y1={89} x2={284} y2={89} stroke={data} />
          <SketchArrow seedKey="p42/ack" x1={284} y1={115} x2={160} y2={115} stroke={data} strokeWidth={focusData ? 3 : 1.6} />
          <Label x={222} y={138}>ack: dao</Label>
        </g>
      )}

      <g transform={offline ? 'translate(0 -111)' : undefined} opacity={focusData ? 0.5 : 1}>
        <SketchRect seedKey="p42/error" x={16} y={182} w={138} h={70} rounded stroke={focusError ? danger : browser} strokeWidth={focusError ? 3 : 1.6} fill={focusError ? danger : undefined} />
        <Label x={85} y={217}>connect_error</Label>
        <SketchRect seedKey="p42/rejected" x={290} y={182} w={152} h={70} rounded stroke={server} dashed={offline} />
        <Label x={366} y={217}>{offline ? 'ปิดอยู่' : 'ปฏิเสธ token'}</Label>

        {offline ? (
          <>
            <Label x={222} y={195}>ต่อไม่ถึง</Label>
            <SketchLine seedKey="p42/unreachable" x1={160} y1={217} x2={263} y2={217} stroke={danger} dashed />
            <Label x={274} y={217} colour={danger}>×</Label>
          </>
        ) : (
          <>
            <Label x={222} y={195}>ไม่มีสิทธิ์</Label>
            <SketchArrow seedKey="p42/rejection" x1={284} y1={217} x2={160} y2={217} stroke={danger} strokeWidth={focusError ? 3 : 1.6} />
          </>
        )}
      </g>
    </svg>
  );
}
