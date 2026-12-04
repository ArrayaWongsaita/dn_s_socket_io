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

/** ที่อยู่ที่ใช้ทั้งบท: url ของ playground + ชื่อ namespace ของ gateway บท 13 */
const ADDRESS = 'http://localhost:3001/lesson13';
/** รหัสที่วาด: ตัวแรกคือตัวอย่างจากเอกสาร Socket.IO, ตัวที่สองแต่งขึ้นสำหรับแท็บที่สองเท่านั้น */
const CODE = 'x8WIv7-mJelg7on_ALbx';
const CODE_OTHER = 'Kq3p9-LmTz1sVd4e_Wb7';

/** ที่ยืนของแต่ละก้าวบนเส้นเวลา: เรียก io() → กำลังต่อ → event connect → ได้รหัส */
const ROWS = [108, 170, 232, 294];
const SPINE = 28;
const COL = { x: 200, w: 248 };
const CELL_A = { y: 90, h: 94 };
const CELL_B = { y: 212, h: 94 };
const STEPS = ['io(address)', 'กำลังต่อ…', 'connect', 'ได้รหัสมาแล้ว'];

export type ConnectStep = 'call' | 'late' | 'connect' | 'id';

/**
 * ภาพเดียวของทั้งบท: เส้นเวลาของการต่อหนึ่งครั้ง อ่านจากบนลงล่าง
 *   1 เรียก io(address) → 2 กำลังต่อ → 3 event connect → 4 ได้รหัสมาแล้ว
 * คอลัมน์ขวาคือ socket.id ในช่วงนั้น: ว่าง (undefined) จนถึง event connect แล้วจึงมีค่า
 * - step="call"   สิ่งที่ผู้เรียนมีแล้ว: ที่อยู่ + เรียก io(address) ได้ socket มา (ชิปในคอลัมน์ซ้าย)
 * - step="late"   ระหว่างต่อ: ยังไม่มีรหัส (undefined ในสี danger) ช่องรหัสยังจาง
 * - step="connect" event connect มาแล้ว ช่องรหัสมีค่า (success)
 * - step="id"     ครบทั้งสี่ก้าว (ที่อยู่ยังอยู่ เพราะสไลด์นี้พูดถึง server ที่ออกให้)
 * - arrow="read"  ลูกศรจากก้าว connect ไปยังช่องรหัส (อ่านตรงนี้)
 * - arrow="early" ลูกศรจากก้าวแรกไปยังช่องรหัส (อ่านเร็วเกินไป) ในสี danger
 * - mode="twoTabs" สองแท็บของคนเดียวกันได้สองรหัส (ความเข้าใจผิด) ในสี danger
 */
