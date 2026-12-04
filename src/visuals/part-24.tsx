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
      <SketchEllipse seedKey={`p24/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type EventBodyStep = 'known' | 'trace' | 'numbered';

/**
 * The whole Part on one drawing: browser on the left, the event packet (its name and its data) on the line, and the
 * gateway on the right with the handler's method card. Every element sits in the same place on every slide.
 * - known: the event from Part 23 has arrived, but the method card is still an empty outline ("method"): where does
 *   the data go?
 * - trace: the method card appears with `preview()`, the @MessageBody() pill is on the parameter, and the data arrow
 *   goes from the packet's data row into the parameter slot.
 * - numbered: trace with dot 1 on the decorator pill and dot 2 on the parameter slot, in the parts slides' order.
 * `highlight="param"` lights the parameter slot and its value.
 * `wrong="noBody"` is the mistake in danger: no decorator pill, the socket pill goes into the parameter slot instead,
 * and the data arrow stops before the slot.
 */
export function EventBody(props: { step: EventBodyStep; highlight?: 'param'; wrong?: 'noBody' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const bad = wrong === 'noBody';
  const litParam = highlight === 'param';
  const eventName = known ? 'note:send' : 'note:preview';
  const eventData = known ? "'ต่อแล้ว'" : '"ลองส่งข้อความ"';
  const slotValue = bad ? '= socket' : '"ลองส่งข้อความ"';
  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        known
          ? 'browser ส่ง event พร้อมข้อมูลไปที่ gateway ซึ่งยังไม่มี parameter รับข้อมูล'
          : bad
            ? 'ไม่ติด @MessageBody() parameter จึงได้ socket แทนข้อมูล'
            : 'browser ส่ง event พร้อมข้อมูล และ @MessageBody() พาข้อมูลเข้าพารามิเตอร์'
      }
    >
      <g opacity={litParam ? 0.45 : 1}>
        <SketchRect seedKey="p24/body/browser" x={10} y={96} w={88} h={126} rounded stroke={browser} strokeWidth={1.8} />
        <Label x={54} y={159} size={16} weight={600}>browser</Label>

        <SketchRect seedKey="p24/body/gateway" x={252} y={16} w={196} h={298} rounded stroke={server} strokeWidth={1.8} />
        <Label x={350} y={40} size={17} weight={600}>gateway</Label>
        <Label x={350} y={64} size={16} fill={server}>/lesson24</Label>

        <SketchRect seedKey="p24/body/event" x={102} y={108} w={142} h={72} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
        <Label x={173} y={132} size={16} weight={600}>{eventName}</Label>
        <SketchLine seedKey="p24/body/event-divider" x1={112} y1={146} x2={234} y2={146} stroke={accent} strokeWidth={1.2} />
        <Label x={173} y={160} size={16} fill={accent} weight={600}>{eventData}</Label>

        <SketchArrow seedKey="p24/body/in" x1={98} y1={144} x2={102} y2={144} stroke={accent} strokeWidth={2} head={7} />
        <SketchArrow seedKey="p24/body/across" x1={244} y1={144} x2={252} y2={144} stroke={accent} strokeWidth={2} head={9} />
      </g>

      {known ? (
        <g>
          <SketchRect seedKey="p24/body/placeholder" x={264} y={90} w={172} h={136} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <Label x={350} y={158} size={17} fill={MUTED}>method</Label>
        </g>
      ) : (
        <g>
          <g opacity={litParam ? 0.55 : 1}>
            <SketchRect
              seedKey="p24/body/card"
              x={264}
              y={90}
              w={172}
              h={136}
              rounded
              stroke={bad ? danger : server}
              strokeWidth={bad ? 2.2 : 1.6}
            />
            <Label x={350} y={110} size={17} weight={600}>preview()</Label>
          </g>

          {bad ? (
            <g>
              <SketchRect seedKey="p24/body/no-decorator" x={274} y={124} w={152} h={28} rounded dashed stroke={danger} strokeWidth={1.8} fill={danger} />
              <Label x={350} y={138} size={16} fill={danger} weight={600}>ไม่มี</Label>
            </g>
          ) : (
            <g opacity={litParam ? 0.3 : 1}>
              <SketchRect seedKey="p24/body/decorator" x={274} y={124} w={152} h={28} rounded stroke={accent} strokeWidth={2} fill={accent} />
              <Label x={350} y={138} size={16} weight={600}>@MessageBody()</Label>
            </g>
          )}

          <SketchRect
            seedKey="p24/body/slot"
            x={274}
            y={158}
            w={152}
            h={56}
            rounded
            stroke={bad ? danger : accent}
            strokeWidth={bad || litParam ? 3 : 2.4}
            fill={bad ? danger : accent}
          />
          <Label x={350} y={176} size={16}>text</Label>
          <Label x={350} y={202} size={16} fill={bad ? danger : INK} weight={bad || litParam ? 700 : 600}>{slotValue}</Label>
        </g>
      )}

      {!known ? (
        <g opacity={litParam ? 0.3 : 1}>
          <SketchArrow seedKey="p24/body/name" x1={234} y1={132} x2={306} y2={104} stroke={MUTED} strokeWidth={1.4} head={7} />
        </g>
      ) : null}

      {!known ? (
        <SketchArrow
          seedKey="p24/body/data"
          x1={234}
          y1={160}
          x2={bad ? 268 : 274}
          y2={186}
          stroke={bad ? danger : accent}
          strokeWidth={bad ? 2.2 : litParam ? 3.2 : 2.8}
          dashed={bad}
          head={bad ? 8 : 9}
        />
      ) : null}

      {bad ? (
        <g>
          <SketchRect seedKey="p24/body/socket" x={290} y={240} w={120} h={28} rounded stroke={danger} strokeWidth={2} fill={danger} />
          <Label x={350} y={254} size={16} fill={danger} weight={600}>socket</Label>
          <SketchArrow seedKey="p24/body/socket-arrow" x1={350} y1={240} x2={350} y2={218} stroke={danger} strokeWidth={2.2} head={8} />
        </g>
      ) : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={432} y={138} n={1} />
          <Dot x={432} y={200} n={2} />
        </g>
      ) : null}
    </svg>
  );
}
