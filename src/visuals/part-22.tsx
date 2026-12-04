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

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p22/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

/** The Strict Mode extra round, drawn as the three steps React runs in dev before the real one. */
function StrictBadge(props: { crossed?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const colour = props.crossed ? danger : accent;
  const step = (key: string, x: number, w: number, text: string) => (
    <g key={key}>
      <SketchRect seedKey={`p22/strict/${key}`} x={x} y={52} w={w} h={26} rounded stroke={colour} strokeWidth={1.6} fill={colour} />
      <Label x={x + w / 2} y={65} size={16}>{text}</Label>
    </g>
  );
  return (
    <g>
      <SketchRect seedKey="p22/strict/box" x={214} y={14} w={238} h={78} rounded stroke={colour} strokeWidth={1.8} />
      <Label x={333} y={30} size={16} weight={600} fill={colour}>Strict Mode (dev)</Label>
      {props.crossed ? (
        <g>
          <SketchLine seedKey="p22/strict/x1" x1={222} y1={50} x2={444} y2={82} stroke={danger} strokeWidth={2.2} />
          <SketchLine seedKey="p22/strict/x2" x1={444} y1={50} x2={222} y2={82} stroke={danger} strokeWidth={2.2} />
        </g>
      ) : (
        <g>
          {step('s1', 224, 56, 'setup')}
          <SketchArrow seedKey="p22/strict/a1" x1={282} y1={65} x2={296} y2={65} stroke={colour} strokeWidth={1.6} head={7} />
          {step('c1', 298, 74, 'cleanup')}
          <SketchArrow seedKey="p22/strict/a2" x1={374} y1={65} x2={388} y2={65} stroke={colour} strokeWidth={1.6} head={7} />
          {step('s2', 390, 56, 'setup')}
        </g>
      )}
    </g>
  );
}

export type PageStep = 'known' | 'cycle' | 'strict' | 'numbered' | 'deps' | 'after';
export type PageHighlight = 'setup' | 'cleanup';
export type PageWrong = 'noreturn' | 'left' | 'off';

/**
 * One drawing for the whole Part: the page on top, the store below it with the socket, the listener React keeps
 * on that socket, and the line out to the server. Every element sits in the same place on every slide.
 * - known: what the learner has from Part 21 (socket, one listener, the line)
 * - cycle: the setup arrow down and the cleanup arrow back up
 * - strict: the extra setup → cleanup → setup round React runs in dev
 * - numbered: the five parts of the effect, numbered in slide order
 * - deps: the `[]` at the call, and a second render that starts nothing
 * - after: the cleanup has run: listener gone, line hung up
 * `highlight` lights the half of the cycle a slide is about; `wrong` draws a mistake in the danger colour.
 */
export function PageSocket(props: { step: PageStep; highlight?: PageHighlight; wrong?: PageWrong }) {
  const { step, highlight, wrong } = props;
  const secondary = roleColour('secondary');
  const primary = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const arrows = step !== 'known';
  const after = step === 'after';
  const numbered = step === 'numbered';
  const showsDeps = step === 'deps';
  const twoChips = wrong === 'noreturn' || wrong === 'left' || wrong === 'off';
  const hungUp = wrong === 'left' || after;

  const setupColour = highlight === 'setup' ? accent : INK;
  const cleanupColour = wrong === 'left' ? danger : highlight === 'cleanup' || after ? accent : INK;
  const chip = twoChips ? danger : after ? MUTED : accent;
  const line = hungUp ? MUTED : accent;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="หน้าเว็บเริ่มงานตอนเปิดและเก็บกวาดตอนออก กับ socket ที่อยู่ใน store">
      <SketchRect seedKey="p22/page" x={8} y={14} w={196} h={56} rounded stroke={secondary} strokeWidth={1.8} />
      <Label x={100} y={42} weight={600}>หน้าเว็บ</Label>
      {showsDeps ? (
        <g>
          <SketchRect seedKey="p22/deps/bracket" x={146} y={20} w={52} h={34} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
          <Label x={172} y={37} size={16} weight={600} fill={accent}>[]</Label>
        </g>
      ) : null}
      {numbered ? <SketchRect seedKey="p22/deps/slot" x={146} y={20} w={52} h={34} rounded stroke={MUTED} strokeWidth={1.4} dashed /> : null}
      {step === 'deps' ? (
        <g>
          <SketchRect seedKey="p22/deps/render2" x={214} y={16} w={84} h={54} rounded stroke={MUTED} strokeWidth={1.6} dashed />
          <Label x={256} y={43} size={16} fill={MUTED}>render 2</Label>
        </g>
      ) : null}
      {step === 'strict' ? <StrictBadge crossed={wrong === 'off'} /> : null}

      {arrows ? (
        <g>
          <SketchArrow seedKey="p22/setup" x1={62} y1={80} x2={62} y2={142} stroke={setupColour} strokeWidth={highlight === 'setup' ? 3.2 : 2} />
          <Label x={74} y={98} size={16} anchor="start" fill={setupColour}>setup</Label>
        </g>
      ) : null}
      {arrows && wrong !== 'noreturn' ? (
        <g>
          <SketchArrow seedKey="p22/cleanup" x1={150} y1={142} x2={150} y2={80} stroke={cleanupColour} strokeWidth={highlight === 'cleanup' || wrong === 'left' || after ? 3.2 : 2} />
          <Label x={162} y={98} size={16} anchor="start" fill={cleanupColour}>cleanup</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p22/store" x={8} y={148} w={272} h={twoChips ? 148 : 96} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <Label x={20} y={160} size={16} anchor="start" fill={MUTED}>store (อยู่นอกหน้า)</Label>

      <SketchRect seedKey="p22/socket" x={20} y={174} w={100} h={56} rounded stroke={secondary} strokeWidth={1.8} />
      <Label x={70} y={202} size={17} weight={600}>socket</Label>

      <SketchRect seedKey="p22/listener" x={132} y={174} w={136} h={56} rounded stroke={chip} strokeWidth={after ? 1.4 : 2} fill={after ? undefined : chip} dashed={after} />
      <Label x={200} y={202} size={16} fill={after ? MUTED : INK}>on('announce')</Label>
      {twoChips ? (
        <g>
          <SketchRect seedKey="p22/listener2" x={132} y={238} w={136} h={44} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <Label x={200} y={260} size={16}>on('announce')</Label>
        </g>
      ) : null}

      <SketchLine seedKey="p22/line" x1={280} y1={202} x2={330} y2={202} stroke={line} strokeWidth={hungUp ? 1.6 : 2.4} dashed={hungUp} />
      <Label x={305} y={184} size={16} fill={line}>สาย</Label>
      <SketchRect seedKey="p22/server" x={330} y={174} w={122} h={56} rounded stroke={primary} strokeWidth={1.8} />
      <Label x={391} y={202} size={17} weight={600}>server</Label>

      {numbered ? (
        <g>
          <Dot x={34} y={44} n={1} />
          <Dot x={46} y={124} n={2} />
          <Dot x={168} y={124} n={3} />
          <Dot x={172} y={37} n={4} />
          <Dot x={305} y={224} n={5} />
        </g>
      ) : null}
    </svg>
  );
}
