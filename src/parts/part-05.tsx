import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Echo } from '../visuals/part-05';
import { listings, meta, outputs } from './part-05.data';

const T1 = 'WebSocketServer: รอรับสายแล้วตอบกลับ';

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="5-001" section="Opening" title={<>WebSocket ฝั่ง server: echo</>} body={<>จบบทนี้: เขียน server เองให้รับสาย แล้วตอบข้อความเดิมกลับไป</>} />

      <Explain
        id="5-002"
        section="Opening"
        title={<>บท 04 จบที่ server ที่ตอบ echo</>}
        body={<>บทที่แล้วเราส่ง "สวัสดี" ไปในสายแล้วได้ของเดิมกลับมา server ตัวนั้นเขียนไว้ให้ บทนี้เราสลับข้างมาเขียนมันเอง</>}
        visual={<Echo step="known" />}
      />

      <Explain
        id="5-003"
        section={T1}
        phase="know"
        title={<>server เปิดพอร์ตค้างไว้แล้วรอ</>}
        body={<>ไม่ต้องรอให้ใครถามก่อน: <C>WebSocketServer</C> เปิดพอร์ต 3105 ไว้ตั้งแต่แอปเริ่ม ใครต่อเข้ามาก็รับทันที</>}
        visual={<Echo step="port" />}
      />

      <Explain
        id="5-004"
        section={T1}
        phase="know"
        title={<>ต่อหนึ่งครั้ง ได้ socket หนึ่งตัว</>}
        body={<>พอมีคนต่อเข้ามา server ได้ <C>socket</C> ของสายนั้นมาหนึ่งตัว <B>หนึ่ง socket คือหนึ่งสาย</B> ไม่ปนกัน</>}
        visual={<Echo step="connect" highlight="socket" />}
      />

      <Explain
        id="5-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ echo server</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: เปิด server, รับสายแต่ละสาย, ฟังข้อความ, แล้วตอบกลับ</>}
        visual={<Echo step="numbered" />}
      />

      <Anatomy
        id="5-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 new WebSocketServer</>}
        pieces={[{ text: 'const wss = ' }, { text: 'new WebSocketServer', n: 1 }, { text: '(' }, { text: '{ port }', n: 2 }, { text: ')' }]}
        items={[<>สร้าง server ในโปรแกรมของเรา</>, <>พอร์ตที่จะเปิดรอ — บทนี้ 3105</>]}
      />

      <Anatomy
        id="5-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 on('connection') รับแต่ละสาย</>}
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
          <>ชื่อเหตุการณ์ "มีคนต่อเข้ามา"</>,
          <>socket ของสายนั้น — คนละตัวทุกครั้ง</>,
          <>ข้างในคือสิ่งที่ทำกับสายนั้น</>,
        ]}
      />

      <Explain
        id="5-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ฟัง 'message' ที่ socket</>}
        body={<>ข้อความที่ client ส่งมาถึงที่ socket ตัวนั้น ฝั่ง client ใช้ <C>onmessage</C> ฝั่ง server เขียน <C>{"on('message', (data) => …)"}</C></>}
        visual={<Echo step="echo" highlight="message" />}
      />

      <Explain
        id="5-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 socket.send ตอบในสายเดิม</>}
        body={<>ตอบกลับได้ทุกครั้งที่ข้อความมา ออกไปในสายเดิม ถึงคนที่ส่งมาเท่านั้น สายอื่นไม่ได้ยิน</>}
        visual={<Echo step="echo" highlight="reply" />}
      />

      <Example
        id="5-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: startEchoServer</>}
        body={<>ฟังก์ชันที่ให้มาเปิด server ที่พอร์ตที่รับมา (<C>{'{ port }'}</C>) แล้วคืนตอนพร้อม (ฟัง <C>'listening'</C>) client จึงต่อได้</>}
        snippet="example"
        lines={[[14, 16], [23, 26]]}
        highlight={[[16, 16]]}
      />

      <Explain
        id="5-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไป โค้ดไม่พังและไม่ throw บางข้อไม่มีอะไรเกิดขึ้นเลย อ่านทีละข้อตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="5-012"
        section={T1}
        phase="watchout"
        title={<>ฟัง 'message' ที่ wss แทน socket</>}
        symptom={<>client ส่งไปแล้วเงียบ ไม่มี error</>}
        cause={<><C>'message'</C> มาจาก socket ของแต่ละสาย</>}
        fix={<>ฟัง <C>'message'</C> ที่ socket ที่ <C>on('connection')</C> ให้มา</>}
        visual={<Echo step="connect" wrong="atwss" />}
      />

      <Error
        id="5-013"
        section={T1}
        phase="watchout"
        title={<>ส่ง Buffer กลับไปตรงๆ</>}
        symptom={<>client ได้ <C>[object Blob]</C> ไม่ใช่ข้อความ</>}
        cause={<><C>data</C> จาก <C>'message'</C> เป็น Buffer ส่งกลับจึงเป็น binary</>}
        fix={<>แปลง Buffer เป็น string ด้วย <C>String(…)</C> ก่อนส่ง</>}
        visual={<Echo step="echo" wrong="buffer" />}
      />

      <Summary
        id="5-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>WebSocketServer</C> เปิดพอร์ตรอสาย</>,
          <><C>on('connection')</C> ได้ socket, <C>send</C> ตอบกลับ</>,
          <>บท 06: ข้อความในสายเป็นแค่ string</>,
          <>แบบฝึก: <C>lessons/05-ws-server</C></>,
        ]}
        visual={<Echo step="echo" />}
      />

      <Sources
        id="5-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/websockets/ws/blob/master/doc/ws.md">ws: a Node.js WebSocket library — API reference: Class WebSocketServer, event "connection", event "message", websocket.send (GitHub)</A>,
          <A href="https://github.com/websockets/ws">ws: a Node.js WebSocket library — README, the server example (GitHub)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_servers">MDN Web Docs: Writing WebSocket servers</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/binaryType">MDN Web Docs: WebSocket.binaryType</A>,
        ]}
      />
    </Deck>
  );
}
