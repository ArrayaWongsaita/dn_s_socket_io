import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { FirstRequest, Layers } from '../visuals/part-09';
import { listings, meta, outputs } from './part-09.data';

const T1 = 'Socket.IO คือชั้นที่อยู่บน WebSocket';
const T2 = 'เริ่มต้นด้วย HTTP: /socket.io/';

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="9-001"
        section="Opening"
        title={<>Socket.IO คืออะไร</>}
        body={<>บท 08 ต่อสาย WebSocket เองแล้ว · บทนี้ขึ้นไปดูชั้นที่วางทับไว้</>}
      />

      <Objectives
        id="9-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า Socket.IO วางทับ <B>WebSocket</B> ตรงไหน</>,
          <>อธิบายได้ว่า <B>Engine.IO</B> เริ่มด้วย polling ก่อน</>,
          <>ยิง <C>/socket.io/</C> ด้วย <C>fetch</C> แล้วอ่านคำตอบแรกได้</>,
        ]}
      />

      <Topic id="9-003" section={T1} title={<>{T1}</>} body={<>Socket.IO ไม่ใช่ WebSocket แต่เป็นชั้นที่วางทับไว้</>} visual={<Layers />} />

      <Explain
        id="9-004"
        section={T1}
        phase="know"
        title={<>Socket.IO ให้ชื่อ event แทนข้อความดิบ</>}
        body={<>เราเรียกกันด้วย <B>ชื่อ event</B> ไม่ต้องประกอบ JSON เอง · <B>ack</B> และ <B>reconnect</B> ก็มาจากชั้นนี้</>}
        visual={<Layers highlight="socketio" />}
      />

      <Explain
        id="9-005"
        section={T1}
        phase="know"
        title={<>Engine.IO คือชั้นที่เลือกพาหนะให้</>}
        body={<>ค่าเริ่มต้น: ส่ง HTTP request แบบ <B>polling</B> ก่อน แล้วค่อยเปลี่ยนเป็น WebSocket เมื่อทั้งสองฝั่งพร้อม</>}
        visual={<Layers highlight="engineio" />}
      />

      <Topic id="9-006" section={T2} title={<>{T2}</>} body={<>ก่อนจะส่ง event กันได้ client ต้องขอ session ทาง HTTP ก่อน</>} visual={<FirstRequest />} />

      <Explain
        id="9-007"
        section={T2}
        phase="know"
        title={<>request แรกได้ sid กลับมา</>}
        body={<>client ยิง request ไปที่ <C>/socket.io/</C> ครั้งเดียว server ตอบ <C>{'0{'}</C> พร้อม sid แล้วจึงเปลี่ยนเป็น WebSocket</>}
        visual={<FirstRequest focus="reply" />}
      />

      <Anatomy
        id="9-008"
        section={T2}
        phase="parts"
        title={<>ที่อยู่ที่ต้องยิงไป มี 4 ส่วน</>}
        body={<>แยกที่อยู่ของ request แรกออกเป็นส่วน ๆ</>}
        pieces={[
          { text: '…', n: 1 },
          { text: '/socket.io/', n: 2 },
          { text: '?EIO=4', n: 3 },
          { text: '&transport=polling', n: 4 },
        ]}
        items={[
          <>ที่อยู่ของ server</>,
          <>path ที่ Socket.IO จองไว้</>,
          <>เวอร์ชันของ Engine.IO: 4</>,
          <>พาหนะ: polling คือ HTTP</>,
        ]}
      />

      <Example
        id="9-009"
        section={T2}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: peekUnknown</>}
        body={<>ตัวนี้ใส่ sid ที่ server ไม่รู้จักไปด้วย จึงได้คำตอบกลับมาว่าไม่รู้จัก session นี้</>}
        snippet="example"
        lines={[[22, 26]]}
        highlight={[[24, 24]]}
      />

      <Error
        id="9-010"
        section={T2}
        phase="watchout"
        title={<>new WebSocket() ต่อ Socket.IO ไม่ได้</>}
        symptom={<>ต่อไม่ติด หรือได้แต่ packet ที่อ่านไม่ออก</>}
        cause={<>ทุก packet ถูกห่อด้วย Engine.IO ก่อน</>}
        fix={<>ใช้ client ของ Socket.IO แทน WebSocket ดิบ</>}
      />

      <Steps
        id="9-011"
        section="Closing"
        title={<>ลงมือทำบท 09</>}
        items={[
          <>เปิด <C>lessons/09-what-is-socketio/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนคำตอบ</>,
          <><C>server.ts</C> กับ check ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 09</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 09</>,
        ]}
      />

      <Output id="9-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="9-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="9-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>Socket.IO = ชั้นที่วางทับ WebSocket</>,
          <>Engine.IO: polling ก่อน แล้ว upgrade</>,
          <>คำตอบแรก <C>{'0{'}</C> เปิด session ให้คุยกัน</>,
          <>บท 10: เขียน gateway ฝั่ง server เอง</>,
        ]}
        visual={<Layers />}
      />

      <Sources
        id="9-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/how-it-works/">Socket.IO: How it works</A>,
          <A href="https://socket.io/docs/v4/engine-io-protocol/">Engine.IO protocol</A>,
          <A href="https://socket.io/docs/v4/client-options/#transports">Socket.IO client options: transports</A>,
        ]}
      />
    </Deck>
  );
}
