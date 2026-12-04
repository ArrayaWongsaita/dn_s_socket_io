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
      <SketchEllipse seedKey={`p30/rc/dot/${props.n}`} cx={props.x} cy={props.y} w={26} h={26} stroke={accent} strokeWidth={2} fill={accent} />
      <Label x={props.x} y={props.y + 1} weight={700} fill={accent}>{String(props.n)}</Label>
    </g>
  );
}

export type RuleCardStep = 'have' | 'type' | 'schema' | 'rule' | 'result' | 'infer' | 'numbered';

/**
 * The whole Part on one drawing, in two bands that meet in the middle.
 * - top band: the exchange the learner already has — the payload on the line, the gateway and its `add(body)`, and the
 *   dashed slot that holds the declared type of `body`.
 * - bottom band: the card of this Part — its one rule row, the `safeParse` arrow, and the two exits (`success: true` with
 *   `data`, `success: false` with `issues`).
 * Steps add one thing each: `have` (the type, dashed) → `type` (a value the type does not stop) → `schema` (the card
 * appears) → `rule` (the rule row lights) → `result` (both exits) → `infer` (the type comes out of the card) → `numbered`
 * (the five parts in slide order). `wrong="ignored"` draws the red exit computed while the data still reaches `add`;
 * `wrong="any"` draws a rule row that states nothing and a value that wrongly passes.
 */
