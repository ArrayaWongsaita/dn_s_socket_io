import { roleColour, SketchArrow, SketchRect } from '../components';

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

const TAB_W = 130;
const TABS = [
  { key: 'a', name: 'แท็บ A', id: 'a1', x: 12 },
  { key: 'b', name: 'แท็บ B', id: 'b7', x: 165 },
  { key: 'c', name: 'แท็บ C', id: 'c3', x: 318 },
];

/**
 * ส่งหาคนเดียว: server ด้านบน สามแท็บด้านล่าง แต่ละแท็บมี id ของตัวเอง
 *   mode="overview" = ภาพเต็ม: แท็บ A, B, C พร้อม id ยังไม่มีข้อความวิ่ง (สไลด์แบ่งหัวข้อ)
 *   mode="trace"    = to('b7') วิ่งหาแท็บ B ตัวเดียว: A กับ C ไม่ได้รับ
 *   mode="stale"    = ระวัง: B ต่อใหม่ได้ id ใหม่ k2 แต่ยังส่งไป b7 ซึ่งไม่มีแล้ว ไม่ถึงใคร
 */
export function Direct({ mode = 'overview' }: { mode?: 'overview' | 'trace' | 'stale' }) {
  const server = roleColour('primary');
  const tab = roleColour('secondary');
  const message = roleColour('accent');
  const danger = roleColour('danger');
  const trace = mode === 'trace';
  const stale = mode === 'stale';
  const aria = stale
    ? 'แท็บ B ต่อใหม่ได้ id k2 แต่ server ยังส่งไป b7 ที่ไม่มีแล้ว ข้อความไม่ถึงใคร'
    : trace
      ? 'server ส่ง dm หา id b7: แท็บ B ได้รับตัวเดียว แท็บ A กับ C ไม่ได้รับ'
      : 'server กับสามแท็บ A B C แต่ละแท็บมี id ของตัวเอง';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label={aria}>
      <SketchRect seedKey="p38/server" x={160} y={12} w={140} h={54} rounded stroke={server} strokeWidth={2} />
      <Label x={230} y={39} size={20} weight={600}>server</Label>

      {trace || stale ? (
        <>
          <SketchArrow
            seedKey="p38/dm"
            x1={230}
            y1={68}
            x2={230}
            y2={stale ? 140 : 160}
            stroke={stale ? danger : message}
            strokeWidth={3}
          />
          <Label x={242} y={104} size={16} anchor="start" fill={stale ? danger : message} weight={600}>
            {stale ? "to('b7') ไม่มีใคร" : "to('b7')"}
          </Label>
        </>
      ) : null}

      {TABS.map((t) => {
        const target = t.key === 'b';
        const lit = trace && target;
        const dim = trace && !target;
        const idText = stale && target ? 'id ใหม่: k2' : `id: ${t.id}`;
        const line = lit ? 'ได้ hi' : dim ? 'ไม่ได้รับ' : stale && target ? 'ไม่ได้รับ' : '';
        return (
          <g key={t.key} opacity={dim ? 0.55 : 1}>
            <SketchRect
              seedKey={`p38/tab/${t.key}`}
              x={t.x}
              y={170}
              w={TAB_W}
              h={110}
              rounded
              stroke={lit ? message : stale && target ? danger : tab}
              strokeWidth={lit || (stale && target) ? 3 : 1.8}
              fill={lit ? message : undefined}
              dashed={stale && target}
            />
            <Label x={t.x + TAB_W / 2} y={198} size={19} weight={600}>{t.name}</Label>
            <Label x={t.x + TAB_W / 2} y={232} size={17} fill={stale && target ? danger : MUTED} weight={stale && target ? 600 : undefined}>{idText}</Label>
            {line ? (
              <Label x={t.x + TAB_W / 2} y={262} size={16} fill={lit ? INK : danger} weight={600}>{line}</Label>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
