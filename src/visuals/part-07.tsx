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

/**
 * ข้อความก้อนเดียวออกจาก server ไปหาทุกสายใน wss.clients
 * ซ้าย A B C · ขวา server ที่มีชุด wss.clients เก็บ socket ของแต่ละสายไว้
 *   ไม่ส่ง prop = ส่งหาทุกคน (ภาพเต็มของหัวข้อ)
 *   mode 'reply' = ตอบกลับหาคนส่งคนเดียว (A): ลูกศรมีเส้นเดียว B กับ C ไม่ได้อะไร
 *   states = เขียนเลข readyState ของแต่ละ socket (1 เปิด · 3 ปิด)
 *   closed = สาย C ปิดไปแล้ว แต่ socket ยังค้างในชุด: ไม่มีลูกศรส่งหา C
 *   sendToClosed = วนส่งไปหา C ด้วยทั้งที่ปิดแล้ว (ภาพของข้อควรระวัง: throw)
 */
export function Fanout(props: { mode?: 'reply' | 'all'; states?: boolean; closed?: boolean; sendToClosed?: boolean }) {
  const { mode = 'all', states, closed, sendToClosed } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const rows = [
    { name: 'A', y: 110 },
    { name: 'B', y: 174 },
    { name: 'C', y: 238 },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server วนส่งข้อความให้ทุกสายใน wss.clients">
      <SketchRect seedKey="p7/fanout/server" x={200} y={16} w={248} h={294} rounded stroke={server} strokeWidth={1.8} />
      <Label x={324} y={36} size={17} weight={600} fill={server}>server</Label>
      <SketchRect seedKey="p7/fanout/set" x={212} y={50} w={224} h={246} rounded dashed stroke={server} strokeWidth={1.4} />
      <Label x={324} y={70} fill={server}>wss.clients</Label>
      {rows.map((row, i) => {
        const sender = i === 0;
        const stale = Boolean(closed) && i === 2;
        const gets = mode === 'reply' ? sender : !stale || Boolean(sendToClosed);
        const wrong = stale && Boolean(sendToClosed);
        const state = stale ? 3 : 1;
        const stateColour = stale ? danger : success;
        return (
          <g key={row.name}>
            <g opacity={stale && !wrong ? 0.55 : 1}>
              <SketchRect seedKey={`p7/fanout/client/${row.name}`} x={12} y={row.y - 25} w={96} h={50} rounded stroke={browser} strokeWidth={1.8} />
              <Label x={60} y={row.y} size={18} weight={600}>{row.name}</Label>
            </g>
            <SketchRect
              seedKey={`p7/fanout/socket/${row.name}`}
              x={222}
              y={row.y - 22}
              w={204}
              h={44}
              rounded
              stroke={stale ? danger : server}
              strokeWidth={stale ? 2.4 : 1.8}
              fill={stale ? danger : undefined}
            />
            <Label x={states ? 300 : 324} y={row.y} fill={stale ? danger : INK}>socket</Label>
            {states ? (
              <>
                <SketchRect seedKey={`p7/fanout/state/${row.name}`} x={378} y={row.y - 14} w={40} h={28} rounded stroke={stateColour} strokeWidth={1.8} fill={stateColour} />
                <Label x={398} y={row.y} size={17} weight={600} fill={stateColour}>{String(state)}</Label>
              </>
            ) : null}
            {gets ? (
              <SketchArrow
                seedKey={`p7/fanout/arrow/${row.name}`}
                x1={218}
                y1={row.y}
                x2={110}
                y2={row.y}
                stroke={wrong ? danger : accent}
                strokeWidth={wrong ? 2.6 : 2.2}
              />
            ) : null}
            {wrong ? <Label x={164} y={row.y - 20} fill={danger} weight={600}>throw</Label> : null}
          </g>
        );
      })}
    </svg>
  );
}
