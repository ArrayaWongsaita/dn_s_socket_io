import { roleColour, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, opacity } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

export type GuestListMode = 'both' | 'leave' | 'stale' | 'grow';

const CHIP_TOP = 70;
const CHIP_STEP = 58;
const CHIP_H = 46;
const CHIP_IDS = ['P9XIKz…', 'AutxCm…', 'yGwUtv…', 'BJ4CNq…'];
const PANEL_X = 14;
const PANEL_W = 232;
const TAB_A = { y: 70, h: 46 };
const TAB_B = { y: 128, h: 46 };

/**
 * รายชื่อที่ server เก็บ (`ids`) กับแท็บที่ต่ออยู่: กล่องซ้าย = สิ่งที่ server จำไว้, กล่องขวา = แท็บ, เส้นกลาง = สายที่ต่อกันอยู่
 *   both = สองสายต่ออยู่ · leave = แท็บ B ปิดไป (สายหลุด) แต่รายชื่อยังเท่าเดิม
 *   stale = รหัสของสายที่ปิดไปยังค้างในรายชื่อ (who ยังได้ 2) · grow = ค้างเพิ่มขึ้นทุกครั้ง รายชื่อจึงโตขึ้นเรื่อย ๆ
 */
export function GuestList(props: { mode?: GuestListMode }) {
  const mode = props.mode ?? 'both';
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const danger = roleColour('danger');

  const gone = mode !== 'both';
  const shown = mode === 'grow' ? 4 : 2;
  const staleFrom = mode === 'grow' || mode === 'stale' ? 1 : shown;
  const count = mode === 'grow' ? 4 : 2;
  const countColour = mode === 'stale' || mode === 'grow' ? danger : INK;
  const panelBottom = CHIP_TOP + (shown - 1) * CHIP_STEP + CHIP_H + 16;
  // The list grows downwards, so with two rows the whole picture moves down to sit in the middle of the canvas.
  const shift = Math.max(0, Math.round((330 - (panelBottom - 10)) / 2) - 10);

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="รายชื่อที่ server เก็บ กับแท็บที่ต่ออยู่">
      <g transform={`translate(0 ${shift})`}>
        <Label x={16} y={20} anchor="start" fill={server} weight={600}>server</Label>
        <Label x={286} y={20} anchor="start" fill={browser} weight={600}>browser</Label>

        <SketchRect seedKey="p16/guest/panel" x={PANEL_X} y={34} w={PANEL_W} h={panelBottom - 34} rounded stroke={server} strokeWidth={2} />
        <Label x={30} y={56} anchor="start" fill={server} weight={600}>ids</Label>
        <Label x={232} y={56} anchor="end" fill={countColour} weight={600}>{`who ได้: ${count}`}</Label>

        {CHIP_IDS.slice(0, shown).map((id, i) => {
          const top = CHIP_TOP + i * CHIP_STEP;
          const stale = i >= staleFrom;
          return (
            <g key={id}>
              <SketchRect
                seedKey={`p16/guest/chip/${i}`}
                x={26}
                y={top}
                w={208}
                h={CHIP_H}
                rounded
                stroke={stale ? danger : server}
                strokeWidth={stale ? 2.6 : 2}
                fill={stale ? danger : undefined}
              />
              <Label x={38} y={top + CHIP_H / 2} anchor="start">{id}</Label>
              {stale ? <Label x={222} y={top + CHIP_H / 2} anchor="end" fill={danger} weight={600}>ค้าง</Label> : null}
            </g>
          );
        })}

        <SketchLine seedKey="p16/guest/link/a" x1={284} y1={TAB_A.y + TAB_A.h / 2} x2={248} y2={TAB_A.y + TAB_A.h / 2} stroke={browser} strokeWidth={2} />
        <SketchLine seedKey="p16/guest/link/b" x1={284} y1={TAB_B.y + TAB_B.h / 2} x2={248} y2={TAB_B.y + TAB_B.h / 2} stroke={gone ? danger : browser} strokeWidth={2} dashed={gone} />

        <SketchRect seedKey="p16/guest/tab/a" x={286} y={TAB_A.y} w={158} h={TAB_A.h} rounded stroke={browser} strokeWidth={2} />
        <Label x={365} y={TAB_A.y + TAB_A.h / 2} size={17} weight={600}>แท็บ A</Label>

        <SketchRect
          seedKey="p16/guest/tab/b"
          x={286}
          y={TAB_B.y}
          w={158}
          h={TAB_B.h}
          rounded
          stroke={gone ? danger : browser}
          strokeWidth={gone ? 2.6 : 2}
          dashed={gone}
        />
        <Label x={365} y={TAB_B.y + TAB_B.h / 2} size={17} weight={600} opacity={gone ? 0.45 : undefined}>แท็บ B</Label>
        {gone ? <Label x={365} y={TAB_B.y + TAB_B.h + 24} fill={danger} weight={600}>ปิดแล้ว</Label> : null}
      </g>
    </svg>
  );
}
