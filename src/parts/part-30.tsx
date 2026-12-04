import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { RuleCard } from '../visuals/part-30';
import { listings, meta, outputs } from './part-30.data';

const T1 = 'z.object: กฎของข้อมูลที่ gateway รับ';

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="30-001"
        section="Opening"
        title={<>DTO: กฎของข้อมูลเขียนด้วย <C>zod</C> schema</>}
        body={<>จบบทนี้: เขียนกฎของข้อมูลที่ gateway รับด้วย <C>z.object</C> และบอกได้ว่าค่าไหนผ่าน ค่าไหนไม่ผ่าน เพราะอะไร</>}
      />

      <Explain
        id="30-002"
        section="Opening"
        title={<>ที่ผ่านมา: DTO เป็นแค่ type</>}
        body={<>DTO คือรูปร่างของข้อมูลที่ gateway รับ; บท 27–29 ประกาศเป็น type ไว้เท่านั้น ไม่มีอะไรตรวจค่าที่มาถึง</>}
        visual={<RuleCard step="have" />}
      />

      <Explain
        id="30-003"
        section={T1}
        phase="know"
        title={<>type บอกแค่ตอนเขียนโค้ด</>}
        body={<>ส่ง <C>{"{ a: 'x', b: 1 }"}</C> มาก็ไม่มีใครจับ: type หายไปตอนรัน <C>add</C> จึงตอบ <C>'x1'</C> ไม่ใช่ error และถ้าไม่ส่ง <C>b</C> มาก็ได้ <C>NaN</C></>}
        visual={<RuleCard step="type" />}
      />

      <Explain
        id="30-004"
        section={T1}
        phase="know"
        title={<>schema: กฎที่อยู่ตอนรัน</>}
        body={<>schema คือการ์ดที่เก็บกฎและอยู่ตอนรัน; <C>zod</C> คือ library ที่เขียนมัน; เอา <C>{"{ name: 5 }"}</C> ไปตรวจ จึงไม่ผ่านกฎ <C>name</C></>}
        visual={<RuleCard step="schema" />}
      />

      <Explain
        id="30-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 5 ส่วนของ schema</>}
        body={<>5 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: การ์ด, กฎของ property, <C>safeParse</C>, ผลที่ได้, <C>z.infer</C></>}
        visual={<RuleCard step="numbered" />}
      />

      <Anatomy
        id="30-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>z.object</C>: การ์ดของ object</>}
        body={<><C>z</C> มาจาก <C>zod</C>; <C>z.object</C> คืน schema หนึ่งใบ</>}
        pieces={[
          { text: 'z.object(', n: 1 },
          { text: '{ ' },
          { text: 'name', n: 2 },
          { text: ': ' },
          { text: 'z.string()', n: 3 },
          { text: ' }' },
          { text: ')' },
        ]}
        items={[
          <>การ์ดรวมกฎของทุก property</>,
          <>property — บังคับทุกตัว</>,
          <>กฎของ property นั้น</>,
        ]}
      />

      <Explain
        id="30-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 กฎของแต่ละ property</>}
        body={<><C>z.string()</C> ต้องเป็นข้อความ, <C>z.number()</C> ต้องเป็นตัวเลข; ค่าที่ไม่ใช่ชนิดนั้นจึงไม่ผ่าน</>}
        visual={<RuleCard step="rule" />}
      />

      <Anatomy
        id="30-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 <C>safeParse</C>: ลองตรวจด้วยค่าจริง</>}
        body={<>ได้ result กลับมา ไม่ต้อง await และไม่ throw</>}
        pieces={[
          { text: 'Schema', n: 1 },
          { text: '.safeParse(', n: 2 },
          { text: 'value', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>การ์ดที่เขียนไว้</>,
          <>method ที่ตรวจค่าตามกฎ</>,
          <>ค่าที่จะตรวจ</>,
        ]}
      />

      <Explain
        id="30-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ผลที่ได้: success, data, issues</>}
        body={<><C>success: true</C> คู่กับ <C>data</C>; <C>false</C> คู่กับ <C>error.issues</C>; การ์ดไม่ตรวจเอง และบทนี้ยังไม่ได้ต่อเข้ากับ gateway</>}
        visual={<RuleCard step="result" />}
      />

      <Explain
        id="30-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 5 <C>z.infer</C>: ดึง type ออกจาก schema</>}
        body={<><C>{'z.infer<typeof Schema>'}</C> ดึง type ออกจาก schema; <C>AddDto</C> ของ <C>body</C> จึงมาจากการ์ดใบเดียวกัน ไม่ต้องเขียนซ้ำ</>}
        visual={<RuleCard step="infer" />}
      />

      <Example
        id="30-011"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: <C>NameSchema</C></>}
        body={<>เรียก <C>safeParse</C> ด้วย <C>{"{ name: 5 }"}</C>; ผลรันจริงบอกว่าผิด 1 ข้อ และบอกว่าคาดข้อความ</>}
        snippet="example"
        lines={[[11, 12]]}
        highlight={[[12, 12]]}
      />

      <Explain
        id="30-012"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไป: ทั้งคู่ไม่มี error ขึ้น อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="30-013"
        section={T1}
        phase="watchout"
        title={<>ตรวจแล้วไม่ได้ดูผล</>}
        symptom={<><C>safeParse</C> เรียกแล้ว ข้อมูลเดิมเดินต่อไป</>}
        cause={<>มันคืน result เฉยๆ ไม่ throw</>}
        fix={<>เช็ก <C>success</C> ก่อนใช้ข้อมูล</>}
        visual={<RuleCard step="result" wrong="ignored" />}
      />

      <Error
        id="30-014"
        section={T1}
        phase="watchout"
        title={<>กฎที่ไม่ได้กำหนดอะไร: <C>z.any()</C></>}
        symptom={<><C>{"{ name: 5 }"}</C> ผ่านทั้งที่ไม่ใช่ข้อความ</>}
        cause={<><C>z.any()</C> ไม่ได้กำหนดชนิด จึงไม่มีอะไรถูกจับ</>}
        fix={<>ทุก property ต้องมีกฎของชนิดจริง</>}
        visual={<RuleCard step="rule" wrong="any" />}
      />

      <Summary
        id="30-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>z.object</C> เขียนกฎของ DTO</>,
          <><C>safeParse</C> ตรวจ, <C>z.infer</C> ดึง type</>,
          <>บท 31: StandardSchemaValidationPipe: ด่านตรวจของ gateway</>,
          <>แบบฝึก: <C>lessons/30-dto</C></>,
        ]}
        visual={<RuleCard step="infer" />}
      />

      <Sources
        id="30-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://zod.dev/">Zod Documentation: Introduction</A>,
          <A href="https://zod.dev/basics">Zod Documentation: Basic usage</A>,
          <A href="https://zod.dev/api">Zod Documentation: Defining schemas</A>,
        ]}
      />
    </Deck>
  );
}
