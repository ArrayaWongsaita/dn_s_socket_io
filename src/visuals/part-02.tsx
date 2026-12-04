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
      <SketchEllipse seedKey={`p2/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>
        {String(props.n)}
      </Label>
    </g>
  );
}

export type PollStep = 'known' | 'every' | 'trace' | 'timer' | 'numbered' | 'stopped' | 'price' | 'late' | 'spacing';
export type PollHighlight = 'fn' | 'ms' | 'id' | 'old';
export type PollWrong = 'call' | 'forever' | 'tooFast';

const AXIS = 250;
const TICKS = [120, 200, 280, 360];
const PRICE_TICKS = [70, 130, 190, 250, 310, 370];
const LATE_TICKS = [120, 250, 360];
const STOP_AT = 330;

function BrowserBox(props: { lit?: boolean }) {
  const secondary = roleColour('secondary');
  return (
    <g>
      <SketchRect seedKey="p2/browser" x={12} y={18} w={128} h={112} rounded stroke={secondary} strokeWidth={props.lit ? 2.8 : 1.8} fill={props.lit ? secondary : undefined} />
      <Label x={76} y={74} weight={600}>
        browser
      </Label>
    </g>
  );
}

function ServerBox(props: { note?: string; danger?: boolean }) {
  const primary = roleColour('primary');
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="p2/server" x={320} y={18} w={128} h={112} rounded stroke={primary} strokeWidth={1.8} fill={props.danger ? danger : undefined} />
      <Label x={384} y={props.note ? 56 : 74} weight={600}>
        server
      </Label>
      {props.note ? (
        <Label x={384} y={88} size={16} fill={props.danger ? danger : accent}>
          {props.note}
        </Label>
      ) : null}
    </g>
  );
}

function StateBox(props: { text: string; colour?: string; lit?: boolean }) {
  const ink = props.colour ?? INK;
  return (
    <g>
      <SketchRect
        seedKey="p2/state"
        x={12}
        y={150}
        w={250}
        h={48}
        rounded
        stroke={ink}
        strokeWidth={props.lit ? 2.6 : 1.4}
        fill={props.lit ? roleColour('accent') : undefined}
      />
      <Label x={137} y={175} size={16} fill={ink}>
        {props.text}
      </Label>
    </g>
  );
}

function Axis() {
  return (
    <g>
      <SketchArrow seedKey="p2/axis" x1={40} y1={AXIS} x2={436} y2={AXIS} stroke={MUTED} strokeWidth={1.6} />
      <Label x={436} y={282} size={16} fill={MUTED} anchor="end">
        เวลา
      </Label>
    </g>
  );
}

function AskTick(props: { x: number; colour: string; label?: string }) {
  return (
    <g>
      <SketchLine seedKey={`p2/tick/${props.x}`} x1={props.x} y1={228} x2={props.x} y2={268} stroke={props.colour} strokeWidth={2.4} />
      <Label x={props.x} y={214} size={16} fill={props.colour}>
        {props.label ?? 'ถาม'}
      </Label>
    </g>
  );
}

function GapBracket(props: { lit?: boolean }) {
  const accent = roleColour('accent');
  const colour = props.lit ? accent : MUTED;
  return (
    <g>
      <SketchLine seedKey="p2/gap" x1={50} y1={288} x2={120} y2={288} stroke={colour} strokeWidth={props.lit ? 2.6 : 1.6} />
      <SketchLine seedKey="p2/gap-l" x1={50} y1={282} x2={50} y2={294} stroke={colour} strokeWidth={1.6} />
      <SketchLine seedKey="p2/gap-r" x1={120} y1={282} x2={120} y2={294} stroke={colour} strokeWidth={1.6} />
      <Label x={85} y={308} size={16} fill={colour}>
        N ms
      </Label>
    </g>
  );
}

function StopMark(props: { label?: string }) {
  const success = roleColour('success');
  return (
    <g>
      <SketchLine seedKey="p2/stop" x1={STOP_AT} y1={228} x2={STOP_AT} y2={268} stroke={success} strokeWidth={2.6} dashed />
      <Label x={STOP_AT} y={308} size={16} fill={success} weight={600}>
        {props.label ?? 'หยุด'}
      </Label>
    </g>
  );
}

/** The polling timeline as two rows: asking every 1 s against every 10 s in the same 10 seconds. */
function Spacing() {
  const primary = roleColour('primary');
  const fast = Array.from({ length: 10 }, (_, i) => 124 + 34 * i);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ถามทุก 1 วินาที กับทุก 10 วินาที ใน 10 วินาที">
      <Label x={62} y={110} size={18} weight={600}>
        1 s
      </Label>
      <SketchArrow seedKey="p2/spacing/fast-axis" x1={90} y1={110} x2={436} y2={110} stroke={MUTED} strokeWidth={1.6} />
      {fast.map((x) => (
        <SketchLine key={x} seedKey={`p2/spacing/fast/${x}`} x1={x} y1={88} x2={x} y2={132} stroke={primary} strokeWidth={2.4} />
      ))}
      <Label x={62} y={215} size={18} weight={600}>
        10 s
      </Label>
      <SketchArrow seedKey="p2/spacing/slow-axis" x1={90} y1={215} x2={436} y2={215} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="p2/spacing/slow" x1={430} y1={193} x2={430} y2={237} stroke={primary} strokeWidth={2.8} />
      <Label x={260} y={282} size={16} fill={MUTED}>
        10 วินาที
      </Label>
    </svg>
  );
}

/** The too-small interval: a dense comb of asks, all in the danger colour. */
function TooFast() {
  const danger = roleColour('danger');
  const ticks = Array.from({ length: 24 }, (_, i) => 60 + (360 / 23) * i);
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ถามทุก 10 มิลลิวินาที: ถี่เกินไป">
      <BrowserBox />
      <ServerBox />
      <SketchArrow seedKey="p2/fast-req" x1={146} y1={48} x2={314} y2={48} stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={28} size={16} fill={INK}>
        GET /lesson02/notice
      </Label>
      <SketchArrow seedKey="p2/fast-res" x1={314} y1={100} x2={146} y2={100} stroke={INK} strokeWidth={1.8} />
      <Label x={230} y={120} size={16} fill={INK}>
        {'{ text, version }'}
      </Label>
      <StateBox text="notice = { text, version }" />
      <Axis />
      {ticks.map((x) => (
        <SketchLine key={x} seedKey={`p2/fast/${Math.round(x)}`} x1={x} y1={228} x2={x} y2={268} stroke={danger} strokeWidth={2.6} />
      ))}
      <Label x={230} y={214} size={16} fill={danger} weight={600}>
        N = 10 ms
      </Label>
      <Label x={230} y={300} size={16} fill={danger}>
        100 ครั้ง/วินาที
      </Label>
    </svg>
  );
}

/**
 * One drawing for the whole Part: the browser and the server on top, and the timeline of asks under them.
 * - known: the Part 01 picture — the server has news, nobody asks (the bridge)
 * - every: the repeated ask (the topic's picture)
 * - trace: one round lit, with its request and response
 * - timer: setInterval's start, the wait N ms, the first round
 * - numbered: the five parts of the command, numbered
 * - stopped: clearInterval stops the rounds
 * - price: six rounds in a minute, each with the same answer
 * - late: a new notice between rounds, seen at the next one
 * - spacing: one ask a second against one every ten seconds (the Compare)
 * `highlight` lights one part of the timer; `wrong` draws a mistake in the danger colour.
 */
export function PollClock(props: { step: PollStep; highlight?: PollHighlight; wrong?: PollWrong }) {
  const { step, highlight, wrong } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  if (wrong === 'tooFast') return <TooFast />;
  if (step === 'spacing') return <Spacing />;

  const known = step === 'known';
  const timer = step === 'timer' || step === 'numbered' || step === 'stopped';
  const priced = step === 'price' || step === 'late';
  const single = wrong === 'call';
  const forever = wrong === 'forever';
  const ticks = step === 'price' ? PRICE_TICKS : step === 'late' ? LATE_TICKS : TICKS;

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ถามประกาศจาก server ซ้ำตามเวลา">
      <BrowserBox lit={highlight === 'fn'} />
      <ServerBox note={known ? 'มีข่าวใหม่' : step === 'price' ? 'requests = 6' : undefined} danger={known} />

      {known ? (
        <>
          <SketchArrow seedKey="p2/no-one" x1={314} y1={100} x2={146} y2={100} stroke={danger} strokeWidth={1.6} dashed />
          <Label x={230} y={120} size={16} fill={danger}>
            ส่งเองไม่ได้
          </Label>
          <Label x={137} y={175} size={16} fill={danger}>
            ไม่มีใครถาม
          </Label>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p2/req" x1={146} y1={48} x2={314} y2={48} stroke={highlight === 'fn' || (step === 'trace' && !wrong) ? accent : INK} strokeWidth={highlight === 'fn' || step === 'trace' ? 3.2 : 1.8} />
          <Label x={230} y={28} size={16} fill={highlight === 'fn' || (step === 'trace' && !wrong) ? accent : INK}>
            GET /lesson02/notice
          </Label>
          <SketchArrow seedKey="p2/res" x1={314} y1={100} x2={146} y2={100} stroke={step === 'trace' && !wrong ? accent : INK} strokeWidth={step === 'trace' ? 3.2 : 1.8} />
          <Label x={230} y={120} size={16} fill={step === 'trace' && !wrong ? accent : INK}>
            {'{ text, version }'}
          </Label>
        </>
      )}

      {priced || step === 'trace' || single ? <StateBox text="notice = { text, version }" /> : null}
      {timer && (step !== 'timer' || highlight !== undefined) ? (
        <StateBox
          text={step === 'stopped' ? 'timer = null' : highlight === 'id' ? 'timer = 7' : 'timer'}
          colour={forever ? danger : step === 'stopped' ? success : highlight === 'id' ? accent : MUTED}
          lit={highlight === 'id'}
        />
      ) : null}

      <Axis />
      {known ? null : (
        <>
          {ticks.map((x, index) => {
            if (single && index > 0) return null;
            if (step === 'stopped' && !forever && x > STOP_AT) return null;
            const afterStop = forever && x > STOP_AT;
            const lit = afterStop || (step === 'trace' && index === 1) || (step === 'timer' && !highlight && index === 0);
            return <AskTick key={x} x={x} colour={single || afterStop ? danger : lit ? accent : INK} />;
          })}
          {priced
            ? ticks.map((x, index) => {
                const late = step === 'late';
                const fresh = late && index === 1;
                const old = step === 'price' && highlight === 'old';
                return (
                  <Label key={x} x={x} y={284} size={16} fill={fresh || old ? accent : MUTED} weight={fresh || old ? 600 : undefined}>
                    {fresh ? 'ใหม่' : 'เดิม'}
                  </Label>
                );
              })
            : null}
          {step === 'price' ? (
            <Label x={230} y={308} size={16} fill={MUTED}>
              1 นาที
            </Label>
          ) : null}

          {timer ? <GapBracket lit={highlight === 'ms'} /> : null}
          {timer ? (
            <g>
              <SketchLine seedKey="p2/start" x1={50} y1={228} x2={50} y2={268} stroke={MUTED} strokeWidth={2.4} />
              {step === 'numbered' ? null : (
                <Label x={50} y={214} size={16} fill={MUTED}>
                  ตั้ง
                </Label>
              )}
            </g>
          ) : null}

          {step === 'stopped' || step === 'numbered' || forever ? <StopMark /> : null}
          {forever ? (
            <g>
              <AskTick x={420} colour={danger} />
              <Label x={392} y={308} size={16} fill={danger} weight={600}>
                ยังถามอยู่
              </Label>
            </g>
          ) : null}
          {single ? (
            <Label x={280} y={214} size={16} fill={danger}>
              ไม่มีรอบถัดไป
            </Label>
          ) : null}

          {step === 'late' ? (
            <g>
              <SketchRect seedKey="p2/late/band" x={190} y={244} w={60} h={16} stroke={accent} strokeWidth={1} fill={accent} />
              <SketchEllipse seedKey="p2/late/dot" cx={190} cy={252} w={12} h={12} stroke={accent} strokeWidth={2} fill={accent} />
              <SketchLine seedKey="p2/late/leader" x1={190} y1={258} x2={190} y2={294} stroke={accent} strokeWidth={1.4} dashed />
              <Label x={220} y={232} size={16} fill={accent}>
                N ms
              </Label>
              <Label x={190} y={310} size={16} fill={accent}>
                ประกาศใหม่
              </Label>
            </g>
          ) : null}

          {step === 'numbered' ? (
            <g>
              <Dot x={50} y={214} n={1} />
              <Dot x={76} y={30} n={2} />
              <Dot x={85} y={250} n={3} />
              <Dot x={276} y={174} n={4} />
              <Dot x={330} y={250} n={5} />
            </g>
          ) : null}
        </>
      )}
    </svg>
  );
}
