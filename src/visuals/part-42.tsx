import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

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
      <SketchEllipse seedKey={`p42/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type GateStep = 'known' | 'gate' | 'pass' | 'reject' | 'stuck' | 'numbered' | 'all';
export type GateHighlight = 'serveruse' | 'socket' | 'next' | 'error';

/**
 * One drawing for the whole Part: the tab sends its auth with the handshake, the `server.use` gate decides,
 * and the socket either enters the gateway (`connect`) or goes back to the tab (`connect_error`).
 * Every element sits in the same place on every slide.
 * - known: Part 41's end — the handshake reaches a socket that is already connected; handleConnection reads auth
 * - gate: the token waits at the gate; the socket is not connected yet
 * - pass: next() opens the gate; the socket enters and gets connect
 * - reject: next(error) turns the gate red; the tab gets connect_error and the gateway stays empty
 * - stuck: no next() at all; nothing comes back and the line hangs
 * - numbered: the map with dots 1 server.use, 2 token, 3 pass, 4 refuse
 * - all: the Summary's map, both exits visible
 * `highlight="socket"` lights the token, `"next"` the pass exit, `"error"` the refuse exit, `"serveruse"` the gate.
 * `wrong="late"` draws the token check inside handleConnection after the socket is already in: a message slips by.
 */
export function Gate(props: { step: GateStep; highlight?: GateHighlight; wrong?: 'late' }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const known = step === 'known';
  const late = wrong === 'late';
  const pass = step === 'pass';
  const reject = step === 'reject';
  const stuck = step === 'stuck';
  const numbered = step === 'numbered';
  const all = step === 'all';
  const map = numbered || all;
  const showGate = !known;

  const gateColour = late ? MUTED : reject || stuck ? danger : pass ? success : map || highlight === 'serveruse' ? accent : server;
  const gateFill = late ? undefined : reject || stuck ? danger : pass ? success : map || highlight === 'serveruse' ? accent : undefined;
  const gateWidth = highlight === 'serveruse' ? 3 : late ? 1.4 : pass || reject || stuck || map ? 2.6 : 2;
  const socketOn = known || pass || all || late;
  const dim = reject || stuck;
  const socketHighlight = highlight === 'socket';
  const nextHighlight = highlight === 'next';
  const errorHighlight = highlight === 'error';
  const tokenColour = socketHighlight ? accent : INK;
  const decisionColour = late ? MUTED : reject || stuck ? danger : pass ? success : MUTED;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        late
          ? 'ตรวจ token ใน handleConnection หลังสายต่อแล้ว ข้อความจึงถึง handler ก่อน'
          : 'แท็บส่ง auth มาที่ด่าน server.use ผ่านได้ด้วย next หรือกลับไปเป็น connect_error ด้วย next error'
      }
    >
      <SketchRect seedKey="p42/tab" x={8} y={90} w={76} h={140} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={46} y={108} size={17} weight={600}>แท็บ</Label>
      <Label x={46} y={142} fill={socketHighlight ? accent : MUTED} weight={socketHighlight ? 700 : undefined}>auth</Label>
      <Label x={46} y={170} fill={tokenColour} weight={socketHighlight ? 700 : undefined}>{known ? 'name' : 'token'}</Label>

      <SketchRect seedKey="p42/gateway" x={288} y={84} w={160} h={210} rounded stroke={server} strokeWidth={1.8} />
      <g opacity={dim ? 0.35 : 1}>
        <Label x={368} y={106} size={17} weight={600} fill={server}>gateway</Label>
        <Label x={368} y={132} fill={MUTED}>/lesson42</Label>
        <SketchRect
          seedKey="p42/socket"
          x={296}
          y={148}
          w={144}
          h={58}
          rounded
          stroke={socketOn ? success : socketHighlight ? accent : MUTED}
          strokeWidth={socketOn ? 2.6 : socketHighlight ? 2.4 : 1.4}
          fill={socketOn ? success : undefined}
          dashed={!socketOn}
        />
        <Label x={368} y={166} weight={socketOn || socketHighlight ? 600 : undefined} fill={socketOn ? INK : socketHighlight ? accent : MUTED}>socket</Label>
        <Label x={368} y={194} weight={socketHighlight ? 700 : undefined} fill={socketOn ? accent : socketHighlight ? accent : MUTED}>auth</Label>
        <Label x={368} y={247} fill={late ? danger : MUTED} weight={late ? 600 : undefined}>handleConnection</Label>
        {late ? <Label x={368} y={274} fill={danger} weight={600}>ตรวจช้าไป</Label> : null}
      </g>

      {showGate ? (
        <g>
          <SketchRect
            seedKey="p42/gate"
            x={109}
            y={84}
            w={110}
            h={196}
            rounded
            stroke={gateColour}
            strokeWidth={gateWidth}
            fill={gateFill}
            dashed={late}
          />
          <Label x={164} y={104} size={17} weight={600} fill={late ? MUTED : reject || stuck ? danger : map ? accent : INK}>ด่าน</Label>
          <Label x={164} y={132} fill={late ? MUTED : reject || stuck ? danger : map ? accent : INK}>server.use</Label>
          {map ? (
            <g>
              <Label x={164} y={186} fill={success} weight={nextHighlight ? 700 : undefined}>next()</Label>
              <Label x={164} y={212} fill={danger} weight={errorHighlight ? 700 : undefined}>next(error)</Label>
            </g>
          ) : (
            <Label x={164} y={190} fill={decisionColour} weight={nextHighlight || errorHighlight ? 700 : undefined}>
              {late ? 'ไม่ได้ใช้' : stuck ? 'ไม่มี next()' : pass ? 'next()' : reject ? 'next(error)' : '…'}
            </Label>
          )}
        </g>
      ) : null}

      {known || late ? (
        <SketchArrow seedKey="p42/line/direct" x1={84} y1={160} x2={288} y2={160} stroke={success} strokeWidth={2.6} />
      ) : (
        <SketchArrow
          seedKey="p42/line/in"
          x1={84}
          y1={160}
          x2={109}
          y2={160}
          stroke={accent}
          strokeWidth={socketHighlight ? 3 : 2}
        />
      )}

      {stuck ? (
        <g>
          <SketchArrow seedKey="p42/line/hang" x1={219} y1={160} x2={243} y2={160} stroke={danger} strokeWidth={2.4} dashed />
          <Label x={253} y={140} fill={danger} weight={600}>ค้างรอ</Label>
        </g>
      ) : known || late ? null : (
        <SketchArrow
          seedKey="p42/line/pass"
          x1={219}
          y1={160}
          x2={288}
          y2={160}
          stroke={pass || all || map ? success : MUTED}
          strokeWidth={pass || all ? 2.8 : 1.8}
          dashed={!(pass || all || map)}
        />
      )}

      {known || late || stuck ? null : (
        <SketchArrow
          seedKey="p42/line/back"
          x1={109}
          y1={214}
          x2={80}
          y2={214}
          stroke={reject || all ? danger : MUTED}
          strokeWidth={reject || all ? 2.8 : 1.8}
          dashed={!(reject || all)}
        />
      )}

      {stuck ? null : (
        <Label x={256} y={150} fill={known || late || pass || all ? success : MUTED} weight={pass || all ? 600 : undefined}>connect</Label>
      )}
      {known || late || stuck ? null : (
        <Label x={164} y={296} fill={reject || all ? danger : MUTED} weight={reject || all ? 600 : undefined}>connect_error</Label>
      )}

      {late ? (
        <g>
          <SketchRect seedKey="p42/msg" x={252} y={192} w={16} h={16} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
          <SketchArrow seedKey="p42/msg/arrow" x1={268} y1={200} x2={296} y2={196} stroke={accent} strokeWidth={1.8} />
          <Label x={260} y={226} fill={accent}>ส่ง</Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={128} y={72} n={1} />
          <Dot x={308} y={160} n={2} />
          <Dot x={253} y={180} n={3} />
          <Dot x={98} y={214} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
