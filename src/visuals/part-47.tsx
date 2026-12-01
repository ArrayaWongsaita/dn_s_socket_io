import { roleColour, SketchArrow, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight}>
      {children}
    </text>
  );
}

// แถวในตาราง Message: id กับชื่อห้อง (ห้อง general คือห้องที่ขอประวัติ)
const ROWS = [
  { id: '#1', room: 'general', y: 56 },
  { id: '#2', room: 'general', y: 116 },
  { id: '#3', room: 'general', y: 176 },
  { id: '#4', room: 'random', y: 236 },
];
const ROW = { x: 14, w: 150, h: 46 };
const LIST = { x: 360, w: 86, h: 46, ys: [56, 116, 176] };
const BLOCK = { x: 206, y: 44, w: 108, h: 250 };

/** ตาราง Message → findMany (where / orderBy / take) → รายการที่ตอบกลับ */
export function QueryRows({ mode = 'flow' }: { mode?: 'flow' | 'trace' | 'noTake' }) {
  const trace = mode === 'trace';
  const noTake = mode === 'noTake';
  const table = roleColour('primary');
  const message = roleColour('accent');
  const result = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const kept = LIST.ys.slice(0, noTake ? 3 : 2);
  const label = noTake
    ? 'ตาราง Message มีแถวของห้อง general สามแถว findMany ไม่มี take จึงคืนทุกแถวของห้อง ไม่จำกัดจำนวน'
    : `ตาราง Message มีแถวของห้อง general สามแถวกับแถวใหม่กว่าของห้อง random findMany เลือกด้วย where เรียงด้วย orderBy ตัดด้วย take แล้วได้ ${kept.length} แถวล่าสุด`;

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label}>
      {/* ตาราง Message */}
      <Label x={89} y={34} fill={table} weight={600}>ตาราง Message</Label>
      {ROWS.map((row) => {
        const dropped = row.room !== 'general';
        const onPath = trace && row.id === '#3';
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`p46/row/${row.id}`}
              x={ROW.x}
              y={row.y}
              w={ROW.w}
              h={ROW.h}
              rounded
              stroke={onPath ? success : dropped ? MUTED : message}
              strokeWidth={onPath ? 3 : 1.6}
              dashed={dropped}
              fill={onPath ? success : undefined}
            />
            <Label x={26} y={row.y + 23} anchor="start" fill={onPath ? success : INK}>{row.id}</Label>
            <Label x={158} y={row.y + 23} anchor="end" fill={dropped ? MUTED : INK}>{row.room}</Label>
          </g>
        );
      })}

      {/* findMany กับการคัดสามอย่าง */}
      <SketchRect seedKey="p46/query" x={BLOCK.x} y={BLOCK.y} w={BLOCK.w} h={BLOCK.h} rounded stroke={table} strokeWidth={1.8} />
      <Label x={260} y={92} size={18} weight={600} fill={table}>findMany</Label>
      <Label x={260} y={158}>where</Label>
      <Label x={260} y={212}>orderBy</Label>
      <Label x={260} y={266} fill={noTake ? danger : INK}>take</Label>
      {noTake ? <SketchLine seedKey="p46/no-take" x1={232} y1={266} x2={288} y2={266} stroke={danger} strokeWidth={2.4} /> : null}

      <SketchArrow seedKey="p46/arrow-in" x1={166} y1={169} x2={202} y2={169} stroke={trace ? success : message} strokeWidth={trace ? 3 : 2} />
      <SketchArrow seedKey="p46/arrow-out" x1={316} y1={169} x2={358} y2={169} stroke={trace ? success : result} strokeWidth={trace ? 3 : 2} />

      {/* รายการที่ตอบกลับ */}
      <Label x={403} y={34} fill={trace ? success : result} weight={600}>ผลที่ได้</Label>
      {kept.map((y, index) => {
        const onPath = trace && index === 0;
        return (
          <g key={y}>
            <SketchRect
              seedKey={`p46/out/${y}`}
              x={LIST.x}
              y={y}
              w={LIST.w}
              h={LIST.h}
              rounded
              stroke={onPath ? success : result}
              strokeWidth={onPath ? 3 : 1.6}
              fill={onPath ? success : undefined}
            />
            <Label x={403} y={y + 23} fill={onPath ? success : INK}>{`#${3 - index}`}</Label>
          </g>
        );
      })}
    </svg>
  );
}
