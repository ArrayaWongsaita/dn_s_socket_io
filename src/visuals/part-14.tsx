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
      <SketchEllipse seedKey={`p14/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type LineStep = 'connected' | 'polling' | 'upgraded' | 'stacked' | 'numbered';

const BX = 14;
const BY = 22;
const BW = 120;
const BH = 96;
const SX = 326;
const SY = 22;
const SW = 120;
const SH = 96;
const BX_C = BX + BW / 2;
const SX_C = SX + SW / 2;
const WIRE = 270;
const OLD = 236;

/**
 * The line under the socket: browser on the left, server on the right, and the transport as a U-shaped wire between them.
 * - connected: the socket is connected and has an id; the wire has no name yet
 * - polling: the wire is named polling and a ping/pong pair travels along it (the lesson gateway)
 * - upgraded: the same wire is now websocket (green); the old polling path stays dashed above, the id is unchanged
 * - stacked: the socket -> socket.io -> engine chain appears under the browser (where the name is read)
 * - numbered: the parts intro dots, 1 on the name and 2 by the upgrade arrow
 * `wrong="socket"` draws the upgrade event badge at the socket in danger, with a dashed path from the engine that never arrives.
 * Every element sits in the same place on every slide; later states add elements, they never move one.
 */
export function Line(props: { step: LineStep; wrong?: 'socket' }) {
  const { step, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const connected = step === 'connected';
  const polling = step === 'polling';
  const upgraded = step === 'upgraded' || step === 'stacked' || step === 'numbered';
  const stacked = step === 'stacked' || step === 'numbered' || wrong === 'socket';
  const numbered = step === 'numbered';
  const showPlate = !connected;
  const plateName = polling ? 'polling' : 'websocket';
  const plateColour = polling ? accent : success;
  const lineColour = upgraded ? success : MUTED;

  const tag = (y: number, text: string, key: string) => {
    const isSocket = text === 'socket';
    const isEngine = text === 'engine';
    const wrongSocket = wrong === 'socket' && isSocket;
    const wrongEngine = wrong === 'socket' && isEngine;
    return (
      <g key={key}>
        {/* an opaque backing so the wire behind the stack does not run through the label */}
        <rect x={BX} y={y} width={BW} height={24} rx={6} fill="#ffffff" />
        <SketchRect
          seedKey={`p14/tag/${key}`}
          x={BX}
          y={y}
          w={BW}
          h={24}
          rounded
          stroke={wrongSocket ? danger : wrongEngine ? success : browser}
          strokeWidth={wrongSocket || wrongEngine ? 2.4 : 1.6}
          fill={wrongSocket ? danger : wrongEngine ? success : browser}
        />
        <Label x={BX_C} y={y + 12} size={16} weight={500}>{text}</Label>
      </g>
    );
  };

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สาย transport ระหว่าง browser กับ server: polling แล้ว upgrade เป็น websocket">
      <SketchLine seedKey="p14/wire/down" x1={BX_C} y1={BY + BH} x2={BX_C} y2={WIRE} stroke={lineColour} strokeWidth={2} />
      <SketchLine seedKey="p14/wire/across" x1={BX_C} y1={WIRE} x2={SX_C} y2={WIRE} stroke={lineColour} strokeWidth={2} />
      <SketchLine seedKey="p14/wire/up" x1={SX_C} y1={WIRE} x2={SX_C} y2={SY + SH} stroke={lineColour} strokeWidth={2} />
      {upgraded ? (
        <SketchLine seedKey="p14/wire/polling" x1={BX_C} y1={OLD} x2={SX_C} y2={OLD} stroke={MUTED} strokeWidth={1.6} dashed />
      ) : null}

      {stacked ? tag(146, 'socket', 'socket') : null}
      {stacked ? tag(176, '.io', 'io') : null}
      {stacked ? tag(206, 'engine', 'engine') : null}

      <SketchRect seedKey="p14/box/browser" x={BX} y={BY} w={BW} h={BH} rounded stroke={browser} strokeWidth={1.8} fill={browser} />
      <Label x={BX_C} y={BY + 32} weight={600}>browser</Label>
      <Label x={BX_C} y={BY + 60} size={16} fill={MUTED}>id: abc…</Label>
      <SketchRect seedKey="p14/box/server" x={SX} y={SY} w={SW} h={SH} rounded stroke={server} strokeWidth={1.8} fill={server} />
      <Label x={SX_C} y={SY + 48} weight={600}>server</Label>

      {showPlate ? (
        <g>
          <SketchRect seedKey="p14/plate" x={156} y={254} w={148} h={32} rounded stroke={plateColour} strokeWidth={2.4} fill={plateColour} />
          <Label x={230} y={270} size={18} weight={600} fill={INK}>{plateName}</Label>
        </g>
      ) : null}

      {polling ? (
        <g>
          <SketchArrow seedKey="p14/ping" x1={140} y1={238} x2={210} y2={238} stroke={accent} strokeWidth={2} />
          <Label x={175} y={222} size={16} fill={accent}>ping</Label>
          <SketchArrow seedKey="p14/pong" x1={320} y1={298} x2={250} y2={298} stroke={accent} strokeWidth={2} />
          <Label x={285} y={312} size={16} fill={accent}>pong</Label>
        </g>
      ) : null}

      {upgraded ? (
        <g>
          <Label x={190} y={218} size={16} fill={MUTED}>polling</Label>
          <SketchArrow seedKey="p14/upgrade" x1={300} y1={OLD} x2={300} y2={250} stroke={success} strokeWidth={2.2} />
          <Label x={270} y={218} size={16} fill={success}>upgrade</Label>
        </g>
      ) : null}

      {numbered ? <Dot x={312} y={270} n={1} /> : null}
      {numbered ? <Dot x={330} y={OLD} n={2} /> : null}

      {wrong === 'socket' ? (
        <g>
          <SketchRect seedKey="p14/wrong/badge" x={150} y={142} w={100} h={32} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
          <Label x={200} y={158} size={16} fill={danger} weight={600}>{"'upgrade'"}</Label>
          <SketchLine seedKey="p14/wrong/arrow" x1={134} y1={218} x2={142} y2={178} stroke={danger} strokeWidth={1.8} dashed />
          <SketchLine seedKey="p14/wrong/x1" x1={134} y1={170} x2={150} y2={186} stroke={danger} strokeWidth={2} />
          <SketchLine seedKey="p14/wrong/x2" x1={150} y1={170} x2={134} y2={186} stroke={danger} strokeWidth={2} />
          <Label x={310} y={158} size={16} fill={danger}>ไม่เคยมาถึง</Label>
        </g>
      ) : null}
    </svg>
  );
}
