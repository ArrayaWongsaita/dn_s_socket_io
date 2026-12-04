import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchRect } from '../components';

const INK = '#2b2b2b';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="middle"
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono)' : undefined}
    >
      {children}
    </text>
  );
}

function Dot(props: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`p19/dot/${props.n}`} cx={props.x} cy={props.y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>
        {String(props.n)}
      </Label>
    </g>
  );
}

function Cross(props: { x: number; y: number; size?: number; stroke: string; seed: string }) {
  const { x, y, size = 7, stroke, seed } = props;
  return (
    <g>
      <SketchLine seedKey={`${seed}/a`} x1={x - size} y1={y - size} x2={x + size} y2={y + size} stroke={stroke} strokeWidth={3} />
      <SketchLine seedKey={`${seed}/b`} x1={x + size} y1={y - size} x2={x - size} y2={y + size} stroke={stroke} strokeWidth={3} />
    </g>
  );
}

export type RetryStep = 'cut' | 'redial' | 'connected' | 'numbered';
export type RetryHighlight = 'manager' | 'event' | 'attempt' | 'delay' | 'id';
export type RetryWrong = 'emitter' | 'id' | 'disconnect';

/**
 * One drawing for the whole Part: the browser on the left with its socket, the server on the right, the line between
 * them, and the manager (socket.io) under the browser. Every element sits in the same place on every slide.
 * - cut: Part 18's picture, the line cut with `io server disconnect`, the manager idle
 * - redial: the line breaks, the manager fires `reconnect_attempt` and redials, `ครั้งที่ 1`
 * - connected: the line is back, `connect` fires again and `socket.id` is new
 * - numbered: the four parts of the next slides, numbered in slide order
 * `highlight` lights the manager, the event, the attempt number, the wait, or the id.
 * `wrong` draws a mistake in the danger colour: the listener on the socket, the old id reused, or a retry after `disconnect()`.
 */
