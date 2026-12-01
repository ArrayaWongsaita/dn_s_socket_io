import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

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

// กากบาทเล็กๆ ที่จุด (x, y)
function Cross({ seed, x, y, r = 10, stroke }: { seed: string; x: number; y: number; r?: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - r} y1={y - r} x2={x + r} y2={y + r} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x + r} y1={y - r} x2={x - r} y2={y + r} stroke={stroke} strokeWidth={3} />
    </>
  );
}

// เครื่องหมายถูกเล็กๆ ที่จุด (x, y)
function Tick({ seed, x, y, stroke }: { seed: string; x: number; y: number; stroke: string }) {
  return (
    <>
      <SketchLine seedKey={`${seed}/1`} x1={x - 11} y1={y} x2={x - 3} y2={y + 9} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/2`} x1={x - 3} y1={y + 9} x2={x + 12} y2={y - 11} stroke={stroke} strokeWidth={3} />
    </>
  );
}

/**
 * หลังต่อติด สายจบได้สามแบบ แต่ละแบบมี reason ของตัวเอง และบอกด้วยว่าจะต่อใหม่ให้ไหม
 *   highlight="reason" = เน้นช่อง reason ทั้งสาม (ทุกแบบมี reason ส่งมา)
 *   highlight="retry"  = เน้นช่องต่อใหม่: transport close ได้ ✓ ที่เหลือได้ ✗
 */
export function ReasonChart(props: { highlight?: 'reason' | 'retry' }) {
  const { highlight } = props;
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const reasonStrong = highlight === 'reason';
  const retryStrong = highlight === 'retry';
  const wayOpacity = retryStrong ? 0.55 : reasonStrong ? 0.6 : 1;
  const reasonOpacity = retryStrong ? 0.85 : 1;
  const retryOpacity = reasonStrong ? 0.35 : 1;

  const rows: { key: string; who: string; reason: string; retry: boolean; colour: string }[] = [
    { key: 'client', who: 'เราตัดเอง', reason: 'io client disconnect', retry: false, colour: roleColour('secondary') },
    { key: 'transport', who: 'สายขาด', reason: 'transport close', retry: true, colour: neutral },
    { key: 'server', who: 'server ตัด', reason: 'io server disconnect', retry: false, colour: roleColour('primary') },
  ];

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="หลังต่อติด สายจบได้สามแบบ แต่ละแบบมี reason และบอกว่าจะต่อใหม่หรือไม่">
      <Label x={113} y={16} size={16} fill={MUTED} weight={600}>จบแบบไหน</Label>
      <Label x={283} y={16} size={16} fill={MUTED} weight={600}>reason ที่ได้</Label>
      <Label x={419} y={16} size={16} fill={MUTED} weight={600}>ต่อใหม่</Label>

      <SketchEllipse seedKey="p17/chart/connect" cx={26} cy={46} w={24} h={24} stroke={success} strokeWidth={2.4} fill={success} />
      <Label x={44} y={46} size={16} anchor="start" fill={success} weight={600}>connect</Label>
      <SketchLine seedKey="p17/chart/spine" x1={26} y1={58} x2={26} y2={283} stroke={neutral} strokeWidth={1.6} />

      {rows.map((row, index) => {
        const top = 68 + index * 92;
        const mid = top + 31;
        return (
          <g key={row.key}>
            <SketchArrow seedKey={`p17/chart/branch/${row.key}`} x1={26} y1={mid} x2={50} y2={mid} stroke={MUTED} strokeWidth={1.6} />

            <g opacity={wayOpacity}>
              <SketchRect seedKey={`p17/chart/who/${row.key}`} x={54} y={top} w={118} h={62} rounded stroke={row.colour} strokeWidth={1.8} />
              <Label x={113} y={mid} size={17} weight={600}>{row.who}</Label>
              <SketchArrow seedKey={`p17/chart/to-reason/${row.key}`} x1={174} y1={mid} x2={186} y2={mid} stroke={MUTED} strokeWidth={1.6} />
            </g>

            <g opacity={reasonOpacity}>
              <SketchRect
                seedKey={`p17/chart/reason/${row.key}`}
                x={188}
                y={top}
                w={190}
                h={62}
                rounded
                stroke={reasonStrong ? accent : INK}
                strokeWidth={reasonStrong ? 3 : 1.4}
                fill={reasonStrong ? accent : undefined}
                fillOpacity={reasonStrong ? 0.28 : undefined}
              />
              <Label x={283} y={mid} size={16} weight={reasonStrong ? 600 : undefined}>{row.reason}</Label>
            </g>

            <g opacity={retryOpacity}>
              <SketchArrow seedKey={`p17/chart/to-retry/${row.key}`} x1={380} y1={mid} x2={390} y2={mid} stroke={MUTED} strokeWidth={1.6} />
              <SketchRect
                seedKey={`p17/chart/retry/${row.key}`}
                x={392}
                y={mid - 23}
                w={54}
                h={46}
                rounded
                stroke={row.retry ? success : danger}
                strokeWidth={retryStrong ? 3 : 2}
                fill={retryStrong ? (row.retry ? success : danger) : undefined}
                fillOpacity={retryStrong ? 0.3 : undefined}
              />
              {row.retry ? <Tick seed={`p17/chart/tick/${row.key}`} x={419} y={mid} stroke={success} /> : <Cross seed={`p17/chart/cross/${row.key}`} x={419} y={mid} stroke={danger} />}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
