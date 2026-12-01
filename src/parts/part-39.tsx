import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { SharedConnection } from '../visuals/part-39';
import { listings, meta, outputs } from './part-39.data';

const topic = 'หลาย namespace ในสายเดียว';
const address = [
  { text: "io('" },
  { text: '<url>', n: 1 },
  { text: '/' },
  { text: '<ns>', n: 2 },
  { text: "')" },
];

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="39-001" section="Opening" title={<>ต่อหลายช่องในสายเดียว</>} body={<>แท็บเดียวคุยได้ทั้งช่อง news และ sports</>} />

      <Objectives
        id="39-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>แยกได้ว่าส่วนไหนของที่อยู่เลือก <B>server</B> ส่วนไหนเลือก <B>namespace</B></>,
          <>ใช้ <C>io()</C> เปิดสองช่องผ่านสายเดียว</>,
        ]}
      />

      <Topic id="39-003" section={topic} title={<>{topic}</>} visual={<SharedConnection />} />

      <Explain
        id="39-004"
        section={topic}
        phase="know"
        title={<>สายเดียว พา event ไปถูกช่อง</>}
        body={<>แท็บเดียวมี socket แยกให้ช่อง news กับ sports ทั้งคู่ใช้สายเดียวกัน ถ้าส่ง <C>who</C> จาก socket ของ news คำถามจะไปที่ช่อง news</>}
        visual={<SharedConnection mode="news" />}
      />

      <Anatomy
        id="39-005"
        section={topic}
        phase="parts"
        title={<>ส่วนแรกเลือก server</>}
        pieces={address}
        items={[
          <>ใช้ <C>url</C> <B>เดิมทั้งสองครั้ง</B> เพราะทั้งสองช่องอยู่บน server เดียวกัน</>,
          <><C>ns</C> คือชื่อช่องหลัง <C>/</C></>,
        ]}
      />

      <Anatomy
        id="39-006"
        section={topic}
        phase="parts"
        title={<>ส่วนท้ายเลือกช่อง</>}
        pieces={address}
        items={[
          <><C>url</C> คือที่อยู่ server</>,
          <><B>เลือกช่อง</B> ด้วย <C>/</C> ตามด้วย <C>ns</C> เช่น <C>/lesson39</C> คือช่อง news</>,
        ]}
      />

      <Example
        id="39-007"
        section={topic}
        phase="example"
        title={<>ตัวอย่าง เปิดช่อง news</>}
        body={<>
          เปิด socket ของช่อง news พอถาม <C>who</C> ช่องนี้ตอบว่า <C>news</C>
          <style href="part-39-example-wrap" precedence="default">{`
            .rs-phone [data-slide="39-007"] .rs-row {
              display: grid;
              grid-template-columns: 3.2em minmax(0, 1fr);
            }
            .rs-phone [data-slide="39-007"] .rs-src {
              white-space: pre-wrap;
              overflow-wrap: anywhere;
            }
          `}</style>
        </>}
        snippet="example"
        lines={[[25, 27]]}
        highlight={[[26, 26]]}
      />

      <Error
        id="39-008"
        section={topic}
        phase="watchout"
        title={<>ลืมเติม namespace</>}
        symptom={<>socket เข้าไปอยู่ช่อง <C>/</C></>}
        cause={<><C>io()</C> เลือกช่องหลัก <C>/</C> เมื่อที่อยู่มีแค่ server</>}
        fix={<>เติมชื่อ namespace พร้อม <C>/</C> ท้าย <C>url</C></>}
        visual={<SharedConnection mode="root" />}
      />

      <Steps
        id="39-009"
        section="Closing"
        title={<>ลงมือทำบท 39</>}
        items={[
          <>เปิด <C>lessons/39-multi-namespace/client.ts</C></>,
          <>ไปที่ 👉 บรรทัด 30 แล้วเขียนข้อ 1 แทน <C>todo(1)</C></>,
          <>รัน <C>pnpm chapter 39</C></>,
          <>ไฟล์อื่นให้มาแล้ว</>,
        ]}
      />

      <Output id="39-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />
      <Output id="39-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="39-012"
        section="Closing"
        title={<>จากสองช่องไปแชทจริง</>}
        items={[
          <>ใช้ <C>url</C> เดิม เปลี่ยน namespace เพื่อเปิดอีกช่องในสายเดิม</>,
          <>เริ่มแชทจริงในบท 40 ด้วยการส่งชื่อไปกับ handshake</>,
        ]}
        visual={<SharedConnection />}
      />

      <Sources
        id="39-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/#client-initialization">Socket.IO: Namespaces</A>,
          <A href="https://socket.io/docs/v4/client-api/#iourl-options">Socket.IO: Client API</A>,
        ]}
      />
    </Deck>
  );
}
