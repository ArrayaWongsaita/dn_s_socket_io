import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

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
      <SketchEllipse seedKey={`p1/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type AskStep = 'known' | 'trace' | 'silent' | 'numbered';
export type AskHighlight = 'request' | 'response' | 'data';

/**
 * One drawing for the whole Part: browser on the left, server on the right, the request on top, the response below,
 * and the object the browser got in a box under it. Every element sits in the same place on every slide.
 * - known: what the learner already does (a Next.js page asks a Nest API)
 * - trace: one request and its response, with "จบ" under them
 * - silent: after the answer: the server has news, no arrow, nobody asks
 * - numbered: trace with the four parts numbered (url, fetch, await, json)
 * `wrong` draws a mistake in the danger colour: the data box ("Promise") or the request path ("404").
 */
export function AskAnswer(props: { step: AskStep; highlight?: AskHighlight; waiting?: boolean; wrong?: 'promise' | 'path' }) {
  const { step, highlight, waiting, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const known = step === 'known';
  const silent = step === 'silent';
  const request = known ? 'GET /products' : wrong === 'path' ? 'GET /lesson01/helo' : 'GET /lesson01/hello';
  const response = known ? 'JSON' : wrong === 'path' ? '404 ไม่มี path นี้' : "{ message }";
  const data = wrong === 'promise' ? 'data = Promise' : wrong === 'path' ? 'data.message = undefined' : 'data.message = สวัสดี…';
  const reqColour = wrong === 'path' ? danger : highlight === 'request' ? accent : INK;
  const resColour = wrong === 'path' ? danger : highlight === 'response' ? accent : INK;
  const dataColour = wrong ? danger : highlight === 'data' ? accent : INK;
  const showData = !known && !silent;
  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="browser ถาม server ตอบ">
      <SketchRect seedKey="p1/ask/browser" x={14} y={34} w={128} h={156} rounded stroke={browser} strokeWidth={1.8} />
      <Label x={78} y={waiting ? 96 : 112} weight={600}>{known ? 'หน้า Next.js' : 'browser'}</Label>
      {waiting ? <Label x={78} y={130} size={17} fill={accent}>รอ…</Label> : null}
      <SketchRect seedKey="p1/ask/server" x={318} y={34} w={128} h={156} rounded stroke={server} strokeWidth={1.8} fill={silent ? danger : undefined} />
      <Label x={382} y={silent ? 96 : 112} weight={600}>{known ? 'Nest API' : 'server'}</Label>
      {silent ? <Label x={382} y={130} size={17} fill={danger}>มีข่าวใหม่</Label> : null}
      {silent ? (
        <g>
          <SketchArrow seedKey="p1/ask/none" x1={312} y1={150} x2={150} y2={150} stroke={danger} strokeWidth={1.6} dashed />
          <Label x={230} y={128} size={16} fill={danger}>ส่งเองไม่ได้</Label>
          <Label x={230} y={250} size={18} fill={MUTED}>ไม่มีใครถาม จึงไม่มีคำตอบ</Label>
        </g>
      ) : (
        <g>
          <SketchArrow seedKey="p1/ask/req" x1={148} y1={78} x2={312} y2={78} stroke={reqColour} strokeWidth={highlight === 'request' || wrong === 'path' ? 3.2 : 1.8} />
          <Label x={230} y={56} size={16} fill={reqColour}>{request}</Label>
          <SketchArrow seedKey="p1/ask/res" x1={312} y1={150} x2={148} y2={150} stroke={resColour} strokeWidth={highlight === 'response' || wrong === 'path' ? 3.2 : 1.8} />
          <Label x={230} y={172} size={16} fill={resColour}>{response}</Label>
        </g>
      )}
      {showData ? (
        <g>
          <SketchRect seedKey="p1/ask/data" x={14} y={214} w={250} h={52} rounded stroke={dataColour} strokeWidth={highlight === 'data' || wrong ? 2.6 : 1.4} fill={wrong ? danger : highlight === 'data' ? accent : undefined} />
          <Label x={139} y={241} size={16} fill={dataColour}>{data}</Label>
        </g>
      ) : null}
      {step === 'trace' && !highlight && !wrong && !waiting ? <Label x={362} y={240} size={20} weight={600} fill={roleColour('success')}>จบ</Label> : null}
      {step === 'numbered' ? (
        <g>
          <Dot x={230} y={24} n={1} />
          <Dot x={290} y={98} n={2} />
          <Dot x={78} y={160} n={3} />
          <Dot x={286} y={240} n={4} />
        </g>
      ) : null}
    </svg>
  );
}
