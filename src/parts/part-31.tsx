import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Checkpoint } from '../visuals/part-31';
import { listings, meta, outputs } from './part-31.data';

const T1 = 'ด่านตรวจของ gateway';

export default function Part31() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="31-001"
        section="Opening"
        title={<>StandardSchemaValidationPipe: ด่านตรวจของ gateway</>}
        body={<>จบบทนี้: ติดด่านตรวจให้ gateway และบอกได้ว่าข้อมูลผิดถูกกันที่ไหน</>}
      />

      <Explain
        id="31-002"
        section="Opening"
        title={<>schema มีแล้ว แต่ Nest ยังไม่ตรวจ</>}
        body={<>client ส่ง <C>{"{ a: '2', b: 1 }"}</C> มา <C>AddSchema</C> บอกว่าต้องเป็นตัวเลข แต่ handler ยังบวกเป็น <C>'21'</C></>}
        visual={<Checkpoint step="off" />}
      />

      <Explain
        id="31-003"
        section={T1}
        phase="know"
        title={<>ข้อมูลต้องผ่านด่านก่อนถึง handler</>}
        body={<>pipe คือขั้นที่ Nest เรียกก่อน handler: เทียบ body กับ schema ที่แนบไว้ ถ้าไม่ตรงกฎ ข้อมูลไม่ถึง handler</>}
        visual={<Checkpoint step="gate" />}
      />

      <Explain
        id="31-004"
        section={T1}
        phase="know"
        title={<>ผ่านได้ไปต่อ ไม่ผ่านถูกกันที่ด่าน</>}
        body={<>body ที่ถูกกฎถึง handler และได้ผลลัพธ์; body ที่ผิดถูกกันที่ด่าน handler ไม่ถูกเรียก และ client ไม่ได้ <C>ack</C> จน timeout</>}
        visual={<Checkpoint step="two" />}
      />

      <Explain
        id="31-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของด่านตรวจ</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ที่ติดด่าน, ตัวด่าน, และกฎที่ด่านอ่าน</>}
        visual={<Checkpoint step="numbered" />}
      />

      <Anatomy
        id="31-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>@UsePipes</C>: ติดด่านให้ gateway</>}
        pieces={[
          { text: '@UsePipes(', n: 1 },
          { text: 'pipe', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>วางบน class ของ gateway</>,
          <>ตัว pipe ที่จะใช้ตรวจ: ทุก handler ผ่าน pipe นี้ แต่ตรวจเฉพาะ parameter ที่มี schema</>,
        ]}
      />

      <Explain
        id="31-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ตัวด่าน: pipe ที่ Nest มีให้</>}
        body={<><C>StandardSchemaValidationPipe</C> อ่าน schema ที่ parameter แล้วตรวจ body ผ่านส่งต่อ ไม่ผ่านหยุดก่อนถึง handler</>}
        visual={<Checkpoint step="gate" highlight="pipe" />}
      />

      <Explain
        id="31-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 กฎที่ด่านอ่าน</>}
        body={<><C>{"@MessageBody({ schema })"}</C> ติด schema ไว้ที่ parameter (schema จากบท 30; option นี้ให้มาแล้ว) pipe ตรวจเฉพาะ parameter ที่มี schema</>}
        visual={<Checkpoint step="gate" highlight="rule" />}
      />

      <Example
        id="31-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: <C>math:add</C> บวก 1 กับ 2</>}
        body={<><C>AddSchema</C> บอกว่า <C>a</C> กับ <C>b</C> เป็นตัวเลข handler บวกแล้วคืน 3 ผลรันจริงพิมพ์ <C>add ได้: 3</C></>}
        snippet="server"
        lines={[[13, 14], [22, 24]]}
      />

      <Explain
        id="31-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ความเข้าใจผิด</>}
        body={<>สองข้อนี้โค้ดไม่พัง แค่ด่านไม่ได้ทำงาน อ่านทีละข้อ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="31-011"
        section={T1}
        phase="watchout"
        title={<>มี schema แต่ไม่มี pipe</>}
        symptom={<>body ผิดผ่านถึง handler ได้ <C>'21'</C></>}
        cause={<>schema ถูกเก็บไว้เฉยๆ ไม่มีใครอ่าน</>}
        fix={<>ติด pipe ที่อ่าน schema ให้ gateway</>}
        visual={<Checkpoint step="off" wrong="nopipe" />}
      />

      <Error
        id="31-012"
        section={T1}
        phase="watchout"
        title={<>มี pipe แต่ parameter ไม่มี schema</>}
        symptom={<>body ผิดก็ยังผ่านถึง handler</>}
        cause={<>pipe ตรวจเฉพาะ parameter ที่ประกาศ schema</>}
        fix={<>ให้ parameter มี schema ของตัวเอง</>}
        visual={<Checkpoint step="gate" wrong="noschema" />}
      />

      <Summary
        id="31-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>ตรวจ body ก่อนถึง handler</>,
          <><C>@UsePipes</C> ติดด่านให้ gateway</>,
          <>บท 32: WsException: กฎที่ schema กลางตรวจไม่ได้</>,
          <>แบบฝึก: <C>lessons/31-validation-pipe</C></>,
        ]}
        visual={<Checkpoint step="gate" />}
      />

      <Sources
        id="31-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/pipes">NestJS Documentation: Pipes — Gateways</A>,
          <A href="https://docs.nestjs.com/application/validation">NestJS Documentation: Validation</A>,
          <A href="https://docs.nestjs.com/pipes">NestJS Documentation: Pipes</A>,
          <A href="https://standardschema.dev">Standard Schema: A family of specs for interoperable TypeScript</A>,
        ]}
      />
    </Deck>
  );
}
