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

function NumberDot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p20/number/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

const RX = [14, 166, 318] as const;
const RW = 128;
const RY = 12;
const RH = 48;
const MID = 230;

export type SocketStoreStep = 'today' | 'idle' | 'connect' | 'numbered';

/**
 * One drawing for the whole Part: the page renders three times, the store holds the one socket, the socket meets the
 * server, and (from step "idle") a time line has the two moments, create and connect.
 * - today: what the learner has — the socket in the store, created and connected in one moment, the line already open
 * - idle: the same socket exists but the line is still closed; the create moment is lit, the connect moment is not
 * - connect: the second moment — the line open, both moments lit
 * - numbered: the parts intro — the two moments carry the numbers 1 and 2
 * `highlight="line"` lights the closed line; `highlight="timeline"` lights the two moments.
 * `wrong="render"` puts `io()` in each render instead of the store: three sockets, three lines, the store dimmed.
 * `wrong="autoconnect"` opens the line at the create moment: the line and the status are in danger, the connect moment dim.
 * Every element sits in the same place on every slide; later states add elements, they never move one.
 */
export function SocketStore(props: { step: SocketStoreStep; highlight?: 'socket' | 'line' | 'timeline'; wrong?: 'render' | 'autoconnect' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const today = step === 'today';
  const connect = step === 'connect' || step === 'numbered';
  const numbered = step === 'numbered';
  const wrongRender = wrong === 'render';
  const wrongAuto = wrong === 'autoconnect';

  const lineSolid = today || connect || wrongAuto;
  const lineColour = wrongAuto ? danger : lineSolid ? success : highlight === 'line' ? accent : MUTED;
  const lineWidth = wrongAuto || highlight === 'line' ? 3 : lineSolid ? 2.2 : 1.6;
  const status = today || connect || wrongAuto ? 'ต่อแล้ว' : 'ยังไม่ต่อ';
  const statusColour = wrongAuto ? danger : today || connect ? success : MUTED;

  const moment1 = wrongAuto ? danger : accent;
  const moment1Filled = true;
  const moment2 = connect ? success : MUTED;
  const moment2Filled = connect;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        wrongRender
          ? 'สร้าง io() ในทุก render: สาม socket สามสาย'
          : wrongAuto
            ? 'ลืม autoConnect: false: สายเปิดตั้งแต่สร้าง'
            : 'socket ตัวเดียวใน store: render หลายรอบอ่านตัวเดิม แล้วค่อยสั่งต่อ'
      }
    >
      {RX.map((x, i) => (
        <g key={x}>
          <SketchRect seedKey={`p20/render/${i}`} x={x} y={RY} w={RW} h={RH} rounded stroke={browser} strokeWidth={1.8} />
          <Label x={x + RW / 2} y={RY + 24} size={17} weight={600}>{`render ${i + 1}`}</Label>
        </g>
      ))}

      {RX.map((x, i) => (
        <SketchArrow
          key={x}
          seedKey={`p20/arrow/${i}`}
          x1={x + RW / 2}
          y1={RY + RH + 2}
          x2={x + RW / 2}
          y2={84}
          stroke={wrongRender ? danger : MUTED}
          strokeWidth={wrongRender ? 1.8 : 1.4}
        />
      ))}

      <g opacity={wrongRender ? 0.32 : 1}>
        <SketchRect seedKey="p20/store" x={76} y={84} w={308} h={100} rounded stroke={browser} strokeWidth={1.8} fill={browser} />
        {wrongRender ? null : <Label x={90} y={100} size={16} fill={MUTED} anchor="start" weight={600}>store</Label>}
      </g>

      {wrongRender ? null : (
        <g>
          <SketchRect
            seedKey="p20/socket"
            x={112}
            y={108}
            w={236}
            h={48}
            rounded
            stroke={accent}
            strokeWidth={highlight === 'socket' ? 3.2 : 2}
            fill={accent}
          />
          <Label x={MID} y={132} size={18} weight={600}>socket</Label>
          <Label x={MID} y={170} size={16} fill={statusColour}>{status}</Label>
          <SketchLine
            seedKey="p20/line"
            x1={348}
            y1={132}
            x2={387}
            y2={214}
            stroke={lineColour}
            strokeWidth={lineWidth}
            dashed={!lineSolid}
          />
        </g>
      )}

      <SketchRect seedKey="p20/server" x={328} y={214} w={118} h={72} rounded stroke={server} strokeWidth={1.8} fill={server} />
      <Label x={387} y={250} size={17} weight={600}>server</Label>

      {!today && !wrongRender ? (
        <g>
          <SketchLine
            seedKey="p20/timeline"
            x1={14}
            y1={268}
            x2={300}
            y2={268}
            stroke={highlight === 'timeline' ? accent : MUTED}
            strokeWidth={highlight === 'timeline' ? 2.4 : 1.4}
          />
          {numbered ? (
            <g>
              <NumberDot x={90} y={268} n={1} />
              <NumberDot x={240} y={268} n={2} />
            </g>
          ) : (
            <g>
              <SketchEllipse seedKey="p20/moment/1" cx={90} cy={268} w={18} h={18} stroke={moment1} strokeWidth={2.4} fill={moment1Filled ? moment1 : undefined} />
              <SketchEllipse seedKey="p20/moment/2" cx={240} cy={268} w={18} h={18} stroke={moment2} strokeWidth={2.4} fill={moment2Filled ? moment2 : undefined} />
            </g>
          )}
          <Label x={90} y={240} size={17} weight={600} fill={INK}>สร้าง</Label>
          <Label x={240} y={240} size={17} weight={600} fill={connect ? INK : MUTED}>ต่อ</Label>
          <Label x={90} y={294} size={16} fill={MUTED}>io()</Label>
          <Label x={240} y={294} size={16} fill={highlight === 'timeline' ? INK : MUTED}>socket.connect()</Label>
        </g>
      ) : null}

      {today ? <Label x={MID} y={204} size={16} fill={MUTED} weight={600}>สร้าง + ต่อ</Label> : null}
      {wrongAuto ? <Label x={MID} y={204} size={16} fill={danger} weight={600}>ต่อเองตอนสร้าง</Label> : null}

      {wrongRender ? (
        <g>
          {RX.map((x, i) => {
            const cx = x + RW / 2;
            return (
              <g key={x}>
                <SketchRect seedKey={`p20/wrong/socket/${i}`} x={cx - 52} y={84} w={104} h={40} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
                <Label x={cx} y={104} size={16} weight={600}>socket</Label>
                <Label x={cx + 18} y={74} size={16} fill={danger} anchor="start">io()</Label>
                <SketchLine seedKey={`p20/wrong/line/${i}`} x1={cx} y1={124} x2={340 + i * 45} y2={214} stroke={danger} strokeWidth={2} />
              </g>
            );
          })}
          <Label x={MID} y={306} size={17} fill={danger} weight={600}>3 สาย</Label>
        </g>
      ) : null}
    </svg>
  );
}
