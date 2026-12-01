import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Checklist } from '../visuals/part-30';
import { listings, meta, outputs } from './part-30.data';

const T1 = 'DTO: กฎของข้อมูลเขียนเป็นคลาส';

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="30-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>ข้อมูลที่รับเข้ามาเป็น object ธรรมดา — บทนี้เขียนกฎของมันไว้บนคลาส</>}
      />

      <Objectives
        id="30-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เขียนคลาส DTO ที่มีกฎของแต่ละ property</>,
          <>รู้ว่า decorator มาจาก class-validator</>,
          <>บอกได้ว่าทำไม type อย่างเดียวไม่ตรวจอะไร</>,
        ]}
      />

      <Topic
        id="30-003"
        section={T1}
        title={<>{T1}</>}
        body={<>คลาสเดียวถือกฎทุกข้อของข้อมูล</>}
        visual={<Checklist />}
      />

      <Explain
        id="30-004"
        section={T1}
        phase="know"
        title={<>คลาส DTO คือใบตรวจของข้อมูล</>}
        body={<>ข้อมูลมาถึงเป็น object ธรรมดา · คลาสบอกว่าทุก property ต้องเป็นอะไร · ค่าที่ผิดกฎจึงถูกจับเป็น 1 error</>}
        visual={<Checklist focus="rule" />}
      />

      <Anatomy
        id="30-005"
        section={T1}
        phase="parts"
        title={<>หนึ่งบรรทัดของ DTO: กฎ · ชื่อ · type</>}
        pieces={[
          { text: '@IsString()', n: 1 },
          { text: ' ' },
          { text: 'name', n: 2 },
          { text: '!: ' },
          { text: 'string', n: 3 },
          { text: ';' },
        ]}
        items={[
          <>กฎจาก class-validator: ต้องเป็นข้อความ</>,
          <>ชื่อ property ที่กฎนี้คุมอยู่</>,
          <>type ของ TS — หายตอนรัน</>,
        ]}
      />

      <Example
        id="30-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: NameDto</>}
        body={<>ส่ง <C>{'{ name: 5 }'}</C> ให้ <C>validate()</C> ตรวจ — กฎข้อนี้จับได้ 1 error</>}
        snippet="example"
        lines={[[12, 15]]}
        highlight={[[13, 13]]}
      />

      <Error
        id="30-007"
        section={T1}
        phase="watchout"
        title={<>type อย่างเดียวตรวจอะไรไม่ได้</>}
        symptom={<>ส่ง <C>{'{ name: 5 }'}</C> มาก็ไม่มีใครจับว่าผิด</>}
        cause={<>type ของ TS หายตอน compile</>}
        fix={<>ต้องติด <B>decorator</B> ของ class-validator บน property</>}
        visual={<Checklist mode="type" />}
      />

      <Steps
        id="30-008"
        section="Closing"
        title={<>ลงมือทำบท 30</>}
        items={[
          <>เปิด <C>lessons/30-dto/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน decorator ตามข้อ 1</>,
          <><C>NameDto</C> กับ gateway ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 30</C></>,
        ]}
      />

      <Output id="30-009" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="30-010" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="30-011"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>DTO: กฎของข้อมูลเขียนไว้บน property</>,
          <><C>decorator</C> มาจาก <C>class-validator</C></>,
          <>type ไม่ช่วยตอนรัน</>,
          <>บท 31: <C>ValidationPipe</C> ตรวจก่อนถึง handler</>,
        ]}
        visual={<Checklist />}
      />

      <Sources
        id="30-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/typestack/class-validator">class-validator: README</A>,
          <A href="https://www.typescriptlang.org/docs/handbook/decorators.html">TypeScript: Decorators</A>,
        ]}
      />
    </Deck>
  );
}
