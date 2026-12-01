import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Checklist } from '../visuals/part-30';
import { listings, meta, outputs } from './part-30.data';

const T1 = 'DTO: กฎของข้อมูลเขียนด้วย zod schema';

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="30-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>ข้อมูลที่รับเข้ามาเป็น object ธรรมดา — บทนี้เขียนกฎของมันเป็น schema</>}
      />

      <Objectives
        id="30-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เขียน schema ด้วย <C>z.object</C> ที่มีกฎของแต่ละ property</>,
          <>ดึง type ของ DTO ออกจาก schema ด้วย <C>z.infer</C></>,
          <>บอกได้ว่าทำไม type อย่างเดียวไม่ตรวจอะไร</>,
        ]}
      />

      <Topic
        id="30-003"
        section={T1}
        title={<>{T1}</>}
        body={<>schema เดียวถือกฎทุกข้อของข้อมูล</>}
        visual={<Checklist />}
      />

      <Explain
        id="30-004"
        section={T1}
        phase="know"
        title={<>DTO คือ schema: ใบตรวจของข้อมูล</>}
        body={<>DTO คือรูปร่างของข้อมูลที่ gateway รับ · schema ของ <C>zod</C> บอกว่าทุก property ต้องเป็นอะไร · ค่าที่ผิดกฎถูกจับเป็น 1 error</>}
        visual={<Checklist focus="rule" />}
      />

      <Anatomy
        id="30-005"
        section={T1}
        phase="parts"
        title={<>z.object: schema ของ object หนึ่งก้อน</>}
        pieces={[
          { text: 'z.object(', n: 1 },
          { text: '{ ' },
          { text: 'name', n: 2 },
          { text: ': ' },
          { text: 'z.string()', n: 3 },
          { text: ' }' },
          { text: ')', n: 1 },
        ]}
        items={[
          <>สร้าง schema ของ object จากกฎของแต่ละ property</>,
          <>ชื่อ property ที่กฎคุม</>,
          <>กฎ: ต้องเป็นข้อความ</>,
        ]}
      />

      <Explain
        id="30-006"
        section={T1}
        phase="parts"
        title={<>กฎของแต่ละ property เป็นฟังก์ชันของ z</>}
        body={<><C>z.string()</C> ต้องเป็นข้อความ · <C>z.number()</C> ต้องเป็นตัวเลข · ใส่ได้หลาย property ใน <C>z.object</C> เดียวกัน</>}
      />

      <Anatomy
        id="30-007"
        section={T1}
        phase="parts"
        title={<>safeParse: ถามว่าข้อมูลนี้ผ่านไหม</>}
        pieces={[
          { text: 'schema', n: 1 },
          { text: '.safeParse(', n: 2 },
          { text: 'data', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>schema ที่เขียนไว้</>,
          <>method ที่ตรวจข้อมูลตามกฎ</>,
          <>ข้อมูลที่จะตรวจ → ได้ <C>success</C> true/false</>,
        ]}
      />

      <Anatomy
        id="30-008"
        section={T1}
        phase="parts"
        title={<>z.infer: ดึง type ออกจาก schema (ให้มาแล้ว)</>}
        body={<><C>AddDto</C> ให้มาแล้ว ไม่ต้องเขียน type ซ้ำ</>}
        pieces={[
          { text: 'type AddDto = ' },
          { text: 'z.infer<', n: 1 },
          { text: 'typeof AddSchema', n: 2 },
          { text: '>', n: 1 },
        ]}
        items={[
          <>ดึง type ที่ schema ยอมรับ</>,
          <>schema ที่จะดึง: <C>typeof</C> เพราะเป็นค่า ไม่ใช่ type</>,
        ]}
      />

      <Example
        id="30-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: NameSchema</>}
        body={<>ส่ง <C>{'{ name: 5 }'}</C> ให้ <C>safeParse()</C> ตรวจ — กฎข้อนี้จับได้ 1 error</>}
        snippet="example"
        lines={[[11, 12]]}
        highlight={[[12, 12]]}
      />

      <Error
        id="30-010"
        section={T1}
        phase="watchout"
        title={<>type อย่างเดียวตรวจอะไรไม่ได้</>}
        symptom={<>ส่ง <C>{'{ name: 5 }'}</C> มาก็ไม่มีใครจับว่าผิด</>}
        cause={<>type ของ TS หายตอน compile</>}
        fix={<>ต้องเขียน <B>schema</B> ด้วย <C>z.object</C> แล้วตรวจกับ schema ตอนรัน</>}
        visual={<Checklist mode="type" />}
      />

      <Steps
        id="30-011"
        section="Closing"
        title={<>ลงมือทำบท 30</>}
        items={[
          <>เปิด <C>lessons/30-dto/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนกฎตามข้อ 1</>,
          <><C>NameSchema</C> กับ gateway ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 30</C></>,
        ]}
      />

      <Output id="30-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="30-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="30-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>DTO คือ schema ที่เขียนด้วย <C>z.object</C></>,
          <><C>z.infer</C> ดึง type ออกจาก schema</>,
          <>type อย่างเดียวไม่ช่วยตอนรัน</>,
          <>บท 31: ให้ Nest ตรวจก่อนถึง handler</>,
        ]}
        visual={<Checklist />}
      />

      <Sources
        id="30-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://zod.dev/api">Zod: API</A>,
          <A href="https://zod.dev/basics">Zod: Basic usage</A>,
          <A href="https://docs.nestjs.com/techniques/validation">NestJS: Validation</A>,
        ]}
      />
    </Deck>
  );
}
