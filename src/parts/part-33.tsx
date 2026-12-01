import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AckOrError } from '../visuals/part-33';
import { listings, meta, outputs } from './part-33.data';

const T1 = 'exception: รับ error จาก server';

export default function Part33() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="33-001"
        section="Opening"
        title={<>client รอทั้ง ack และ error</>}
        body={<>ถามด้วย <C>emitWithAck</C> แล้วรับให้ครบทั้งคำตอบและข้อความผิดพลาด</>}
      />

      <Objectives
        id="33-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าทำไม handler ที่ throw จึงไม่มี ack</>,
          <>ฟัง event <C>exception</C> ด้วย <C>socket.on</C></>,
          <>อ่านข้อความผิดพลาดจาก <C>data.message</C></>,
        ]}
      />

      <Topic
        id="33-003"
        section={T1}
        title={<>{T1}</>}
        body={<>handler เดียวตอบได้สองแบบ — คำตอบมาทาง ack, error มาอีกทาง</>}
        visual={<AckOrError />}
      />

      <Explain
        id="33-004"
        section={T1}
        phase="know"
        title={<>handler เดียว ตอบได้สองแบบ</>}
        body={<>return → ack กลับมาเป็นค่า · throw → ไม่มี ack แต่ Nest ส่ง event <C>exception</C> มาแทน</>}
        visual={<AckOrError mode="throw" />}
      />

      <Code
        id="33-005"
        section={T1}
        phase="parts"
        title={<>ฝั่ง server ให้มาแล้ว: ตอบหรือโยน</>}
        body={<>handler ของบท 32: <C>b</C> เป็น 0 โยน <C>WsException</C> — ปกติ return คำตอบ</>}
        snippet="server"
        lines={[[20, 24]]}
        highlight={[[22, 22]]}
      />

      <Anatomy
        id="33-006"
        section={T1}
        phase="parts"
        title={<>socket.on('exception'): ฟัง error</>}
        body={<>วางใน <C>connect()</C> ตัวฟังค้างอยู่</>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'exception'", n: 1 },
          { text: ', ' },
          { text: '(data) => …', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่ Nest ส่งมาแทน ack</>,
          <>function รับข้อมูล — ข้อความอยู่ใน <C>data.message</C></>,
        ]}
      />

      <Example
        id="33-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: หาร 6 ด้วย 3 ได้ 2</>}
        body={<>ใน <C>client.ts</C>: <C>div()</C> รอ ack ไม่เกิน 500 ms — 6 ÷ 3 = 2 คำตอบกลับมาทาง ack</>}
        snippet="example"
        lines={[[35, 39]]}
        highlight={[[38, 38]]}
      />

      <Error
        id="33-008"
        section={T1}
        phase="watchout"
        title={<>catch ได้ timeout ไม่ใช่ข้อความ</>}
        symptom={<>div(1, 0): <C>error</C> ยังเป็น <C>'-'</C></>}
        cause={<>handler throw ไม่มี ack — ข้อความมาเป็น event <C>exception</C></>}
        fix={<>ฟัง <C>exception</C> แล้วอ่าน <C>data.message</C></>}
        visual={<AckOrError mode="nolisten" />}
      />

      <Steps
        id="33-009"
        section="Closing"
        title={<>ลงมือทำบท 33</>}
        items={[
          <>เปิด <C>lessons/33-ack-or-error/client.ts</C></>,
          <>ใต้ 👉 ใน <C>connect()</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>div()</C> กับ <C>server.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 33</C></>,
        ]}
      />

      <Output id="33-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="33-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="33-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>return → ack · throw → <C>exception</C></>,
          <>throw ไม่มี ack — ฟัง <C>exception</C> ไว้</>,
          <>ข้อความอยู่ใน <C>data.message</C></>,
          <>บท 34: server ส่งหาทุกคน</>,
        ]}
        visual={<AckOrError />}
      />

      <Sources
        id="33-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/exception-filters">NestJS: WebSockets exception filters</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
        ]}
      />
    </Deck>
  );
}
