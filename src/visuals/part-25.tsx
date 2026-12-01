import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * server ถือ socket หนึ่งตัวต่อหนึ่งแท็บ แล้วส่ง event ลงสายของแท็บนั้นเอง
 *   ไม่ส่ง prop      = ภาพเต็ม: event ลงสาย A สายเดียว B C ไม่ได้อะไร
 *   focus="push"    = เน้นการส่งที่ไม่ได้ถาม: ลูกศรลงกับซอง event
 *   focus="socket"  = เน้น socket A ว่าเป็น client ที่ server ใช้ส่ง
 *   mode="noLine"   = ระวัง: แท็บที่ยังไม่ต่อยังไม่มี socket ให้ส่ง
 */
export function OneLine(props: { focus?: 'push' | 'socket'; mode?: 'noLine' }) {
  const { focus, mode } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const push = focus === 'push';
  const socket = focus === 'socket';
  const noLine = mode === 'noLine';
  const rows = [
    { key: 'A', y: 100 },
    { key: 'B', y: 175 },
    { key: 'C', y: 250 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่ง event ลงสายของแท็บหนึ่งโดยไม่ได้ถามก่อน">
      <SketchRect seedKey="p25/line/server" x={14} y={24} w={150} h={282} rounded stroke={server} strokeWidth={1.8} />
      <Label x={89} y={46} size={16} weight={600} fill={server}>server</Label>

      {rows.map((row, i) => {
        const isA = i === 0;
        const isB = i === 1;
        const chipLit = isA && (push || socket);
        const tabLit = isA && push;
        const missing = noLine && isB;
        const quiet = (push || socket) && !isA;
        const tabQuiet = quiet;
        return (
          <g key={row.key} opacity={quiet ? 0.4 : 1}>
            <SketchRect
              seedKey={`p25/line/chip/${row.key}`}
              x={30}
              y={row.y - 26}
              w={118}
              h={52}
              rounded
              dashed={missing}
              stroke={missing ? danger : chipLit ? accent : server}
              strokeWidth={missing || chipLit ? 3 : 1.4}
              fill={chipLit ? accent : undefined}
            />
            {socket && isA ? (
              <>
                <Label x={89} y={row.y - 13} size={16} weight={600}>socket A</Label>
                <Label x={89} y={row.y + 13} size={16} weight={600} fill={accent}>client</Label>
              </>
            ) : (
              <Label x={89} y={row.y} size={16} weight={chipLit ? 600 : undefined} fill={missing ? danger : INK}>
                {missing ? 'ไม่มี socket' : `socket ${row.key}`}
              </Label>
            )}

            {missing ? (
              <>
                <SketchArrow seedKey="p25/line/wire/B" x1={148} y1={row.y} x2={332} y2={row.y} stroke={danger} strokeWidth={1.8} dashed />
                <SketchLine seedKey="p25/line/cross/a" x1={278} y1={row.y - 8} x2={294} y2={row.y + 8} stroke={danger} strokeWidth={2.4} />
                <SketchLine seedKey="p25/line/cross/b" x1={294} y1={row.y - 8} x2={278} y2={row.y + 8} stroke={danger} strokeWidth={2.4} />
                <Label x={220} y={row.y + 27} size={16} fill={danger} weight={600}>ไม่มีสาย</Label>
              </>
            ) : (
              <SketchArrow
                seedKey={`p25/line/wire/${row.key}`}
                x1={148}
                y1={row.y}
                x2={332}
                y2={row.y}
                stroke={isA ? accent : quiet ? MUTED : INK}
                strokeWidth={isA ? (push ? 3 : 2.2) : 1.4}
              />
            )}

            <SketchRect
              seedKey={`p25/line/tab/${row.key}`}
              x={332}
              y={row.y - 28}
              w={114}
              h={56}
              rounded
              dashed={missing}
              stroke={missing ? danger : tabLit ? accent : browser}
              strokeWidth={missing || tabLit ? 2.6 : 1.8}
              fill={tabLit ? accent : undefined}
            />
            {missing ? (
              <>
                <Label x={389} y={row.y - 13} size={16} weight={600} fill={danger}>แท็บ B</Label>
                <Label x={389} y={row.y + 13} size={16} fill={danger}>ยังไม่ต่อ</Label>
              </>
            ) : (
              <Label x={389} y={row.y} size={17} weight={600} fill={tabQuiet ? MUTED : INK}>{`แท็บ ${row.key}`}</Label>
            )}
          </g>
        );
      })}

      <SketchRect
        seedKey="p25/line/event"
        x={186}
        y={52}
        w={112}
        h={34}
        stroke={accent}
        strokeWidth={push ? 3 : 2.2}
        fill={accent}
      />
      <Label x={242} y={69} size={16} weight={600} fill={INK}>welcome</Label>
      {push ? <Label x={240} y={126} size={16} fill={accent} weight={600}>ไม่ได้ถาม</Label> : null}
    </svg>
  );
}
