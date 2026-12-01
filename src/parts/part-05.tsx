import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { BufferText, Listen, Sockets } from '../visuals/part-05';
import { listings, meta, outputs } from './part-05.data';

const T1 = 'new WebSocketServer: เปิด server ที่รอคนต่อ';
const T2 = "on('connection'): รับแต่ละสาย";

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="5-001" section="Opening" title={<>WebSocket ฝั่ง server: echo</>} body={<>บท 04 ส่ง-รับจากฝั่ง browser · บทนี้สลับข้าง: เขียน server เอง</>} />

      <Objectives
        id="5-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เปิด server ที่รอต่อด้วย <C>new WebSocketServer</C></>,
          <><C>on('connection')</C> ทำงานทุกครั้งที่มีคนต่อเข้ามา</>,
          <>ตอบกลับได้: ฟัง <C>'message'</C> แล้ว <C>send</C> กลับ</>,
        ]}
      />

      <Topic id="5-003" section={T1} title={<>{T1}</>} body={<>ฝั่งที่รอรับสาย ต้องมีพอร์ตเปิดค้างไว้ก่อน</>} visual={<Listen />} />

      <Explain
        id="5-004"
        section={T1}
        phase="know"
        title={<>server เปิดพอร์ตค้างไว้ก่อนมีใครมา</>}
        body={<><B>ไม่ต้องรอให้ใครถามก่อน</B> เปิดแล้ว server ก็รออยู่ตรงนั้น ใครต่อเข้ามาก็รับทันที</>}
        visual={<Listen focus="open" />}
      />

      <Anatomy
        id="5-005"
        section={T1}
        phase="parts"
        title={<>เปิด server ขึ้นมาที่พอร์ตหนึ่ง</>}
        body={<>ได้ตัว server กลับมาทันที (ชื่อ wss) แล้วมันเปิดพอร์ตให้เอง</>}
        pieces={[{ text: 'const wss = ' }, { text: 'new WebSocketServer', n: 1 }, { text: '(' }, { text: '{ port }', n: 2 }, { text: ')' }]}
        items={[<>สร้าง server ในโปรแกรมของเรา</>, <>พอร์ตที่จะเปิดรอ — บทนี้คือ 3105</>]}
      />

      <Example
        id="5-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: เปิด server</>}
        body={<>ฟังก์ชัน <C>startEchoServer</C> เปิด server แล้วคืนตอนพร้อม — client จึงต่อได้</>}
        snippet="example"
        lines={[[14, 16]]}
        highlight={[[16, 16]]}
      />

      <Topic id="5-007" section={T2} title={<>{T2}</>} body={<>มีคนต่อเข้ามากี่คน ก็ได้ socket ของคนนั้นหนึ่งตัว · echo: ตอบด้วยข้อความเดิม</>} visual={<Sockets />} />

      <Explain
        id="5-008"
        section={T2}
        phase="know"
        title={<>ต่อ 3 คน ได้ 3 socket แยกกัน</>}
        body={<>socket ของคนหนึ่งเป็น<B>ของคนนั้นคนเดียว</B> ตอบกลับจึงไปถึงคนเดียว ไม่ถึงคนอื่น</>}
        visual={<Sockets highlight={2} />}
      />

      <Anatomy
        id="5-009"
        section={T2}
        phase="parts"
        title={<>on('connection'): เรียกทุกครั้งที่ต่อ</>}
        pieces={[
          { text: 'wss', n: 1 },
          { text: ".on('connection', ", n: 2 },
          { text: '(socket)', n: 3 },
          { text: ' => ' },
          { text: '{ … }', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>server ที่เปิดรอ</>,
          <>{'ชื่อเหตุการณ์ "มีคนต่อเข้ามา"'}</>,
          <>socket ของคนนั้น — คนละตัวทุกครั้ง</>,
          <>ข้างใน: ฟัง <C>'message'</C> แล้ว <C>send</C> กลับ</>,
        ]}
      />

      <Error
        id="5-010"
        section={T2}
        phase="watchout"
        title={<>data จาก 'message' เป็น Buffer</>}
        symptom={<>client เห็น <C>[object Blob]</C> ไม่ใช่ข้อความ</>}
        cause={<><C>'message'</C> ให้ <C>data</C> มาเป็น Buffer</>}
        fix={<>ห่อด้วย <C>String(data)</C> ก่อนส่งกลับ</>}
        visual={<BufferText />}
      />

      <Steps
        id="5-011"
        section="Closing"
        title={<>ลงมือทำบท 05</>}
        items={[
          <>เปิด <C>lessons/05-ws-server/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <><C>startEchoServer</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 05</C></>,
          <><C>pnpm dev</C> แล้วเปิด <C>/lessons/05-ws-server</C></>,
        ]}
      />

      <Output id="5-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="5-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="5-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>{'new WebSocketServer({ port })'}</C> เปิด server ที่รอสาย</>,
          <><C>on('connection')</C> ได้ socket ของคนที่ต่อเข้ามา</>,
          <>บท 06: ข้อความในสายเป็นแค่ string</>,
        ]}
        visual={<Sockets />}
      />

      <Sources
        id="5-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/websockets/ws">ws: WebSocket client &amp; server for Node.js</A>,
          <A href="https://github.com/websockets/ws/blob/master/doc/ws.md#class-websocketserver">ws docs: WebSocketServer</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API">MDN: The WebSockets API</A>,
        ]}
      />
    </Deck>
  );
}