export function Retry(props: { step: RetryStep; highlight?: RetryHighlight; wrong?: RetryWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const cut = step === 'cut';
  const redial = step === 'redial' || step === 'numbered';
  const connected = step === 'connected';
  const numbered = step === 'numbered';
  const wrongEmitter = wrong === 'emitter';
  const wrongId = wrong === 'id';
  const wrongDisconnect = wrong === 'disconnect';
  const showTags = !cut;
  const showArrow = redial || wrongDisconnect;
  const showReason = cut && !wrongDisconnect;
  const showId = connected;
  const showClock = highlight === 'delay';
  const managerLit = highlight === 'manager';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สาย Socket.IO หลุด แล้ว manager ต่อใหม่ให้เอง">
      <SketchRect seedKey="p19/retry/browser" x={14} y={40} w={104} h={120} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={66} y={74} weight={600} fill={browser}>
        browser
      </Label>
      <SketchRect
        seedKey="p19/retry/socket"
        x={26}
        y={112}
        w={80}
        h={34}
        rounded
        stroke={wrongEmitter ? danger : browser}
        strokeWidth={wrongEmitter ? 2.6 : 1.4}
        fill={wrongEmitter ? danger : browser}
      />
      <Label x={66} y={130} size={16} weight={600} fill={wrongEmitter ? danger : browser}>
        socket
      </Label>
      <SketchLine seedKey="p19/retry/holds" x1={66} y1={146} x2={66} y2={200} stroke={browser} strokeWidth={1.8} />

      <SketchRect seedKey="p19/retry/server" x={342} y={40} w={104} h={120} rounded stroke={server} strokeWidth={1.8} />
      <Label x={394} y={74} weight={600} fill={server}>
        server
      </Label>

      {connected ? (
        <SketchLine seedKey="p19/retry/live" x1={118} y1={100} x2={342} y2={100} stroke={success} strokeWidth={4} />
      ) : (
        <g>
          <SketchLine seedKey="p19/retry/live" x1={118} y1={100} x2={218} y2={100} stroke={success} strokeWidth={4} />
          <Cross x={225} y={100} seed="p19/retry/break" stroke={danger} />
          <SketchLine seedKey="p19/retry/stub" x1={232} y1={100} x2={342} y2={100} stroke={danger} strokeWidth={2.4} dashed />
        </g>
      )}

      {connected ? (
        <Label x={230} y={80} size={16} fill={success} weight={600}>
          connect อีกครั้ง
        </Label>
      ) : null}

      {showReason ? (
        <g>
          <SketchRect seedKey="p19/retry/reason" x={146} y={138} w={174} h={36} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
          <Label x={233} y={156} size={16} fill={danger} weight={600}>
            io server disconnect
          </Label>
        </g>
      ) : null}

      <SketchRect
        seedKey="p19/retry/manager"
        x={14}
        y={200}
        w={300}
        h={100}
        rounded
        stroke={browser}
        strokeWidth={managerLit ? 3.4 : 1.8}
        fill={managerLit ? browser : undefined}
      />
      <Label x={30} y={218} anchor="start" size={17} weight={600} fill={browser}>
        socket.io
      </Label>

      {showTags ? (
        <g>
          <g opacity={wrongEmitter ? 0.35 : 1}>
            <SketchRect
              seedKey="p19/retry/event"
              x={26}
              y={236}
              w={208}
              h={36}
              rounded
              stroke={accent}
              strokeWidth={highlight === 'event' ? 3.2 : 2}
              fill={accent}
            />
            <Label x={130} y={254} size={16} mono weight={600} fill={accent}>
              reconnect_attempt
            </Label>
          </g>
          <SketchRect
            seedKey="p19/retry/attempt"
            x={242}
            y={236}
            w={64}
            h={36}
            rounded
            stroke={accent}
            strokeWidth={highlight === 'attempt' ? 3.2 : 2}
            fill={highlight === 'attempt' ? accent : undefined}
          />
          <Label x={274} y={254} size={16} fill={accent} weight={600}>
            ครั้งที่ 1
          </Label>
          <Label x={30} y={290} anchor="start" size={16} fill={success} weight={600}>
            reconnection: true
          </Label>
        </g>
      ) : null}

      {showArrow ? (
        <g>
          <SketchArrow
            seedKey="p19/retry/again"
            x1={314}
            y1={214}
            x2={232}
            y2={112}
            stroke={wrongDisconnect ? danger : accent}
            strokeWidth={wrongDisconnect ? 2.6 : highlight === 'delay' ? 4.2 : 3}
            dashed
          />
          {wrongDisconnect ? (
            <g>
              <Cross x={272} y={164} seed="p19/retry/no" stroke={danger} />
              <Label x={198} y={148} anchor="start" size={16} fill={danger} weight={600}>
                ไม่ต่อ
              </Label>
            </g>
          ) : wrongEmitter ? null : (
            <Label x={200} y={180} anchor="start" size={16} fill={accent} weight={600}>
              ลองใหม่
            </Label>
          )}
        </g>
      ) : null}

      {showClock ? (
        <Label x={456} y={174} anchor="end" size={16} fill={accent} weight={700}>
          1 → 2 → 4 → 5 s
        </Label>
      ) : null}

      {showId ? (
        <g>
          <SketchRect
            seedKey="p19/retry/id"
            x={322}
            y={198}
            w={124}
            h={54}
            rounded
            stroke={wrongId ? danger : success}
            strokeWidth={highlight === 'id' || wrongId ? 3 : 1.8}
            fill={wrongId ? danger : success}
          />
          <Label x={384} y={216} size={16} weight={600} fill={wrongId ? danger : browser}>
            socket.id
          </Label>
          <Label x={384} y={242} size={17} weight={700} fill={wrongId ? danger : success}>
            {wrongId ? 'id เก่า' : 'ใหม่'}
          </Label>
          {wrongId ? (
            <Label x={384} y={272} size={16} weight={600} fill={danger}>
              ใช้ซ้ำ
            </Label>
          ) : null}
        </g>
      ) : null}

      {wrongEmitter ? (
        <g>
          <SketchRect seedKey="p19/retry/wronglistener" x={14} y={156} w={192} h={36} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
          <Label x={110} y={174} size={16} mono weight={600} fill={danger}>
            reconnect_attempt
          </Label>
          <Label x={214} y={174} anchor="start" size={16} fill={danger} weight={600}>
            ไม่ดัง
          </Label>
        </g>
      ) : null}

      {numbered ? (
        <g>
          <Dot x={120} y={200} n={1} />
          <Dot x={200} y={222} n={2} />
          <Dot x={242} y={222} n={3} />
          <Dot x={316} y={186} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
