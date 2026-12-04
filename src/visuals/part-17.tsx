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

export type ReasonStep = 'ends' | 'tag' | 'twice' | 'values';
export type ReasonHighlight = 'reason' | 'asked';
export type ReasonWrong = 'unset' | 'ownText';

/** The three values the Part meets, in the order its slides meet them: the lesson's own ending, then the line's, then the server's. */
const ROWS = ['io client disconnect', 'transport close', 'io server disconnect'];
const OWN_TEXT = "'หลุด'";

/**
 * The whole Part on one drawing: browser on the left, server on the right, the line between them cut, the server's
 * handler of Part 16 under the server, and under the browser the reason box with three fixed slots.
 * - ends: the line is cut, the server knows who left, and the client's first slot is still '?'
 * - tag: the first slot fills with io client disconnect (the lesson's own leave())
 * - twice: a second slot fills with transport close (the second ending)
 * - values: all three slots, one value for each way the line can end
 * `highlight="reason"` lights the slots the slide is about; `highlight="asked"` lights the io values and dims the
 * one the line closed by itself, so the two groups can be told apart.
 * `wrong="unset"` shows what the given listener leaves: "ไม่ได้ต่อ" and a reason of '-' (danger);
 * `wrong="ownText"` shows a reason we typed ourselves instead of the value the event passed (danger).
 */
export function ReasonAtEnd(props: { step: ReasonStep; highlight?: ReasonHighlight; wrong?: ReasonWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const unset = wrong === 'unset';
  const ownText = wrong === 'ownText';
  const lit = highlight === 'reason';
  const asked = highlight === 'asked';
  const filled = unset || ownText ? 0 : step === 'ends' ? 0 : step === 'tag' ? 1 : step === 'twice' ? 2 : 3;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        unset
          ? 'สายหลุดแล้ว client รู้แค่ว่า connected เป็น false กรอบ reason ว่างและยังเป็น -'
          : ownText
            ? 'reason ที่แสดงเป็นข้อความที่เราพิมพ์เอง ไม่ใช่ค่าที่ event ส่งมา'
            : asked
              ? 'สองค่าที่ขึ้นต้นด้วย io มีฝั่งสั่งตัด ส่วน transport close สายหลุดเอง'
              : 'สายขาดกลาง ทางฝั่ง server รู้ว่าใครออก ทางฝั่ง client ได้ reason บอกว่าจบเพราะอะไร'
      }
    >
      <SketchRect seedKey="p17/browser" x={10} y={28} w={160} h={94} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={90} y={58} weight={600}>browser</Label>
      <Label x={90} y={88} size={16} fill={MUTED}>connected = false</Label>

      <SketchRect seedKey="p17/server" x={288} y={28} w={160} h={94} rounded stroke={server} strokeWidth={1.8} />
      <Label x={368} y={58} weight={600}>server</Label>
      <Label x={368} y={88} size={16} fill={server}>/lesson17</Label>

      <SketchLine seedKey="p17/line/left" x1={170} y1={75} x2={212} y2={75} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="p17/line/right" x1={248} y1={75} x2={288} y2={75} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="p17/break/left" x1={206} y1={64} x2={214} y2={86} stroke={danger} strokeWidth={3} />
      <SketchLine seedKey="p17/break/right" x1={246} y1={64} x2={254} y2={86} stroke={danger} strokeWidth={3} />

      {step === 'ends' ? null : (
        <g>
          <SketchArrow seedKey="p17/event" x1={230} y1={88} x2={230} y2={133} stroke={accent} strokeWidth={1.8} />
        </g>
      )}

      <SketchRect seedKey="p17/note" x={288} y={146} w={160} h={80} rounded stroke={server} strokeWidth={1.4} />
      <Label x={368} y={170} size={16} weight={600}>handleDisconnect</Label>
      <Label x={368} y={196} size={16} fill={MUTED}>รู้ว่าใครออก</Label>

      <SketchRect seedKey="p17/reason" x={10} y={136} w={238} h={180} rounded stroke={unset ? danger : accent} strokeWidth={unset ? 2.2 : 1.6} />
      <Label x={22} y={158} size={16} anchor="start" fill={MUTED} weight={600}>{step === 'ends' ? 'reason' : "'disconnect' → reason"}</Label>

      {ROWS.map((row, index) => {
        const y = 178 + index * 42;
        const wrongSlot = (unset || ownText) && index === 0;
        const shown = !wrongSlot && index < filled;
        const dim = asked && index === 1 && shown;
        const strong = shown ? lit || (asked && index !== 1) : false;
        const text = wrongSlot ? (unset ? '-' : OWN_TEXT) : row;
        const empty = !shown && !wrongSlot;
        return (
          <g key={row} opacity={dim ? 0.45 : 1}>
            <SketchRect
              seedKey={`p17/slot/${index}`}
              x={22}
              y={y}
              w={214}
              h={36}
              rounded
              dashed={empty}
              stroke={wrongSlot ? danger : shown ? accent : MUTED}
              strokeWidth={strong || wrongSlot ? 2.4 : 1.3}
              fill={strong ? accent : wrongSlot ? danger : undefined}
              fillOpacity={strong || wrongSlot ? 0.22 : undefined}
            />
            {wrongSlot ? (
              <Label x={34} y={y + 18} size={16} anchor="start" fill={danger} weight={600}>{text}</Label>
            ) : shown ? (
              <Label x={34} y={y + 18} size={16} anchor="start" fill={accent} weight={strong ? 600 : undefined}>{text}</Label>
            ) : index === 0 && step === 'ends' ? (
              <Label x={34} y={y + 18} size={18} anchor="start" weight={700}>?</Label>
            ) : null}
          </g>
        );
      })}
    </svg>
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
 * The drawing the old slides of Part 18 still import (its rewrite comes later): the three ways a line ends, each with
 * its reason and whether the client reconnects. Nothing in Part 17 draws it. Delete it when Part 18 is rewritten.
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