export function ConnectLine(props: { step: ConnectStep; arrow?: 'read' | 'early'; mode?: 'twoTabs' }) {
  const { step, arrow, mode } = props;
  const twoTabs = mode === 'twoTabs';
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');

  const shown = (index: number) => {
    if (twoTabs) return true;
    if (step === 'call') return index === 0;
    if (step === 'late') return index <= 1;
    if (step === 'connect') return index <= 2;
    return true;
  };
  const focus = step === 'call' ? 0 : step === 'late' ? 1 : step === 'connect' ? 2 : 3;
  const focusColour = step === 'id' ? success : accent;
  const lineDim = twoTabs ? 0.3 : 1;
  const addressDim = twoTabs ? 0.4 : 1;
  const idColumn = twoTabs || step !== 'call';
  const idLit = twoTabs || step === 'connect' || step === 'id';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="เส้นเวลาของการต่อ: เรียก io(address) กำลังต่อ event connect แล้ว socket.id จึงมีค่า">
      {/* ที่อยู่ที่ใช้ต่อ */}
      <g opacity={addressDim}>
        <SketchRect seedKey="p13/address" x={12} y={12} w={436} h={44} rounded stroke={server} strokeWidth={1.8} />
        <Label x={230} y={34} size={16}>{ADDRESS}</Label>
      </g>

      {/* เส้นเวลาและสี่ก้าว */}
      <g opacity={lineDim}>
        <SketchLine seedKey="p13/spine" x1={SPINE} y1={92} x2={SPINE} y2={306} stroke={neutral} strokeWidth={1.6} />
      </g>
      {STEPS.map((label, index) => {
        if (!shown(index)) return null;
        // ในภาพของ watchout ไม่เน้นก้าวไหนเลย: สิ่งที่ต้องเห็นคือลูกศรสี danger กับช่องที่ยังไม่มีรหัส
        const on = index === focus && !twoTabs && arrow !== 'early';
        const colour = on ? focusColour : index === 1 ? MUTED : INK;
        return (
          <g key={label} opacity={lineDim}>
            <SketchEllipse
              seedKey={`p13/mark/${index}`}
              cx={SPINE}
              cy={ROWS[index]!}
              w={30}
              h={30}
              stroke={on ? focusColour : neutral}
              strokeWidth={on ? 2.6 : 1.6}
              fill={on ? focusColour : undefined}
            />
            <Label x={SPINE} y={ROWS[index]!} size={16} weight={600}>{String(index + 1)}</Label>
            <Label x={48} y={ROWS[index]!} size={16} anchor="start" fill={colour} weight={on ? 600 : undefined}>
              {label}
            </Label>
          </g>
        );
      })}

      {/* ที่ได้มาทันทีจาก io(): socket หนึ่งตัว */}
      {step === 'call' && !twoTabs ? (
        <g>
          <SketchRect seedKey="p13/socket" x={48} y={126} w={124} h={30} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={110} y={141} size={16} fill={accent} weight={600}>socket</Label>
        </g>
      ) : null}

      {/* คอลัมน์ socket.id */}
      {idColumn ? (
        <g>
          <Label x={COL.x + COL.w / 2} y={74} size={16} fill={twoTabs ? danger : MUTED} weight={twoTabs ? 600 : undefined}>
            {twoTabs ? 'สองแท็บของคนเดียว' : 'socket.id'}
          </Label>
          {twoTabs ? (
            <g>
              <SketchRect seedKey="p13/tab1" x={COL.x} y={CELL_A.y} w={COL.w} h={CELL_A.h} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
              <Label x={COL.x + COL.w / 2} y={CELL_A.y + CELL_A.h / 2 - 18} size={16} fill={danger} weight={600}>แท็บ 1</Label>
              <Label x={COL.x + COL.w / 2} y={CELL_A.y + CELL_A.h / 2 + 18} size={16} fill={danger}>{CODE}</Label>
              <SketchRect seedKey="p13/tab2" x={COL.x} y={CELL_B.y} w={COL.w} h={CELL_B.h} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
              <Label x={COL.x + COL.w / 2} y={CELL_B.y + CELL_B.h / 2 - 18} size={16} fill={danger} weight={600}>แท็บ 2</Label>
              <Label x={COL.x + COL.w / 2} y={CELL_B.y + CELL_B.h / 2 + 18} size={16} fill={danger}>{CODE_OTHER}</Label>
            </g>
          ) : (
            <g>
              <g opacity={idLit ? 0.3 : 1}>
                <SketchRect
                  seedKey="p13/none"
                  x={COL.x}
                  y={CELL_A.y}
                  w={COL.w}
                  h={CELL_A.h}
                  rounded
                  stroke={danger}
                  strokeWidth={idLit ? 1.6 : 2.4}
                  fill={idLit ? undefined : danger}
                />
                <Label x={COL.x + COL.w / 2} y={CELL_A.y + CELL_A.h / 2} size={17} fill={danger} weight={600}>undefined</Label>
              </g>
              <g opacity={idLit ? 1 : 0.3}>
                <SketchRect
                  seedKey="p13/code"
                  x={COL.x}
                  y={CELL_B.y}
                  w={COL.w}
                  h={CELL_B.h}
                  rounded
                  stroke={success}
                  strokeWidth={idLit ? 2.4 : 1.6}
                  fill={idLit ? success : undefined}
                />
                <Label x={COL.x + COL.w / 2} y={CELL_B.y + CELL_B.h / 2} size={16} fill={idLit ? success : MUTED}>{CODE}</Label>
              </g>
            </g>
          )}
        </g>
      ) : null}

      {/* ลูกศรของ watchout และของสไลด์ที่บอกให้อ่านรหัสตรงไหน */}
      {arrow === 'read' ? <SketchArrow seedKey="p13/read" x1={155} y1={232} x2={196} y2={256} stroke={accent} strokeWidth={2.4} /> : null}
      {arrow === 'early' ? <SketchArrow seedKey="p13/early" x1={155} y1={108} x2={196} y2={134} stroke={danger} strokeWidth={2.6} /> : null}
    </svg>
  );
}