export function RuleCard(props: { step: RuleCardStep; wrong?: 'ignored' | 'any' }) {
  const { step, wrong } = props;
  const server = roleColour('primary');
  const browserSide = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const badPayload = step === 'type';
  const ignored = wrong === 'ignored';
  const anyRule = wrong === 'any';
  const hasCard = step !== 'have' && step !== 'type';
  const litRow = step === 'rule' || anyRule;
  const hasTry = hasCard;
  const greenExit = step === 'result' || step === 'infer' || ignored || anyRule;
  const redExit = hasTry && !anyRule;
  const greenIsWrong = anyRule;
  const infer = step === 'infer';

  const payload = badPayload ? "{ a: 'x', b: 1 }" : step === 'have' ? '{ a: 1, b: 2 }' : '{ name: 5 }';
  const note = badPayload ? 'ไม่มีใครจับ' : ignored ? 'ไม่มีใครดูผล' : undefined;
  const slotLabel = infer ? 'AddDto' : badPayload ? 'หายตอนรัน' : 'type';
  const slotColour = infer ? success : badPayload ? danger : MUTED;
  const ruleLabel = anyRule ? 'name: ทุกอย่าง' : 'name: ข้อความ';
  const issueLabel = step === 'schema' || step === 'rule' ? 'issues: 1' : 'issues';
  const greenNote = greenIsWrong ? 'ผ่านทั้งที่ผิด' : 'data';
  const packetEdge = badPayload ? danger : browserSide;
  const acrossEdge = badPayload || ignored ? danger : browserSide;

  return (
    <svg
      viewBox="0 0 460 330"
      className="rs-figure"
      role="img"
      aria-label={
        infer
          ? 'การ์ด schema ให้ type AddDto กับช่อง type ของ gateway'
          : badPayload
            ? 'ค่าที่ไม่ตรงกับ type ยังเดินไปถึง add เพราะ type หายไปตอนรัน'
            : anyRule
              ? 'กฎที่ไม่ได้กำหนดอะไรทำให้ค่าผิดผ่านได้'
              : ignored
                ? 'safeParse ตรวจแล้วได้ผลว่าไม่ผ่าน แต่ข้อมูลเดิมยังเดินไปถึง add'
                : hasCard
                  ? 'การ์ด schema ตรวจค่าที่ส่งมาด้วย safeParse แล้วได้ success หรือ issues'
                  : 'ค่าที่ client ส่งมาถึง gateway ซึ่งประกาศ body เป็น type ไว้เท่านั้น'
      }
    >
      <Label x={16} y={36} fill={MUTED} anchor="start">ข้อมูลที่ส่งมา</Label>

      <SketchRect
        seedKey="p30/rc/packet"
        x={14}
        y={48}
        w={208}
        h={58}
        rounded
        stroke={packetEdge}
        strokeWidth={badPayload ? 2.6 : 2}
        fill={browserSide}
      />
      <Label x={118} y={77} size={17} weight={600}>{payload}</Label>
      <SketchArrow seedKey="p30/rc/across" x1={226} y1={77} x2={252} y2={77} stroke={acrossEdge} strokeWidth={badPayload || ignored ? 3.4 : 2.2} head={10} />

      <SketchRect seedKey="p30/rc/gateway" x={252} y={22} w={194} h={128} rounded stroke={server} strokeWidth={1.8} />
      <Label x={349} y={42} weight={600}>gateway</Label>
      <Label x={349} y={66}>add(body)</Label>
      <SketchRect
        seedKey="p30/rc/slot"
        x={262}
        y={78}
        w={174}
        h={56}
        rounded
        dashed
        stroke={slotColour}
        strokeWidth={infer || badPayload ? 2.4 : 1.8}
        fill={infer ? success : undefined}
      />
      <Label x={349} y={106} fill={slotColour} weight={infer || badPayload ? 700 : undefined}>{slotLabel}</Label>
      {note === undefined ? null : <Label x={118} y={132} fill={danger} weight={600}>{note}</Label>}
      {badPayload ? <Label x={349} y={168} fill={danger} weight={600}>{'ได้ \'x1\''}</Label> : null}

      {hasCard ? (
        <g>
          <SketchRect seedKey="p30/rc/card" x={14} y={176} w={152} h={116} rounded stroke={server} strokeWidth={1.8} />
          <Label x={90} y={194} weight={600}>schema</Label>
          <SketchRect
            seedKey="p30/rc/row"
            x={22}
            y={214}
            w={136}
            h={40}
            rounded
            dashed={!litRow}
            stroke={anyRule ? danger : litRow ? browserSide : MUTED}
            strokeWidth={litRow ? 2.4 : 1.2}
            fill={anyRule ? danger : litRow ? browserSide : undefined}
          />
          <Label x={90} y={234} fill={anyRule ? danger : INK} weight={anyRule ? 700 : undefined}>{ruleLabel}</Label>
        </g>
      ) : (
        <g>
          <SketchRect seedKey="p30/rc/card-empty" x={14} y={176} w={152} h={116} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <Label x={90} y={234} fill={MUTED}>schema</Label>
        </g>
      )}

      {hasTry ? <SketchArrow seedKey="p30/rc/try" x1={166} y1={237} x2={252} y2={237} stroke={browserSide} strokeWidth={2.2} head={9} /> : null}
      {hasTry ? <Label x={211} y={213} fill={browserSide} weight={600}>safeParse</Label> : null}

      {greenExit ? (
        <g>
          <SketchRect
            seedKey="p30/rc/ok"
            x={256}
            y={176}
            w={190}
            h={56}
            rounded
            stroke={greenIsWrong ? danger : success}
            strokeWidth={2}
            fill={greenIsWrong ? danger : success}
          />
          <Label x={342} y={190} weight={600} fill={greenIsWrong ? danger : INK}>success: true</Label>
          <Label x={342} y={216} fill={greenIsWrong ? danger : INK} weight={greenIsWrong ? 700 : undefined}>{greenNote}</Label>
        </g>
      ) : null}

      {redExit ? (
        <g>
          <SketchRect seedKey="p30/rc/bad" x={256} y={242} w={190} h={56} rounded stroke={danger} strokeWidth={2} fill={danger} />
          <Label x={342} y={256} weight={600}>success: false</Label>
          <Label x={342} y={282}>{issueLabel}</Label>
        </g>
      ) : null}

      {infer ? <SketchArrow seedKey="p30/rc/infer" x1={90} y1={176} x2={262} y2={106} stroke={success} strokeWidth={2.2} head={9} /> : null}

      {step === 'numbered' ? (
        <g>
          <Dot x={140} y={190} n={1} />
          <Dot x={90} y={273} n={2} />
          <Dot x={209} y={255} n={3} />
          <Dot x={428} y={270} n={4} />
          <Dot x={424} y={106} n={5} />
        </g>
      ) : null}
    </svg>
  );
}
