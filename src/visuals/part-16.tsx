import { roleColour, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; opacity?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, opacity } = props;
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} dominantBaseline="middle" fontWeight={weight} opacity={opacity}>
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p16/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type SocketStep = 'known' | 'leave' | 'stale' | 'id' | 'fixed' | 'numbered';
export type SocketHighlight = 'id' | 'client';

const PANEL = { x: 12, y: 30, w: 226, h: 270 };
const CHIP_X = 24;
const CHIP_W = 202;
const CHIP_H = 46;
const CHIP_A_Y = 152;
const CHIP_B_Y = 210;
const TAB_X = 300;
const TAB_W = 148;
const TAB_A_Y = 148;
const TAB_B_Y = 206;
const LINE_A_Y = CHIP_A_Y + CHIP_H / 2;
const LINE_B_Y = CHIP_B_Y + CHIP_H / 2;
const ID_A = 'z088a-7pN…';
const ID_B = 'ys8VgAuu…';

/**
 * The server's list of connected ids on the left, the browser tabs on the right, one line per socket. Every element
 * sits in the same place on every slide.
 * - known: the Part 15 picture (two tabs, two ids, who = 2)
 * - leave: tab B closes, its line is cut, handleDisconnect runs, the B id is still in the list
 * - stale: the B id stays in the list (red "ค้าง") and who still says 2
 * - id: the B chip is lit and client.id is the same id that was stored at connect
 * - fixed: the B slot is empty and who says 1
 * - numbered: leave with dots 1 (handleDisconnect), 2 (the B id), 3 (the gateway frame)
 * `wrong="all"` clears the whole list (tab A is still connected); `wrong="bye"` waits for a "bye" message that never comes.
 */
export function SocketList(props: { step: SocketStep; highlight?: SocketHighlight; wrong?: 'all' | 'bye' }) {
  const { step, highlight, wrong } = props;
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const known = step === 'known';
  const gone = !known;
  const count = wrong === 'all' ? 0 : step === 'fixed' ? 1 : 2;
  const countColour = wrong === 'all' || step === 'stale' ? danger : step === 'fixed' ? success : INK;
  const aGone = wrong === 'all';
  const bEmpty = step === 'fixed';
  const bGone = wrong === 'all';
  const bStale = step === 'stale';
  const bLit = highlight === 'id';
  const clientLit = highlight === 'client';
  const bStroke = bEmpty || bGone ? MUTED : bStale ? danger : bLit ? accent : server;
  const bWidth = bStale || bLit ? 2.6 : 2;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="รายชื่อที่ server เก็บ กับแท็บที่ต่ออยู่">
      <Label x={26} y={56} anchor="start" size={18} weight={600} fill={server}>server</Label>
      <Label x={TAB_X} y={56} anchor="start" size={18} weight={600} fill={browser}>browser</Label>
      {!known ? <Label x={26} y={84} anchor="start" size={16} weight={600} fill={accent}>handleDisconnect</Label> : null}

      <SketchRect seedKey="p16/panel" x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} rounded stroke={server} strokeWidth={2} />
      <Label x={26} y={116} anchor="start" size={18} weight={600} fill={countColour}>{`who ได้: ${count}`}</Label>
      <Label x={226} y={116} anchor="end" size={16} weight={600} fill={server}>ids</Label>

      <SketchRect
        seedKey="p16/chip/a"
        x={CHIP_X}
        y={CHIP_A_Y}
        w={CHIP_W}
        h={CHIP_H}
        rounded
        stroke={aGone ? danger : server}
        strokeWidth={aGone ? 2.6 : 2}
        fill={aGone ? danger : undefined}
        dashed={aGone}
      />
      <Label x={36} y={LINE_A_Y} anchor="start" fill={aGone ? danger : INK} weight={500}>{aGone ? 'หาย' : ID_A}</Label>

      <SketchRect
        seedKey="p16/chip/b"
        x={CHIP_X}
        y={CHIP_B_Y}
        w={CHIP_W}
        h={CHIP_H}
        rounded
        stroke={bStroke}
        strokeWidth={bWidth}
        fill={bStale ? danger : bLit ? accent : undefined}
        dashed={bEmpty || bGone}
      />
      {bEmpty ? (
        <Label x={125} y={LINE_B_Y} fill={MUTED}>ว่าง</Label>
      ) : bGone ? (
        <Label x={214} y={LINE_B_Y} anchor="end" fill={MUTED}>ออกแล้ว</Label>
      ) : (
        <Label x={36} y={LINE_B_Y} anchor="start" fill={INK} weight={500}>{ID_B}</Label>
      )}
      {bStale ? <Label x={214} y={LINE_B_Y} anchor="end" fill={danger} weight={600}>ค้าง</Label> : null}
      {step === 'id' ? <Label x={26} y={278} anchor="start" size={16} weight={600} fill={accent}>client.id = id เดิม</Label> : null}

      <SketchLine seedKey="p16/line/a" x1={238} y1={LINE_A_Y} x2={TAB_X} y2={LINE_A_Y} stroke={browser} strokeWidth={2} />
      <SketchLine
        seedKey="p16/line/b"
        x1={238}
        y1={LINE_B_Y}
        x2={TAB_X}
        y2={LINE_B_Y}
        stroke={gone ? danger : browser}
        strokeWidth={gone ? 2.2 : 2}
        dashed={gone}
      />

      <SketchRect seedKey="p16/tab/a" x={TAB_X} y={TAB_A_Y} w={TAB_W} h={CHIP_H} rounded stroke={browser} strokeWidth={2} />
      <Label x={374} y={LINE_A_Y} size={17} weight={600}>แท็บ A</Label>
      <SketchRect
        seedKey="p16/tab/b"
        x={TAB_X}
        y={TAB_B_Y}
        w={TAB_W}
        h={CHIP_H}
        rounded
        stroke={clientLit ? browser : gone ? danger : browser}
        strokeWidth={clientLit ? 2.6 : gone ? 2.2 : 2}
        dashed={gone}
      />
      <Label x={374} y={LINE_B_Y} size={17} weight={600} fill={clientLit ? browser : INK} opacity={gone && !clientLit ? 0.45 : undefined}>แท็บ B</Label>
      {clientLit ? <Label x={374} y={284} size={16} weight={600} fill={browser}>client</Label> : null}
      {gone ? <Label x={374} y={312} size={16} weight={600} fill={danger}>ปิดแล้ว</Label> : null}

      {wrong === 'bye' ? (
        <g>
          <SketchRect seedKey="p16/bye" x={TAB_X + 4} y={258} w={84} h={30} rounded stroke={danger} strokeWidth={2.2} fill={danger} dashed />
          <Label x={TAB_X + 34} y={273} size={17} fill={danger}>bye</Label>
          <Label x={TAB_X + 70} y={273} size={18} weight={700} fill={danger}>×</Label>
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={196} y={84} n={1} />
          <Dot x={214} y={LINE_B_Y} n={2} />
          <Dot x={222} y={44} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
