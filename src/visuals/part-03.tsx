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

export type WireStep = 'polling' | 'dial' | 'open';
export type WireHighlight = 'line' | 'states' | 'parts';
export type WireWrong = 'talk' | 'poll';

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p3/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} fill={accent} weight={700}>{String(props.n)}</Label>
    </g>
  );
}

function Chip(props: { n: number; name: string; x: number; y: number; lit: boolean; colour: string }) {
  const { n, name, x, y, lit, colour } = props;
  const neutral = roleColour('neutral');
  return (
    <g>
      <SketchRect
        seedKey={`p3/chip/${n}`}
        x={x}
        y={y}
        w={204}
        h={48}
        rounded
        stroke={lit ? colour : neutral}
        strokeWidth={lit ? 2.8 : 1.4}
        fill={lit ? colour : undefined}
      />
      <Label x={x + 102} y={y + 25} size={16} fill={lit ? INK : MUTED} weight={lit ? 700 : undefined}>
        {`${n} ${name}`}
      </Label>
    </g>
  );
}

/**
 * One drawing for the whole Part: browser on the left, server on the right, and the line between them.
 * - polling: the repeated asks of Part 2 (three arrows, "ทุก N วิ")
 * - dial: the opening handshake (ขอเปิดสาย → 101), the line still dashed, readyState 0 lit
 * - open: the line open, both ways, readyState 1 lit
 * `highlight` lights the open line or the two states 0/1; `wrong` draws a beginner mistake in danger:
 * talking before the line opens, or polling readyState with a loop around chip 0.
 */
export function Wire(props: { step: WireStep; highlight?: WireHighlight; wrong?: WireWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const polling = step === 'polling';
  const dial = step === 'dial';
  const open = step === 'open';
  const parts = highlight === 'parts';

  const lit = (n: number) => {
    if (polling) return false;
    if (open) return n === 1;
    return n === 0 || (highlight === 'states' && n === 1);
  };

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser กับ server: สาย WebSocket และสถานะของสาย">
      <SketchRect seedKey="p3/browser" x={14} y={40} w={118} h={150} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={73} y={115} size={18} weight={600}>browser</Label>
      <SketchRect seedKey="p3/server" x={328} y={40} w={118} h={150} rounded stroke={server} strokeWidth={1.8} />
      <Label x={387} y={115} size={18} weight={600}>server</Label>

      {polling ? (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <SketchArrow seedKey={`p3/poll/${i}`} x1={138} y1={78 + i * 37} x2={322} y2={78 + i * 37} stroke={accent} strokeWidth={2} />
              <Label x={230} y={62 + i * 37} size={17} fill={accent} weight={600}>{`ถาม ${i + 1}`}</Label>
            </g>
          ))}
          <Label x={230} y={180} size={16} fill={MUTED}>ทุก N วิ</Label>
        </g>
      ) : null}

      {dial ? (
        <SketchLine seedKey="p3/line" x1={138} y1={115} x2={322} y2={115} stroke={danger} strokeWidth={2} dashed />
      ) : null}

      {dial && !highlight && !wrong ? (
        <g>
          <SketchArrow seedKey="p3/up" x1={138} y1={90} x2={322} y2={90} stroke={INK} strokeWidth={1.8} />
          <Label x={230} y={76} size={16}>ขอเปิดสาย</Label>
          <SketchArrow seedKey="p3/101" x1={322} y1={140} x2={138} y2={140} stroke={success} strokeWidth={1.8} />
          <Label x={230} y={156} size={16} fill={success} weight={600}>101</Label>
        </g>
      ) : null}

      {open ? (
        <g>
          <SketchArrow seedKey="p3/open-right" x1={138} y1={108} x2={322} y2={108} stroke={success} strokeWidth={highlight === 'line' ? 3.4 : 2.2} />
          <SketchArrow seedKey="p3/open-left" x1={322} y1={124} x2={138} y2={124} stroke={success} strokeWidth={highlight === 'line' ? 3.4 : 2.2} />
        </g>
      ) : null}

      {open && !wrong && !parts ? <Label x={230} y={200} size={18} fill={success} weight={600}>เปิดค้างไว้</Label> : null}
      {dial && !wrong ? <Label x={230} y={200} size={18} fill={danger} weight={600}>กำลังต่อ…</Label> : null}
      {wrong === 'talk' ? <Label x={230} y={200} size={18} fill={danger} weight={600}>ใช้เลย</Label> : null}
      {wrong === 'poll' ? <Label x={120} y={200} size={16} fill={danger} weight={600}>ถามซ้ำ?</Label> : null}

      {parts ? (
        <g>
          <Label x={244} y={64} size={16} fill={INK}>ws://localhost:3103</Label>
          <Dot x={152} y={64} n={1} />
          <Dot x={73} y={165} n={2} />
          <Dot x={230} y={148} n={3} />
          <Dot x={230} y={198} n={4} />
        </g>
      ) : null}

      {wrong === 'talk' ? (
        <g>
          <SketchLine seedKey="p3/wrong-x1" x1={218} y1={103} x2={242} y2={127} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p3/wrong-x2" x1={218} y1={127} x2={242} y2={103} stroke={danger} strokeWidth={3} />
        </g>
      ) : null}
      {wrong === 'poll' ? (
        <SketchEllipse seedKey="p3/wrong-poll" cx={120} cy={238} w={216} h={58} stroke={danger} strokeWidth={2.6} dashed />
      ) : null}

      {!polling ? (
        <g>
          <Chip n={0} name="CONNECTING" x={18} y={214} lit={lit(0)} colour={danger} />
          <Chip n={1} name="OPEN" x={238} y={214} lit={lit(1)} colour={success} />
          <Chip n={2} name="CLOSING" x={18} y={270} lit={lit(2)} colour={roleColour('neutral')} />
          <Chip n={3} name="CLOSED" x={238} y={270} lit={lit(3)} colour={roleColour('neutral')} />
        </g>
      ) : null}
    </svg>
  );
}

/**
 * Legacy export: the old Part 07 still imports `States` until that Part is rewritten.
 * Part 03 does not use it; its own picture is `Wire`.
 */
export function States(props: { current?: number[] }) {
  const { current = [] } = props;
  const rows = [
    { name: '0 CONNECTING', role: 'warning' },
    { name: '1 OPEN', role: 'success' },
    { name: '2 CLOSING', role: 'neutral' },
    { name: '3 CLOSED', role: 'neutral' },
  ];
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="readyState ทั้ง 4 ขั้น">
      {rows.map((row, i) => {
        const y = 22 + i * 76;
        const on = current.includes(i);
        const colour = roleColour(row.role);
        return (
          <g key={row.name}>
            <SketchRect seedKey={`p3/state/${i}`} x={26} y={y} w={408} h={52} rounded stroke={colour} strokeWidth={on ? 3 : 1.6} fill={on ? colour : undefined} />
            <Label x={230} y={y + 26} size={18} fill={on ? INK : colour} weight={on ? 700 : 500}>{row.name}</Label>
          </g>
        );
      })}
    </svg>
  );
}
