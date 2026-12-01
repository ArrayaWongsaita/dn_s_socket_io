import { roleColour, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

// กากบาทเล็กๆ ที่จุด (x, y): รอยตัดของสาย
function Cross({ seed, x, y, r = 9, stroke }: { seed: string; x: number; y: number; r?: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={stroke} strokeWidth={3} />
    </>
  );
}

/**
 * server ตัดสายของแท็บเดียว: แท็บ A กับแท็บ B ต่างมี socket ของตัวเองอยู่ที่ server
 *   ไม่ส่ง prop    = ภาพเต็ม: สายของแท็บ A ถูกตัด แท็บ B ยังต่ออยู่
 *   focus="a"      = ตามรอยตัดของแท็บ A (แท็บ B จางลง)
 *   focus="socket" = เน้น socket A ฝั่ง server ตัวที่โค้ดเรียกว่า client
 */
export function ServerHangup(props: { focus?: 'a' | 'socket' }) {
  const { focus } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const socketFocus = focus === 'socket';
  const tracing = focus === 'a';
  const other = focus ? (socketFocus ? 0.5 : 0.8) : 1;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ตัดสายของแท็บ A แท็บ B ยังต่ออยู่">
      <Label x={81} y={30} size={17} weight={600} fill={browser}>browser</Label>
      <Label x={373} y={30} size={17} weight={600} fill={server}>server</Label>

      <SketchRect seedKey="p18/frame/browser" x={12} y={52} w={138} h={244} rounded stroke={browser} strokeWidth={1.8} />
      <SketchRect seedKey="p18/frame/server" x={310} y={52} w={138} h={244} rounded stroke={server} strokeWidth={1.8} />

      <g opacity={1}>
        <SketchRect
          seedKey="p18/tab/a"
          x={24}
          y={72}
          w={114}
          h={62}
          rounded
          stroke={danger}
          strokeWidth={tracing || socketFocus ? 2.8 : 2.2}
          fill={danger}
        />
        <Label x={81} y={90} size={17} weight={600}>แท็บ A</Label>
        <Label x={81} y={120} size={16} fill={danger} weight={600}>หลุด</Label>
      </g>

      <g opacity={other}>
        <SketchRect seedKey="p18/tab/b" x={24} y={214} w={114} h={62} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={81} y={245} size={17} weight={600}>แท็บ B</Label>
      </g>

      <g opacity={other}>
        <SketchLine seedKey="p18/wire/b" x1={138} y1={245} x2={310} y2={245} stroke={success} strokeWidth={2.2} />
        <Label x={224} y={270} size={16} fill={success} weight={600}>ยังต่ออยู่</Label>
      </g>

      <SketchLine seedKey="p18/wire/a" x1={138} y1={103} x2={310} y2={103} stroke={danger} strokeWidth={2.2} dashed />
      <Cross seed="p18/cut" x={224} y={103} stroke={danger} />
      <Label x={224} y={78} size={16} fill={danger} weight={600}>ตัดสาย</Label>

      <g>
        <SketchRect
          seedKey="p18/socket/a"
          x={322}
          y={72}
          w={114}
          h={62}
          rounded
          dashed
          stroke={socketFocus ? accent : danger}
          strokeWidth={socketFocus ? 3 : 2.2}
          fill={socketFocus ? accent : danger}
        />
        <Label x={373} y={103} size={17} weight={600}>socket A</Label>
        {socketFocus ? (
          <>
            <SketchLine seedKey="p18/socket/tag" x1={373} y1={134} x2={373} y2={150} stroke={accent} strokeWidth={1.8} />
            <Label x={373} y={166} size={16} fill={accent} weight={600}>client</Label>
          </>
        ) : null}
      </g>

      <g opacity={focus ? other : 1}>
        <SketchRect seedKey="p18/socket/b" x={322} y={214} w={114} h={62} rounded stroke={success} strokeWidth={2.2} />
        <Label x={373} y={245} size={17} weight={600}>socket B</Label>
      </g>
    </svg>
  );
}
