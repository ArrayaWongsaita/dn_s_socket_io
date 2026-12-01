import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { EmitRoute, NameMismatch } from '../visuals/part-23';
import { listings, meta, outputs } from './part-23.data';

const T1 = 'socket.emit: ส่ง event หา server';

export default function Part23() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="23-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>client ส่ง event ไปให้ server เองได้แล้ว — ส่งแล้วไปต่อ ไม่ต้องรอคำตอบ</>}
      />

      <Objectives
        id="23-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ใช้ <C>socket.emit(event, data)</C> ส่ง event จาก client</>,
          <>ชื่อ event ต้องตรงกับ handler ฝั่ง server</>,
          <><C>emit</C> ส่งแล้วไปต่อ ไม่รอคำตอบ (บท 28 มีตัวรอคำตอบ)</>,
        ]}
      />

      <Topic id="23-003" section={T1} title={<>{T1}</>} body={<>client เริ่มส่งเองได้ — ทางเดียว ไม่รอคำตอบ</>} visual={<EmitRoute />} />

      <Explain
        id="23-004"
        section={T1}
        phase="know"
        title={<>emit: ส่ง event กับ data ไปให้ server</>}
        body={<>client เรียก <C>socket.emit</C> พร้อมชื่อ event กับข้อมูล ไปถึง method ฝั่ง server ที่ติดชื่อนั้น — ชื่อต้องตรงกัน</>}
        visual={<EmitRoute focus="send" />}
      />

      <Explain
        id="23-005"
        section={T1}
        phase="know"
        title={<>ส่งแล้วไปต่อ ไม่รอคำตอบ</>}
        body={<><C>emit</C> ไม่คืนคำตอบให้รอ หลังส่งแล้วบรรทัดถัดไปทำงานต่อทันที — บท 28 จะมีตัวที่รอคำตอบ</>}
        visual={<EmitRoute focus="noReply" />}
      />

      <Anatomy
        id="23-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ socket.emit</>}
        pieces={[
          { text: 'socket.emit(' },
          { text: "'eventName',", n: 1 },
          { text: ' ' },
          { text: 'data', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ต้องตรงกับ <C>@SubscribeMessage</C> ฝั่ง server</>,
          <><C>data</C>: ข้อมูลที่จะส่ง — ไม่ส่งก็ได้</>,
        ]}
        body={<>เรียกบน socket ที่ต่อแล้ว — ส่งแล้วไปต่อ</>}
      />

      <Example
        id="23-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: emit ตอนต่อติด</>}
        body={<>เมื่อต่อติด ตัวอย่าง emit <C>note:send</C> พร้อม <C>'ต่อแล้ว'</C> — check เรียก <C>load</C> ที่ให้มาแล้ว · <C>emitWithAck</C> บท 28</>}
        snippet="example"
        lines={[[27, 27], [31, 31]]}
        highlight={[[27, 27]]}
      />

      <Error
        id="23-008"
        section={T1}
        phase="watchout"
        title={<>ชื่อ event ไม่ตรง ไม่มีใครรับ</>}
        symptom={<>กดส่งแล้ว server เงียบ ไม่มีอะไรเกิดขึ้น</>}
        cause={<>client ส่ง <C>note:snd</C> แต่ handler ประกาศ <C>note:send</C></>}
        fix={<>แก้ชื่อให้ตรงกันทุกตัวอักษร</>}
        visual={<NameMismatch />}
      />

      <Steps
        id="23-009"
        section="Closing"
        title={<>ลงมือทำบท 23</>}
        items={[
          <>เปิด <C>lessons/23-emit/client.ts</C></>,
          <>ใต้ 👉 ใน <C>send()</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>server.ts</C> กับ <C>connect</C> ตัวอย่างให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 23</C></>,
        ]}
      />

      <Output id="23-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="23-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="23-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>emit</C> ส่ง event กับ data ไป server แล้วไปต่อ ไม่รอคำตอบ</>,
          <>ชื่อ event ต้องตรงกับ handler ทุกตัวอักษร</>,
          <>บท 24: <C>@MessageBody</C> แกะ data ที่ส่งมา</>,
        ]}
        visual={<EmitRoute />}
      />

      <Sources
        id="23-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO: Emitting events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
