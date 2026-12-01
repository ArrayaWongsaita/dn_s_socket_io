import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { EventData, Wire } from '../visuals/part-04';
import { listings, meta, outputs } from './part-04.data';

const T1 = 'send: ส่งข้อความไปในสาย';
const T2 = 'onmessage: ฟังข้อความที่ server ส่งมา';

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="4-001" section="Opening" title={<>WebSocket: ส่งและรับข้อความ</>} body={<>บท 03 เปิดสายค้างไว้แล้ว · บทนี้พูดผ่านสายนั้น</>} />

      <Objectives
        id="4-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่งข้อความออกไปในสายด้วย <C>socket.send(text)</C></>,
          <>ตั้ง <C>socket.onmessage</C> ให้ได้ข้อความที่ server ส่งมา</>,
          <>อ่านตัวข้อความจาก <C>event.data</C></>,
        ]}
      />

      <Topic id="4-003" section={T1} title={<>{T1}</>} body={<>สายเปิดค้างอยู่แล้ว ต่อไปคือวางข้อความลงไป</>} visual={<Wire />} />

      <Explain
        id="4-004"
        section={T1}
        phase="know"
        title={<>send: วางข้อความลงในสาย</>}
        body={<>ไม่ต้องขออะไรก่อน สายเปิดค้างอยู่จึงส่งได้ทันที: <C>socket.send(text)</C> ข้อความวิ่งไปถึง server ทั้งก้อน ไม่ต้องรอคำตอบ</>}
        visual={<Wire focus="out" />}
      />

      <Anatomy
        id="4-005"
        section={T1}
        phase="parts"
        title={<>socket.send(text): ส่งออกไปในสาย</>}
        body={<>ใช้ได้เมื่อสายเปิดแล้วเท่านั้น</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.send', n: 2 },
          { text: '(' },
          { text: 'text', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>สายที่เปิดอยู่ (ตัวเดิม)</>,
          <>ส่งทันที ไม่รอคำตอบ</>,
          <>ข้อความที่จะส่ง เป็น string</>,
        ]}
      />

      <Example
        id="4-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: send</>}
        body={<>store ส่งต่อข้อความให้ socket ที่เก็บไว้ — server เป็น echo จึงได้ของเดิมกลับมา</>}
        snippet="example"
        lines={[[43, 44]]}
        highlight={[[44, 44]]}
      />

      <Topic id="4-007" section={T2} title={<>{T2}</>} body={<>server ไม่ต้องรอให้ใครถามก่อน</>} visual={<Wire />} />

      <Explain
        id="4-008"
        section={T2}
        phase="know"
        title={<>server ส่งมาเองได้ ไม่ต้องถาม</>}
        body={<>บท 01 server ตอบได้เมื่อถูกถาม · บทนี้สายเปิดค้างไว้ server จึงส่งมาเมื่อไหร่ก็ได้ · echo: ได้อะไรก็ส่งเดิมกลับมา</>}
        visual={<Wire focus="in" />}
      />

      <Anatomy
        id="4-009"
        section={T2}
        phase="parts"
        title={<>onmessage: ฟังก์ชันที่ browser เรียกให้</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.onmessage', n: 2 },
          { text: ' = ' },
          { text: '(event)', n: 3 },
          { text: ' => ' },
          { text: '{ … event.data … }', n: 4 },
        ]}
        items={[
          <>สายที่เปิดอยู่</>,
          <>ฟังทุกข้อความที่เข้ามา</>,
          <><C>event</C> คือทั้งก้อน ข้อความอยู่ที่ <C>event.data</C></>,
          <>ที่เหลือคือสิ่งที่ทำกับข้อความนั้น</>,
        ]}
      />

      <Error
        id="4-010"
        section={T2}
        phase="watchout"
        title={<>ใช้ event แทน event.data</>}
        symptom={<>messages ได้ <C>[object MessageEvent]</C></>}
        cause={<><C>event</C> คือทั้งก้อน ข้อความอยู่ที่ <C>event.data</C></>}
        fix={<>ห่อ <C>event.data</C> ด้วย <C>String(…)</C></>}
        visual={<EventData />}
      />

      <Steps
        id="4-011"
        section="Closing"
        title={<>ลงมือทำบท 04</>}
        items={[
          <>เปิด <C>lessons/04-ws-send/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <><C>send</C> กับ <C>close</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 04</C></>,
          <><C>pnpm dev</C> แล้วเปิด <C>/lessons/04-ws-send</C></>,
        ]}
      />

      <Output id="4-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="4-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="4-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>send(text)</C> ส่งข้อความออกไปในสายที่เปิดแล้ว</>,
          <><C>onmessage</C> ถูกเรียกทุกครั้งที่ข้อความมา อ่านที่ <C>event.data</C></>,
          <>บท 05: เขียน echo server เอง</>,
        ]}
        visual={<Wire />}
      />

      <Sources
        id="4-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN: WebSocket.send</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/message_event">MDN: message event</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/MessageEvent/data">MDN: MessageEvent.data</A>,
        ]}
      />
    </Deck>
  );
}
