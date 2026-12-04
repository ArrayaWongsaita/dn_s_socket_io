import type { ReactNode } from 'react';
import { roleColour, SketchArrow, SketchEllipse, SketchRect } from '../components';

const INK = '#2b2b2b';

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
      <SketchEllipse seedKey={`p6/wire/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} size={16} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

type Step = 'echo' | 'raw' | 'json' | 'parts';
type Wrong = 'noparse' | 'notjson';

const TYPE_FIELD = "type: 'chat'";
const TEXT_FIELD = "text: 'สวัสดี'";
const JSON_TYPE = '{"type":"chat",';
const JSON_TEXT = '"text":"สวัสดี"}';

/**
 * One drawing for the whole Part: browser on the left, server on the right, a message in each, and the wire as a band under
 * both of them. The arrows turn the object into the string on the wire (JSON.stringify) and the string back into an object
 * (JSON.parse). Every element sits in the same place on every slide; the message itself changes.
 * - echo: what the learner has after Part 05: the same string "hello" at both ends and on the wire
 * - raw: the object sent as it is: "[object Object]" arrives, every field gone
 * - json: the object at both ends and the JSON string on the wire, with the two commands named
 * - parts: json with dots 1–3 (stringify, parse, the type field)
 * `highlight="type"` lights the type field in both objects and inside the JSON string.
 * `wrong="noparse"` drops the parse (dashed danger arrow) and the server reads "text: undefined";
 * `wrong="notjson"` puts a plain "hello" on the wire and the parse ends in "SyntaxError".
 */
export function Wire(props: { step: Step; highlight?: 'type'; wrong?: Wrong }) {
  const { step, highlight, wrong } = props;
  const browser = roleColour('secondary');
  const server = roleColour('primary');
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const echo = step === 'echo';
  const raw = step === 'raw';
  const named = step === 'json' || step === 'parts' || wrong !== undefined;
  const typeLit = highlight === 'type';

  const fields = (x: number) => (
    <g>
      <SketchRect seedKey={`p6/wire/${x}/type`} x={x + 20} y={56} w={160} h={40} rounded stroke={accent} strokeWidth={typeLit ? 2.6 : 1.2} fill={typeLit ? accent : undefined} />
      <Label x={x + 100} y={76} weight={typeLit ? 700 : 400}>{TYPE_FIELD}</Label>
      <SketchRect seedKey={`p6/wire/${x}/text`} x={x + 20} y={104} w={160} h={40} rounded stroke={accent} strokeWidth={1.2} />
      <Label x={x + 100} y={124}>{TEXT_FIELD}</Label>
    </g>
  );

  const panel = (x: number, colour: string, who: 'browser' | 'server', inner: ReactNode, boxStroke: string) => (
    <g>
      <SketchRect seedKey={`p6/wire/${who}/panel`} x={x} y={12} w={200} h={150} rounded stroke={colour} strokeWidth={1.8} />
      <Label x={x + 100} y={32} weight={600} fill={colour}>{who}</Label>
      <SketchRect seedKey={`p6/wire/${who}/box`} x={x + 10} y={46} w={180} h={106} rounded stroke={boxStroke} strokeWidth={2} />
      {inner}
    </g>
  );

  const sent = wrong === 'notjson' ? (
    <Label x={112} y={99} size={18} weight={600} fill={danger}>"hello"</Label>
  ) : echo ? (
    <Label x={112} y={99} size={18} weight={600}>"hello"</Label>
  ) : (
    fields(12)
  );
  const got = wrong === 'notjson' ? (
    <Label x={348} y={99} fill={danger} weight={600}>SyntaxError</Label>
  ) : wrong === 'noparse' ? (
    <Label x={348} y={99} fill={danger} weight={600}>text: undefined</Label>
  ) : echo ? (
    <Label x={348} y={99} size={18} weight={600}>"hello"</Label>
  ) : raw ? (
    <Label x={348} y={99} fill={danger} weight={600}>[object Object]</Label>
  ) : (
    fields(248)
  );

  const upMissing = wrong === 'noparse';
  const bandDanger = raw || wrong === 'notjson';
  const parseDanger = wrong === 'notjson';

  return (
    <svg viewBox="0 0 460 330" className="rs-figure" role="img" aria-label="ข้อความบนสาย WebSocket: object กับ string">
      {panel(12, browser, 'browser', sent, wrong === 'notjson' ? danger : accent)}
      {panel(248, server, 'server', got, raw || upMissing || wrong === 'notjson' ? danger : accent)}

      <SketchArrow seedKey="p6/wire/down" x1={76} y1={166} x2={76} y2={224} stroke={INK} strokeWidth={2} />
      <SketchArrow seedKey="p6/wire/up" x1={384} y1={224} x2={384} y2={166} stroke={upMissing || parseDanger ? danger : INK} strokeWidth={upMissing ? 1.6 : 2} dashed={upMissing} />
      {named ? (
        <g>
          <Label x={88} y={195} anchor="start" weight={600}>JSON.stringify</Label>
          <Label x={372} y={195} anchor="end" weight={600} fill={upMissing || parseDanger ? danger : INK}>JSON.parse</Label>
        </g>
      ) : null}

      <SketchRect seedKey="p6/wire/band" x={12} y={228} w={436} h={70} rounded stroke={bandDanger ? danger : neutral} strokeWidth={1.8} fill={bandDanger ? danger : neutral} />
      <Label x={30} y={263} anchor="start" weight={500}>สาย: string</Label>
      {typeLit ? <SketchRect seedKey="p6/wire/band/type" x={162} y={236} w={136} h={24} rounded stroke={accent} strokeWidth={1.4} fill={accent} /> : null}
      {wrong === 'notjson' ? (
        <Label x={230} y={263} size={18} weight={600} fill={danger}>"hello"</Label>
      ) : echo ? (
        <g>
          <Label x={230} y={258} size={18} weight={600}>"hello"</Label>
          <SketchArrow seedKey="p6/wire/echo/right" x1={186} y1={282} x2={274} y2={282} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="p6/wire/echo/left" x1={274} y1={282} x2={186} y2={282} stroke={INK} strokeWidth={1.6} />
        </g>
      ) : raw ? (
        <Label x={230} y={263} weight={600} fill={danger}>[object Object]</Label>
      ) : (
        <g>
          <Label x={230} y={248} weight={600} fill={accent}>{JSON_TYPE}</Label>
          <Label x={230} y={274} weight={600} fill={accent}>{JSON_TEXT}</Label>
        </g>
      )}

      {step === 'parts' ? (
        <g>
          <Dot x={50} y={195} n={1} />
          <Dot x={410} y={195} n={2} />
          <Dot x={150} y={248} n={3} />
        </g>
      ) : null}
    </svg>
  );
}
