import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { States } from '../visuals/part-03';
import { Fanout } from '../visuals/part-07';
import { listings, meta, outputs } from './part-07.data';

const T1 = 'ส่งหาทุกคนต้องวนลูปเอง';
const T2 = 'readyState: ส่งได้เฉพาะสายที่เปิด';

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="7-001" section="Opening" title={<>ส่งหาทุกคนด้วยการวนลูปเอง</>} body={<>บท 06 ส่ง JSON ผ่านสาย · บทนี้ให้ทุกสายได้ข้อความเดียวกัน</>} />

      <Objectives
        id="7-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>wss.clients</C> คือชุดของสายที่ต่ออยู่</>,
          <>วนส่งทีละสายด้วย <C>wss.clients.forEach</C></>,
          <>เช็ก <C>readyState</C> ก่อนส่ง เพื่อข้ามสายที่ปิดแล้ว</>,
        ]}
      />

      <Topic id="7-003" section={T1} title={<>{T1}</>} body={<>ทุกสายที่ต่ออยู่รวมอยู่ในชุดเดียว server จึงวนส่งหาทุกคนได้</>} visual={<Fanout />} />

      <Explain
        id="7-004"
        section={T1}
        phase="know"
        title={<>บท 06 ตอบกลับได้คนเดียว</>}
        body={<><C>socket.send</C> ส่งถึงคนส่งเท่านั้น A ได้ B กับ C ไม่มีอะไร เพื่อให้ทุกคนได้ ต้องส่งทีละสาย</>}
        visual={<Fanout mode="reply" />}
      />

      <Anatomy
        id="7-005"
        section={T1}
        phase="parts"
        title={<>wss.clients.forEach: วนทุกสาย</>}
        body={<>วนทีละ socket ที่อยู่ในชุด</>}
        pieces={[
          { text: 'wss', n: 1 },
          { text: '.clients', n: 2 },
          { text: '.forEach(' },
          { text: 'client', n: 3 },
          { text: ' => { ' },
          { text: '…', n: 4 },
          { text: ' })' },
        ]}
        items={[
          <>server ที่เปิดพอร์ตอยู่</>,
          <>ชุดของ socket ที่ต่ออยู่</>,
          <>ตัวแปรของแต่ละสายในลูป</>,
          <>ข้างในคือสิ่งที่ทำกับแต่ละสาย</>,
        ]}
      />

      <Example
        id="7-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: นับสายที่ยังเปิด</>}
        body={<>ใน <C>server.ts</C> เอา <C>wss.clients</C> มากรองด้วย <C>readyState</C> แล้วนับ</>}
        notice={<>[...wss.clients] แปลง Set เป็น array ก่อนนับ</>}
        snippet="example"
        lines={[[21, 21]]}
      />

      <Topic id="7-007" section={T2} title={<>{T2}</>} body={<>สายในชุดไม่ได้เปิดอยู่ทุกสาย readyState บอกว่าสายนี้ส่งได้ไหม</>} visual={<States current={[1]} />} />

      <Explain
        id="7-008"
        section={T2}
        phase="know"
        title={<>สายที่ปิดไปแล้วยังค้างในชุด</>}
        body={<>C ปิดไปแล้ว แต่ socket ของ C ยังค้างใน <C>wss.clients</C> ด้วย <C>readyState 3</C> ส่งไปจะ throw ทั้งที่ A กับ B ได้ข้อความแล้ว</>}
        visual={<Fanout states closed />}
      />

      <Anatomy
        id="7-009"
        section={T2}
        phase="parts"
        title={<>ส่งได้เฉพาะสายที่ readyState เป็น OPEN</>}
        body={<>เช็กก่อนส่ง: สายที่ปิดไปแล้วจะถูกข้าม</>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.readyState', n: 2 },
          { text: ' === ' },
          { text: 'WebSocket.OPEN', n: 3 },
        ]}
        items={[<>socket ของสายนั้น</>, <>เลข 0-3 บอกสถานะของสาย</>, <>ค่าคงที่ 1 = เปิดอยู่</>]}
      />

      <Error
        id="7-010"
        section={T2}
        phase="watchout"
        title={<>ส่งไปหาสายที่ปิดแล้ว throw</>}
        symptom={<>A กับ B ได้ข้อความแล้ว แต่ลูปพังที่ C</>}
        cause={<>ลูปส่งไปหาทุกตัวในชุด ทั้งที่ C ปิดแล้ว</>}
        fix={<>เช็ก <C>readyState === WebSocket.OPEN</C> ก่อน send</>}
        visual={<Fanout states closed sendToClosed />}
      />

      <Steps
        id="7-011"
        section="Closing"
        title={<>ลงมือทำบท 07</>}
        items={[
          <>เปิด <C>lessons/07-ws-broadcast/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนลูป</>,
          <><C>client.ts</C> ให้มาแล้ว ไม่ต้องแก้</>,
          <>รัน <C>pnpm chapter 07</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 07</>,
        ]}
      />

      <Output id="7-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="7-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="7-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>wss.clients</C> = ชุดของทุกสายที่ต่ออยู่</>,
          <>วนแล้ว send ทีละสาย = ส่งหาทุกคน</>,
          <>ส่งเฉพาะสายที่ <C>readyState</C> เป็น OPEN</>,
          <>บท 08: สายหลุดแล้วไม่กลับมาเอง</>,
        ]}
        visual={<Fanout />}
      />

      <Sources
        id="7-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState">MDN: WebSocket.readyState</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN: WebSocket.send()</A>,
          <A href="https://github.com/websockets/ws/blob/master/doc/ws.md">ws: WebSocketServer (clients)</A>,
        ]}
      />
    </Deck>
  );
}
