import { roleColour, SketchArrow, SketchLine } from '../components';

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

/**
 * เส้นเวลาของ polling: ขีดหนึ่งขีด = หนึ่งครั้งที่ถาม server
 * every  = ถามซ้ำทุก N ms (ภาพของหัวข้อ)
 * trace  = แต่ละขีดเรียก loadNotice หนึ่งครั้ง (ภาพเดิม ไล่ทีละขีด)
 * once   = ใส่ () ท้ายชื่อ: ถามครั้งเดียวแล้วจบ (ภาพของข้อควรระวัง)
 * price  = ถามซ้ำทั้งที่ประกาศยังเดิม (ภาพของราคาที่ต้องจ่าย)
 * spacing = ถี่กับห่างในเวลาเท่ากัน (ภาพของทางเลือก)
 */
export function Ticks(props: { mode?: 'every' | 'trace' | 'once' | 'price' | 'spacing' }) {
  const { mode = 'every' } = props;
  const axisY = 170;
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');

  if (mode === 'once') {
    return (
      <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เส้นเวลาของการถามครั้งเดียว">
        <SketchLine seedKey="p2/once/start" x1={24} y1={axisY} x2={96} y2={axisY} stroke={MUTED} strokeWidth={1.6} />
        <SketchArrow seedKey="p2/once/rest" x1={96} y1={axisY} x2={444} y2={axisY} stroke={MUTED} strokeWidth={1.6} dashed />
        <SketchLine seedKey="p2/once/tick" x1={80} y1={axisY - 28} x2={80} y2={axisY + 28} stroke={accent} strokeWidth={3.6} />
        <Label x={80} y={axisY - 50} fill={accent} weight={600}>ถาม 1 ครั้ง</Label>
        <Label x={300} y={axisY + 52} size={17} fill={roleColour('danger')}>ไม่มีรอบถัดไป</Label>
        <Label x={444} y={axisY + 30} size={16} fill={MUTED} anchor="end">เวลา</Label>
      </svg>
    );
  }

  if (mode === 'spacing') {
    const rows = [
      { label: 'ถี่', y: 118, count: 9 },
      { label: 'ห่าง', y: 226, count: 3 },
    ];
    return (
      <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เทียบถามถี่กับถามห่างในเวลาเท่ากัน">
        {rows.map((row, r) => (
          <g key={row.label}>
            <SketchLine seedKey={`p2/space/axis/${r}`} x1={76} y1={row.y} x2={444} y2={row.y} stroke={MUTED} strokeWidth={1.4} />
            <Label x={24} y={row.y} size={19} anchor="start" weight={600}>{row.label}</Label>
            {Array.from({ length: row.count }, (_, i) => (
              <SketchLine
                key={i}
                seedKey={`p2/space/tick/${r}/${i}`}
                x1={76 + ((444 - 76) / (row.count - 1)) * i}
                y1={row.y - 22}
                x2={76 + ((444 - 76) / (row.count - 1)) * i}
                y2={row.y + 22}
                stroke={primary}
                strokeWidth={2.6}
              />
            ))}
          </g>
        ))}
        <Label x={444} y={262} size={15} fill={MUTED} anchor="end">เวลา</Label>
      </svg>
    );
  }

  const count = mode === 'price' ? 6 : mode === 'trace' ? 3 : 5;
  const left = 40;
  const right = 408;
  const gap = (right - left) / count;
  const xs = Array.from({ length: count }, (_, i) => left + gap * (i + 0.5));
  const above = mode === 'trace' ? 'loadNotice' : 'ถาม';
  const newAt = 3;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เส้นเวลาของ polling: ขีดละหนึ่งครั้งที่ถาม">
      <SketchArrow seedKey="p2/ticks/axis" x1={24} y1={axisY} x2={444} y2={axisY} stroke={MUTED} strokeWidth={1.6} />
      {xs.map((x, i) => {
        const fresh = mode === 'price' && i === newAt;
        const first = mode === 'trace' && i === 0;
        return (
          <g key={i}>
            <SketchLine
              seedKey={`p2/ticks/tick/${i}`}
              x1={x}
              y1={axisY - 26}
              x2={x}
              y2={axisY + 26}
              stroke={first ? accent : primary}
              strokeWidth={first ? 3.6 : 2.4}
            />
            <Label x={x} y={axisY - 48} size={mode === 'trace' ? 15 : 17} fill={first ? accent : primary} weight={first ? 600 : undefined}>
              {above}
            </Label>
            {mode === 'price' ? (
              <Label x={x} y={axisY + 50} size={17} fill={fresh ? success : MUTED} weight={fresh ? 600 : undefined}>
                {fresh ? 'ใหม่!' : 'เดิม'}
              </Label>
            ) : null}
          </g>
        );
      })}
      {mode === 'price' ? null : (
        <g>
          <SketchLine seedKey="p2/ticks/gap" x1={xs[0]} y1={axisY + 46} x2={xs[1]} y2={axisY + 46} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="p2/ticks/capL" x1={xs[0]} y1={axisY + 40} x2={xs[0]} y2={axisY + 52} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="p2/ticks/capR" x1={xs[1]} y1={axisY + 40} x2={xs[1]} y2={axisY + 52} stroke={accent} strokeWidth={2} />
          <Label x={(xs[0] + xs[1]) / 2} y={axisY + 76} size={16} fill={accent}>N ms</Label>
        </g>
      )}
      <Label x={444} y={axisY + 30} size={16} fill={MUTED} anchor="end">เวลา</Label>
    </svg>
  );
}
