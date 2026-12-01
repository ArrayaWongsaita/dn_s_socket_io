import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Gates } from '../visuals/part-32';
import { listings, meta, outputs } from './part-32.data';

const T1 = 'WsException: กฎที่ schema กลางตรวจไม่ได้';

export default function Part32() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="32-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>การหารด้วยศูนย์ที่ schema ของ add กับ div ใช้ร่วมกัน ตรวจให้ไม่ได้</>}
      />

      <Objectives
        id="32-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>schema ตรวจรูปร่างของข้อมูล ไม่ใช่กฎของงานแต่ละอย่าง</>,
          <>ใช้ <C>throw new WsException</C> เมื่อผิดกฎ</>,
          <>รู้ว่า client ได้ event <C>exception</C> แทน ack (บท 33)</>,
        ]}
      />

      <Topic
        id="32-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ข้อมูลผ่าน schema ได้ แต่ผิดกฎของงาน — handler ต้องบอกเอง</>}
        visual={<Gates />}
      />

      <Explain
        id="32-004"
        section={T1}
        phase="know"
        title={<>0 ก็เป็นตัวเลข จึงผ่านด่านแรกไปได้</>}
        body={<>
          schema กลางบอกแค่ว่า <C>b</C> เป็นตัวเลข: 0 จึงผ่านมาถึง handler (<C>add</C> ก็ใช้ <C>b = 0</C> ได้) — แต่ <C>div</C> หารด้วย 0 ไม่ได้
        </>}
        visual={<Gates mode="blind" />}
      />

      <Anatomy
        id="32-005"
        section={T1}
        phase="parts"
        title={<>รูปแบบทั่วไปของ WsException</>}
        body={<>ข้อความที่เขียนเอง = ข้อความที่ client เห็น</>}
        pieces={[
          { text: 'throw' },
          { text: ' ' },
          { text: 'new WsException', n: 1 },
          { text: '(' },
          { text: "'ข้อความ'", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>exception ที่ Nest รู้จัก จึงส่งถึง client ได้</>,
          <>ข้อความของเรา — เขียนว่าผิดตรงไหน</>,
        ]}
      />

      <Explain
        id="32-006"
        section={T1}
        phase="parts"
        title={<>throw หยุด handler ทันที ไม่มี ack</>}
        body={<>
          ไม่ถึง <C>return</C> — client ไม่ได้ ack แต่ได้ event <C>exception</C> พร้อมข้อความ (บท 33 ฝั่ง client)
        </>}
        visual={<Gates mode="throw" />}
      />

      <Example
        id="32-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่าง: หาร 6 ด้วย 3 ได้ 2</>}
        body={<>ใน <C>server.ts</C>: handler คืน <C>a / b</C> แล้ว Nest ส่งค่านั้นกลับเป็น ack</>}
        snippet="example"
        lines={[[25, 26], [31, 31]]}
        highlight={[[31, 31]]}
      />

      <Error
        id="32-008"
        section={T1}
        phase="watchout"
        title={<>throw new Error: ข้อความของเราหาย</>}
        symptom={<>client ได้แค่ <B>Internal server error</B></>}
        cause={<>Nest ส่งข้อความให้เฉพาะ <C>WsException</C></>}
        fix={<>ใช้ <C>throw new WsException('...')</C> แทน</>}
        visual={<Gates mode="error" />}
      />

      <Steps
        id="32-009"
        section="Closing"
        title={<>ลงมือทำบท 32</>}
        items={[
          <>เปิด <C>lessons/32-ws-exception/server.ts</C></>,
          <>ใต้ 👉 ใน <C>div()</C> ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <><C>AddSchema</C> กับ <C>add()</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 32</C></>,
        ]}
      />

      <Output id="32-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="32-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="32-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>schema ตรวจรูปร่างให้ ไม่ได้ตรวจกฎของงานแต่ละอย่าง</>,
          <>handler ตรวจเองแล้ว <C>throw</C> <C>WsException</C></>,
          <>client ได้ <C>exception</C> · บท 33 รอทั้ง ack และ exception</>,
        ]}
        visual={<Gates mode="ok" />}
      />

      <Sources
        id="32-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/exception-filters">NestJS: Exception filters (WebSockets)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
