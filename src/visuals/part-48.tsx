import { roleColour, SketchArrow, SketchRect } from '../components';

export function ChatHistoryMerge({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'watchout' }) {
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const message = roleColour('accent');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const lost = mode === 'watchout';
  const trace = mode === 'trace';
  const liveStroke = lost ? danger : trace ? message : neutral;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={lost
        ? 'ข้อความสดมาก่อน พอประวัติจาก REST ทับรายการ ข้อความสดจึงหาย'
        : 'ประวัติจาก REST กับข้อความจาก chat:message รวมเป็นรายการเดียวใน browser'}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={18}
    >
      <SketchRect seedKey="p47/rest" x={20} y={24} w={186} h={56} rounded stroke={server} strokeWidth={2} fill={server} />
      <text x={113} y={52} fontWeight={600}>ประวัติ (REST)</text>
      <SketchRect seedKey="p47/incoming-history" x={44} y={91} w={138} h={38} rounded stroke={message} strokeWidth={1.6} fill={message} />
      <text x={113} y={110}>ใหม่ · เก่า</text>

      <SketchRect seedKey="p47/socket" x={254} y={24} w={186} h={56} rounded stroke={server} strokeWidth={2} fill={server} />
      <text x={347} y={52} fontWeight={600}>chat:message</text>
      <SketchRect seedKey="p47/incoming-live" x={278} y={91} w={138} h={38} rounded stroke={message} strokeWidth={trace ? 2.8 : 1.6} fill={message} />
      <text x={347} y={110} fontWeight={trace ? 650 : undefined}>{lost ? 'สด (มาก่อน)' : 'สด'}</text>

      <SketchArrow seedKey="p47/from-rest" x1={113} y1={134} x2={172} y2={200} stroke={lost ? danger : neutral} strokeWidth={lost ? 2.8 : 1.8} />
      <SketchArrow seedKey="p47/from-socket" x1={347} y1={134} x2={346} y2={200} stroke={liveStroke} strokeWidth={trace || lost ? 2.8 : 1.8} dashed={lost} />

      <SketchRect seedKey="p47/list" x={49} y={205} w={362} h={105} rounded stroke={browser} strokeWidth={2} fill={browser} />
      <text x={230} y={230} fontWeight={600}>รายการใน browser</text>

      <SketchRect seedKey="p47/older" x={66} y={253} w={96} h={39} rounded stroke={message} strokeWidth={1.6} fill="#ffffff" fillStyle="solid" />
      <text x={114} y={272}>เก่า</text>
      <SketchRect seedKey="p47/newer" x={182} y={253} w={96} h={39} rounded stroke={message} strokeWidth={1.6} fill="#ffffff" fillStyle="solid" />
      <text x={230} y={272}>ใหม่</text>
      <SketchRect seedKey="p47/live" x={298} y={253} w={96} h={39} rounded dashed={lost} stroke={lost ? danger : message} strokeWidth={trace || lost ? 2.8 : 1.6} fill={trace ? message : '#ffffff'} fillStyle={trace ? undefined : 'solid'} />
      <text x={346} y={272} fontWeight={trace || lost ? 650 : undefined}>{lost ? 'หาย' : 'สด'}</text>
    </svg>
  );
}
