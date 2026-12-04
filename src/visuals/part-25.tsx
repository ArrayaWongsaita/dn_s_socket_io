import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';

/** The two directions run as two lanes of the same line, so both stay visible on every slide. */
const LANE_UP = 88;
const LANE_DOWN = 104;

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight } = props;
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
      <SketchEllipse seedKey={`p25/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} fill={accent} weight={700}>
        {String(props.n)}
      </Label>
    </g>
  );
}

export type SocketLinesStep = 'known' | 'push' | 'both' | 'numbered';
export type SocketLinesHighlight = 'socket' | 'emit' | 'name' | 'data' | 'both';

const ROWS = [
  { key: 'A', y: 96 },
  { key: 'B', y: 190 },
  { key: 'C', y: 284 },
];

/**
 * One drawing for the whole Part: three tabs on the left, the server on the right holding one socket per tab, and one line
 * from each socket to its tab. Every element sits in the same place on every slide; each slide adds or lights one thing.
 * - known:    what the learner has — an event up (note:preview) and the return back down (return text)
 * - push:     the server sends an event down the line of tab A (echo:reply / 'hi'), nobody asked
 * - both:     the line carries both directions; highlight='both' lights the pair
 * - numbered: the four parts of the call, numbered in the order the slides take them
 * `highlight` lights one part; `wrong` draws a mistake in the danger colour: the other tabs get nothing, or the payload
 * arrives as a string.
 */
export function SocketLines(props: { step: SocketLinesStep; highlight?: SocketLinesHighlight; wrong?: 'others' | 'json' }) {
  const { step, highlight, wrong } = props;
  const server = roleColour('primary');
  const browser = roleColour('secondary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const both = highlight === 'both';
  const emit = highlight === 'emit';
  const socket = highlight === 'socket';
  const name = highlight === 'name';
  const data = highlight === 'data';
  const known = step === 'known';
  const twoWay = step === 'both';
  const up = known || twoWay;
  const upColour = both ? accent : INK;
  const downColour = both || emit ? accent : INK;
  const nameColour = name ? accent : INK;
  const dataColour = wrong === 'json' ? danger : data ? accent : INK;
  const dataText = wrong === 'json' ? `'{"text":"hi"}'` : "'hi'";
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="server ส่ง event ลงสายของแท็บหนึ่ง ไม่ได้ส่งถึงทุกแท็บ">
      <SketchRect seedKey="p25/server" x={300} y={16} w={146} h={298} rounded stroke={server} strokeWidth={1.8} />
      <Label x={373} y={40} size={18} weight={600} fill={server}>server</Label>

      {ROWS.map((row, i) => {
        const lit = i === 0;
        const broke = !lit && wrong === 'others';
        const quiet = !lit && !broke;
        const chipLit = lit && socket;
        return (
          <g key={row.key} opacity={quiet ? 0.45 : 1}>
            <SketchRect
              seedKey={`p25/tab/${row.key}`}
              x={14}
              y={row.y - 30}
              w={104}
              h={60}
              rounded
              stroke={broke ? danger : browser}
              strokeWidth={broke ? 2.2 : 1.8}
              dashed={broke}
            />
            <Label x={66} y={row.y} weight={600} fill={broke ? danger : INK}>{`แท็บ ${row.key}`}</Label>

            <SketchRect
              seedKey={`p25/chip/${row.key}`}
              x={312}
              y={row.y - 28}
              w={122}
              h={56}
              rounded
              stroke={chipLit ? accent : server}
              strokeWidth={chipLit ? 3 : 1.4}
              fill={chipLit ? accent : undefined}
            />
            {chipLit ? (
              <>
                <Label x={373} y={row.y - 11} weight={600}>socket A</Label>
                <Label x={373} y={row.y + 15} weight={600} fill={accent}>client</Label>
              </>
            ) : (
              <Label x={373} y={row.y}>{`socket ${row.key}`}</Label>
            )}

            {lit ? null : broke ? (
              <>
                <SketchLine seedKey={`p25/wire/${row.key}`} x1={118} y1={row.y} x2={300} y2={row.y} stroke={danger} strokeWidth={2} dashed />
                <Label x={130} y={row.y + 26} anchor="start" fill={danger} weight={600}>ไม่ได้อะไร</Label>
              </>
            ) : (
              <SketchLine seedKey={`p25/wire/${row.key}`} x1={118} y1={row.y} x2={300} y2={row.y} stroke={INK} strokeWidth={1.4} />
            )}
          </g>
        );
      })}

      {up ? (
        <>
          <SketchArrow seedKey="p25/wire/A/up" x1={118} y1={LANE_UP} x2={300} y2={LANE_UP} stroke={upColour} strokeWidth={both ? 3.2 : 2} />
          <Label x={130} y={64} anchor="start">{twoWay ? 'echo' : 'note:preview'}</Label>
        </>
      ) : (
        <g opacity={0.3}>
          <SketchArrow seedKey="p25/wire/A/idle" x1={118} y1={LANE_UP} x2={300} y2={LANE_UP} stroke={INK} strokeWidth={1.4} />
        </g>
      )}

      <SketchArrow seedKey="p25/wire/A/down" x1={300} y1={LANE_DOWN} x2={118} y2={LANE_DOWN} stroke={downColour} strokeWidth={both || emit ? 3.2 : 2} />
      <Label x={130} y={130} anchor="start" fill={nameColour} weight={name ? 600 : undefined}>
        {known ? 'return text' : 'echo:reply'}
      </Label>
      {known ? null : (
        <Label x={130} y={156} anchor="start" fill={dataColour} weight={data ? 600 : undefined}>
          {dataText}
        </Label>
      )}

      {step === 'numbered' ? (
        <g>
          <Dot x={286} y={96} n={1} />
          <Dot x={210} y={LANE_DOWN} n={2} />
          <Dot x={240} y={130} n={3} />
          <Dot x={196} y={156} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
