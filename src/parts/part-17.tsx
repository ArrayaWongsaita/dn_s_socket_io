import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ReasonChart } from '../visuals/part-17';
import { listings, meta, outputs } from './part-17.data';

const T1 = 'disconnect + reason: สายหลุดเพราะอะไร';

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="17-001"
        section="Opening"
        title={<>client เห็นว่าสายหลุดเพราะอะไร</>}
        body={<>event disconnect บอก reason: สายจบแบบไหน และจะต่อใหม่เองไหม</>}
      />

      <Objectives
        id="17-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ฟัง <C>disconnect</C> แล้วอ่าน <C>reason</C> ได้</>,
          <>บอกได้ว่า reason แต่ละแบบหมายถึงอะไร</>,
          <>รู้ว่า reason ไหนต่อใหม่เอง</>,
        ]}
      />

      <Topic
        id="17-003"
        section={T1}
        title={<>{T1}</>}
        body={<>ต่อติดแล้ว สายจบได้สามแบบ แต่ละแบบมี reason บอก</>}
        visual={<ReasonChart />}
      />

      <Explain
        id="17-004"
        section={T1}
        phase="know"
        title={<>ทุกครั้งที่สายหลุด มี reason มาด้วย</>}
        body={<>event <C>disconnect</C> มาทุกครั้งที่สายจบ · ฟังก์ชันที่ฟังได้ <C>reason</C> เป็นข้อความบอกว่าจบแบบไหน</>}
        visual={<ReasonChart highlight="reason" />}
      />

      <Anatomy
        id="17-005"
        section={T1}
        phase="parts"
        title={<>ฟัง disconnect แล้วรับ reason</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.on(', n: 2 },
          { text: "'disconnect'", n: 3 },
          { text: ', ' },
          { text: '(reason)', n: 4 },
          { text: ' => …)' },
        ]}
        items={[
          <>socket ที่ <C>io()</C> คืนมา (บท 12)</>,
          <><C>on</C> ฟังทุกครั้งที่เกิด (บท 13)</>,
          <>ชื่อ event ที่จะฟัง</>,
          <>ค่าแรกที่ฟังก์ชันได้รับคือ reason</>,
        ]}
      />

      <Example
        id="17-006"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: connected เป็น false</>}
        body={<>ฟัง <C>disconnect</C> แล้วตั้ง <C>connected</C> เป็น false · ผลรันจริงบอกค่าหลัง <C>leave()</C></>}
        snippet="example"
        lines={[[28, 29]]}
        highlight={[[29, 29]]}
      />

      <Error
        id="17-007"
        section={T1}
        phase="watchout"
        title={<>reason บอกว่าจะต่อใหม่ไหม</>}
        symptom={<>รอต่อใหม่หลังถูกตัด — ไม่มีมา</>}
        cause={<>reason ที่ขึ้นต้นด้วย <C>io</C> แปลว่ามีคนตั้งใจตัด</>}
        fix={<><C>transport close</C> ต่อเอง · ที่เหลือสั่ง <C>connect()</C> (บท 19)</>}
        visual={<ReasonChart highlight="retry" />}
      />

      <Steps
        id="17-008"
        section="Closing"
        title={<>ลงมือทำบท 17</>}
        items={[
          <>เปิด <C>lessons/17-disconnect-reason/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <>socket กับ <C>leave()</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 17</C></>,
        ]}
      />

      <Output id="17-009" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="17-010" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="17-011"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>disconnect</C> ส่ง <C>reason</C> มาทุกครั้ง</>,
          <><C>reason</C> บอกว่าจบแบบไหน และจะต่อใหม่ไหม</>,
          <>บท 18: ให้ server ตัดสายเอง</>,
        ]}
        visual={<ReasonChart />}
      />

      <Sources
        id="17-012"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-socket-instance/#disconnect">Socket.IO: the Socket instance — disconnect</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketoneventname-callback">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/troubleshooting-connection-issues/">Socket.IO: Troubleshooting connection issues</A>,
        ]}
      />
    </Deck>
  );
}
