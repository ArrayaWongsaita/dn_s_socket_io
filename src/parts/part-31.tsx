import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Checkpoint } from '../visuals/part-31';
import { listings, meta, outputs } from './part-31.data';

const T1 = 'ValidationPipe: ด่านตรวจของ gateway';

export default function Part31() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="31-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>กฎอยู่ใน DTO แล้ว — บทนี้ให้ Nest ตรวจก่อนถึง handler</>}
      />

      <Objectives
        id="31-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าข้อมูลต้องผ่านด่านก่อนถึง handler</>,
          <>ติด <C>@UsePipes</C> พร้อม pipe ตรวจข้อมูลให้ gateway</>,
          <>รู้ว่าข้อมูลผิดไม่ถึง handler และไม่ได้คำตอบ</>,
        ]}
      />

      <Topic
        id="31-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ข้อมูลต้องผ่านด่านก่อน — ผิดกฎคือไม่ถึง handler</>}
        visual={<Checkpoint />}
      />

      <Explain
        id="31-004"
        section={T1}
        phase="know"
        title={<>ข้อมูลผิดถูกกันไว้ที่ด่าน</>}
        body={<>client ส่ง <C>{"{ a: 'x' }"}</C> ผิดกฎ — <C>ValidationPipe</C> ตรวจก่อนที่ <C>add()</C> จะถูกเรียก ข้อมูลจึงไม่ถึง handler</>}
        visual={<Checkpoint mode="trace" />}
      />

      <Anatomy
        id="31-005"
        section={T1}
        phase="parts"
        title={<>@UsePipes: ติดด่านที่ gateway</>}
        pieces={[
          { text: '@UsePipes(', n: 1 },
          { text: 'pipe', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>วางบน class ของ gateway — ทุก handler ผ่านด่านนี้</>,
          <>ตัว pipe ที่จะใช้ตรวจ: ตัวที่ Nest มีให้อ่านกฎจาก DTO ได้ (ชื่ออยู่ใน แนวทาง)</>,
        ]}
      />

      <Code
        id="31-006"
        section={T1}
        phase="parts"
        title={<>pipe รู้จัก DTO จาก type ของ parameter</>}
        body={<>handler ประกาศ <C>body: AddDto</C> — pipe อ่านคลาสนี้แล้วตรวจตามกฎในนั้น</>}
        snippet="server"
        lines={[[27, 30]]}
        highlight={[[28, 28]]}
      />

      <Example
        id="31-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: บวก 1 กับ 2 ได้ 3</>}
        body={<><C>AddDto</C> (บท 30) บอกว่า <C>a</C> กับ <C>b</C> ต้องเป็นตัวเลข — check ส่ง 1 กับ 2 แล้วได้ผลจริง</>}
        snippet="server"
        lines={[[13, 19]]}
      />

      <Error
        id="31-008"
        section={T1}
        phase="watchout"
        title={<>parameter ไม่ได้พิมพ์เป็นคลาส: ด่านไม่ตรวจ</>}
        symptom={<>ข้อมูลผิดผ่านถึง handler — ได้ <C>'x1'</C></>}
        cause={<><C>body: {"{ a: number; b: number }"}</C> เป็น type ไม่ใช่คลาส</>}
        fix={<>พิมพ์เป็น <C>body: AddDto</C></>}
        visual={<Checkpoint mode="untyped" />}
      />

      <Steps
        id="31-009"
        section="Closing"
        title={<>ลงมือทำบท 31</>}
        items={[
          <>เปิด <C>lessons/31-validation-pipe/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วใส่ decorator</>,
          <><C>AddDto</C> กับ handler ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 31</C></>,
        ]}
      />

      <Output id="31-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="31-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="31-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>pipe ตรวจ body ก่อนถึง handler</>,
          <><C>@UsePipes</C> ติดด่านให้ gateway</>,
          <>ด่านรู้จัก DTO จาก type ของ parameter</>,
          <>บท 32: กฎที่ decorator ตรวจไม่ได้</>,
        ]}
        visual={<Checkpoint />}
      />

      <Sources
        id="31-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/pipes">NestJS: Pipes (WebSockets)</A>,
          <A href="https://docs.nestjs.com/techniques/validation">NestJS: Validation</A>,
          <A href="https://github.com/typestack/class-validator">class-validator</A>,
        ]}
      />
    </Deck>
  );
}
