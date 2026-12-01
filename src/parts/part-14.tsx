import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { TransportLine, UnderSocket } from '../visuals/part-14';
import { listings, meta, outputs } from './part-14.data';

const T1 = 'transport: สายที่ใช้จริง';

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="14-001"
        section="Opening"
        title={<>สายที่ใช้: polling แล้ว upgrade</>}
        body={<><C>io()</C> ต่อด้วย HTTP ก่อน แล้วค่อยเปลี่ยนเป็น WebSocket เอง</>}
      />

      <Objectives
        id="14-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าทำไมเริ่มด้วย <C>polling</C> ก่อน</>,
          <>อ่านชื่อสายจาก <C>socket.io.engine.transport.name</C></>,
          <>ฟัง <C>engine.once('upgrade')</C> เพื่อรู้ตอนเปลี่ยนสาย</>,
        ]}
      />

      <Topic
        id="14-003"
        section={T1}
        title={<>{T1}</>}
        body={<>Socket.IO ไม่ได้ใช้ WebSocket อย่างเดียว มีสายให้เลือก</>}
        visual={<TransportLine />}
      />

      <Explain
        id="14-004"
        section={T1}
        phase="know"
        title={<>เริ่มที่ polling: HTTP ที่มีทุกที่</>}
        body={<>สายแรกคือ <B>HTTP long-polling</B>: GET ค้างไว้รอของ แล้ว POST สั้น ๆ เพื่อส่ง — HTTP ที่มีอยู่ทุกที่</>}
        visual={<TransportLine focus="polling" />}
      />

      <Explain
        id="14-005"
        section={T1}
        phase="know"
        title={<>ชัวร์ก่อน เร็วทีหลัง: ค่อย upgrade</>}
        body={<>ถ้ารอ WebSocket ล้มก่อน อาจเงียบไปหลายวินาที · engine จึงเริ่มด้วย HTTP แล้วค่อย upgrade เมื่อทั้งสองฝั่งเปิดได้</>}
        visual={<TransportLine focus="upgrade" />}
      />

      <Explain
        id="14-006"
        section={T1}
        phase="parts"
        title={<>ใต้ socket มีชั้นของมันเอง</>}
        body={<>ทุกอย่างที่มองไม่เห็นจากโค้ดอยู่ในชั้นนี้ · engine คือชั้นที่รู้ว่าสายเปลี่ยนเมื่อไหร่</>}
        visual={<UnderSocket event="engine" />}
      />

      <Anatomy
        id="14-007"
        section={T1}
        phase="parts"
        title={<>ห้าชั้นจาก socket ถึงชื่อสาย</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.io', n: 2 },
          { text: '.engine', n: 3 },
          { text: '.transport', n: 4 },
          { text: '.name', n: 5 },
        ]}
        items={[
          <>socket ที่ <C>io()</C> ให้มา</>,
          <>manager — ตัวถือสายจริง</>,
          <>engine — เลือก transport</>,
          <>transport ที่ใช้อยู่</>,
          <>ชื่อสาย: <C>polling</C> / <C>websocket</C></>,
        ]}
      />

      <Anatomy
        id="14-008"
        section={T1}
        phase="parts"
        title={<>ฟังตอนเปลี่ยนสายจาก engine</>}
        pieces={[
          { text: 'engine', n: 1 },
          { text: '.once(', n: 2 },
          { text: "'upgrade',", n: 3 },
          { text: ' ' },
          { text: '(transport)', n: 4 },
          { text: ' => …)' },
        ]}
        items={[
          <>engine จาก <C>socket.io.engine</C></>,
          <><C>once</C> — ฟังครั้งเดียว (บท 13)</>,
          <>event ตอนเปลี่ยนสายสำเร็จ</>,
          <>transport ใหม่ — ชื่ออยู่ที่ <C>.name</C></>,
        ]}
      />

      <Example
        id="14-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ชื่อสายตอนเปิด</>}
        body={<>ฟัง <C>open</C> จาก manager แล้วจดชื่อสายที่ engine ใช้ตอนนั้น · ผลรันจริงด้านล่างคือค่าที่จดได้</>}
        snippet="example"
        lines={[[30, 32]]}
        highlight={[[32, 32]]}
      />

      <Error
        id="14-010"
        section={T1}
        phase="watchout"
        title={<>ฟัง upgrade ที่ socket จึงเงียบ</>}
        symptom={<>ข้อ 1 ไม่ผ่าน · <C>transports</C> มีชื่อเดียว</>}
        cause={<><C>'upgrade'</C> เป็น event ของ engine ไม่ใช่ของ socket</>}
        fix={<>ฟังที่ <C>socket.io.engine</C></>}
        visual={<UnderSocket event="socket" />}
      />

      <Steps
        id="14-011"
        section="Closing"
        title={<>ลงมือทำบท 14</>}
        items={[
          <>เปิด <C>lessons/14-transports/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>socket.io.on('open')</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 14</C></>,
        ]}
      />

      <Output id="14-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="14-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="14-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>เริ่มที่ polling แล้วค่อย upgrade เป็น WebSocket</>,
          <>ชื่อสายอยู่ที่ <C>socket.io.engine.transport.name</C></>,
          <>บท 15: server รู้ได้อย่างไรว่าใครต่อเข้ามา</>,
        ]}
        visual={<TransportLine />}
      />

      <Sources
        id="14-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/how-it-works/">Socket.IO: How it works</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/engine-io-protocol/">Engine.IO protocol</A>,
        ]}
      />
    </Deck>
  );
}
