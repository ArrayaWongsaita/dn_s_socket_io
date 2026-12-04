import { roleColour, SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Label(props: { x: number; y: number; children: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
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
      <SketchEllipse seedKey={`p8/dot/${props.n}`} cx={props.x} cy={props.y} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>
        {String(props.n)}
      </Label>
    </g>
  );
}

export type LineStep = 'open' | 'drop' | 'onclose' | 'numbered' | 'status' | 'newline' | 'kept' | 'delay';
export type LineHighlight = 'onclose' | 'status' | 'newline' | 'messages' | 'wait';
export type LineWrong = 'onlyStatus' | 'loop';

/**
 * One drawing for the whole Part: the chat's browser on the left, its server on the right, the line between them, and
 * under the browser the status the page shows and the messages it keeps. Every element sits in the same place on every slide.
 * - open: the line is up, a message is on its way, the status says เปิดอยู่
 * - drop: the line breaks in the middle, the message stops, the status still says เปิดอยู่
 * - onclose: the onclose tag at the break, called once
 * - numbered: the five parts of the next slides, three of them still faint
 * - status: the status turns to หลุด and the attempts counter starts
 * - newline: a second line, made by hand
 * - kept: the messages box stays where it was
 * - delay: the 300 ms wait before the new line
 * `wrong` draws a mistake in the danger colour: the status fixed and no new line, or a new line at once, in a loop.
 */
export function Line(props: { step: LineStep; highlight?: LineHighlight; wrong?: LineWrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');

  const faint = step === 'numbered';
  const open = step === 'open';
  const tag = step === 'onclose' || step === 'numbered' || step === 'status' || step === 'newline' || step === 'kept' || step === 'delay';
  const dropped = step === 'status' || step === 'newline' || step === 'kept' || step === 'delay' || wrong !== undefined;
  const newLine = step === 'newline' || step === 'kept' || step === 'delay';
  const messages = step === 'kept' || step === 'delay';
  const clock = step === 'delay';
  const attempts = dropped ? (wrong === 'loop' ? 'ต่อใหม่ พุ่ง' : wrong === 'onlyStatus' ? 'ต่อใหม่ 0 ครั้ง' : 'ต่อใหม่ 1 ครั้ง') : '';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="สาย WebSocket หลุดแล้วต่อใหม่ด้วย onclose">
      <SketchRect seedKey="p8/line/browser" x={8} y={64} w={104} h={112} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={60} y={120} weight={600}>
        browser
      </Label>
      <SketchRect seedKey="p8/line/server" x={348} y={64} w={104} h={112} rounded stroke={server} strokeWidth={1.8} />
      <Label x={400} y={120} weight={600}>
        server
      </Label>

      {open ? (
        <SketchLine seedKey="p8/line/live" x1={112} y1={120} x2={348} y2={120} stroke={success} strokeWidth={4} />
      ) : (
        <g>
          <SketchLine seedKey="p8/line/live" x1={112} y1={120} x2={218} y2={120} stroke={success} strokeWidth={4} />
          <SketchLine seedKey="p8/line/x1" x1={215} y1={113} x2={229} y2={127} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p8/line/x2" x1={229} y1={113} x2={215} y2={127} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="p8/line/stub" x1={230} y1={120} x2={264} y2={120} stroke={danger} strokeWidth={2.4} dashed />
        </g>
      )}

      {open ? (
        <Label x={232} y={60} size={16} fill={accent} weight={600}>
          ส่งหาทุกสาย
        </Label>
      ) : null}

      {open || step === 'drop' ? (
        <g>
          <SketchRect seedKey="p8/line/chip" x={170} y={78} w={124} h={24} rounded stroke={open ? accent : danger} strokeWidth={1.8} fill={open ? accent : danger} />
          <Label x={232} y={90} size={16} fill={open ? accent : danger} weight={600}>
            {"{type:'chat'}"}
          </Label>
        </g>
      ) : null}

      {tag ? (
        <g>
          <SketchLine seedKey="p8/line/tagline" x1={222} y1={130} x2={222} y2={140} stroke={accent} strokeWidth={1.6} />
          <SketchRect
            seedKey="p8/line/tag"
            x={184}
            y={140}
            w={76}
            h={32}
            rounded
            stroke={accent}
            strokeWidth={highlight === 'onclose' ? 3.2 : 2}
            fill={accent}
          />
          <Label x={222} y={156} size={16} fill={accent} weight={600}>
            onclose
          </Label>
          {step === 'onclose' ? (
            <Label x={270} y={156} size={16} fill={accent} anchor="start" weight={600}>
              ครั้งเดียว
            </Label>
          ) : null}
        </g>
      ) : null}

      {newLine || faint ? (
        <g opacity={faint ? 0.4 : 1}>
          <SketchArrow
            seedKey="p8/line/new"
            x1={wrong === 'loop' ? 266 : 292}
            y1={120}
            x2={344}
            y2={120}
            stroke={wrong === 'loop' ? danger : success}
            strokeWidth={highlight === 'newline' || wrong === 'loop' ? 4.4 : 3.4}
            dashed={wrong !== 'loop'}
          />
        </g>
      ) : null}

      {wrong === 'loop' ? (
        <g>
          <SketchPath seedKey="p8/line/loop" d="M 334 110 Q 292 62 250 110" stroke={danger} strokeWidth={2.6} />
          <SketchArrow seedKey="p8/line/loophead" x1={262} y1={105} x2={244} y2={110} stroke={danger} strokeWidth={2.6} />
          <Label x={292} y={46} size={16} fill={danger} weight={600}>
            ต่อทันที
          </Label>
        </g>
      ) : null}

      {wrong === 'onlyStatus' ? (
        <Label x={272} y={92} size={16} fill={danger} weight={600}>
          ไม่มีสายใหม่
        </Label>
      ) : null}

      {clock || faint ? (
        <g opacity={faint ? 0.4 : 1}>
          <SketchLine seedKey="p8/line/tick" x1={306} y1={130} x2={306} y2={140} stroke={accent} strokeWidth={highlight === 'wait' ? 2.6 : 1.6} />
          <Label x={306} y={152} size={16} fill={accent} weight={highlight === 'wait' ? 700 : 600}>
            300 ms
          </Label>
        </g>
      ) : null}

      <Label x={8} y={190} size={16} fill={MUTED} anchor="start">
        status
      </Label>
      <SketchRect
        seedKey="p8/line/pill"
        x={8}
        y={202}
        w={160}
        h={36}
        rounded
        stroke={dropped ? danger : success}
        strokeWidth={highlight === 'status' ? 3.2 : 1.8}
        fill={dropped ? danger : success}
      />
      <Label x={88} y={220} size={17} weight={600} fill={dropped ? danger : success}>
        {dropped ? 'หลุด' : 'เปิดอยู่'}
      </Label>
      {attempts ? (
        <Label x={178} y={220} size={16} fill={wrong === undefined ? accent : danger} anchor="start" weight={600}>
          {attempts}
        </Label>
      ) : null}

      {messages || faint ? (
        <g opacity={faint ? 0.4 : 1}>
          <SketchRect seedKey="p8/line/messages" x={8} y={248} w={250} h={40} rounded stroke={success} strokeWidth={highlight === 'messages' ? 3.2 : 1.8} fill={success} />
          <Label x={133} y={268} size={16} fill={success} weight={600}>
            messages ยังอยู่
          </Label>
        </g>
      ) : null}

      {faint ? (
        <g>
          <Dot x={170} y={152} n={1} />
          <Dot x={186} y={220} n={2} />
          <Dot x={306} y={96} n={3} />
          <Dot x={276} y={268} n={4} />
          <Dot x={306} y={180} n={5} />
        </g>
      ) : null}
    </svg>
  );
}
