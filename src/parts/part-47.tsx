import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ChatHistoryMerge } from '../visuals/part-47';
import { listings, meta, outputs } from './part-47.data';

const TOPIC = 'ประวัติ + ข้อความสด';

export default function Part47() {
  return (
    <>
      <style>{`
        [data-slide="47-007"] .rs-code .rs-row {
          display: grid;
          grid-template-columns: 3.2em minmax(0, 1fr);
        }
        [data-slide="47-007"] .rs-code .rs-src {
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          text-wrap: balance;
        }
        [data-slide="47-007"] .rs-code .rs-hl {
          background: #fff2a8;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="47-001" section="Opening" title={<>{meta.title}</>} body={<>เปิดห้องแชทแล้วเห็นทั้งข้อความเก่าและข้อความที่เพิ่งเข้ามา</>} />

        <Objectives
          id="47-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>ขอประวัติของห้องด้วย <C>fetch</C> แล้วรวมกับข้อความสดในรายการเดียว</>,
            <>เก็บข้อความสดที่เข้ามาระหว่างรอประวัติไว้ได้</>,
          ]}
        />

        <Topic id="47-003" section={TOPIC} title={<>{TOPIC}</>} body={<>ข้อความมาสองทาง แสดงในรายการเดียว</>} visual={<ChatHistoryMerge />} />

        <Explain
          id="47-004"
          section={TOPIC}
          phase="know"
          title={<>ข้อความสองทางในรายการเดียว</>}
          body={<>browser ขอประวัติทาง REST และฟัง <C>chat:message</C> ทาง socket พอประวัติมาถึง ข้อความ <B>“สด”</B> ยังอยู่ท้ายรายการ</>}
          visual={<ChatHistoryMerge mode="trace" />}
        />

        <Anatomy
          id="47-005"
          section={TOPIC}
          phase="parts"
          title={<>วางประวัติไว้ข้างหน้า</>}
          body={<>REST ส่งประวัติจากใหม่ไปเก่า หน้าแชทแสดงจากเก่าไปใหม่</>}
          pieces={[
            { text: '[' }, { text: '...', n: 1 }, { text: 'history', n: 2 }, { text: ', ...live]' },
          ]}
          items={[
            <>กระจายข้อความประวัติทีละรายการลงใน array ใหม่</>,
            <>ประวัติที่จัดลำดับจากเก่าไปใหม่แล้ว</>,
          ]}
        />

        <Anatomy
          id="47-006"
          section={TOPIC}
          phase="parts"
          title={<>ต่อข้อความสดไว้ข้างหลัง</>}
          pieces={[
            { text: '[...history, ' }, { text: '...', n: 1 }, { text: 'live', n: 2 }, { text: ']' },
          ]}
          items={[
            <>กระจายข้อความสดทีละรายการต่อจากประวัติ</>,
            <>ข้อความสดทั้งหมดที่มีอยู่ตอนรวม</>,
          ]}
        />

        <Example
          id="47-007"
          section={TOPIC}
          phase="example"
          title={<>ข้อความสดเข้ามาก่อน</>}
          body={<>ตัวฟัง <C>chat:message</C> ต่อข้อความ “สด” ท้าย <C>messages</C> ทันที จึงเห็นข้อความนี้ได้ก่อนประวัติจะมาถึง</>}
          snippet="example"
          lines={[[29, 30]]}
          highlight={[[30, 30]]}
        />

        <Error
          id="47-008"
          section={TOPIC}
          phase="watchout"
          title={<>ประวัติทับข้อความสด</>}
          symptom={<>ข้อความ “สด” หายจากรายการ</>}
          cause={<>มีข้อความสดเข้ามาระหว่างรอ แล้วใช้ประวัติแทนทั้งรายการ</>}
          fix={<>เมื่อประวัติมาถึง ให้รวมกับข้อความสดที่มีอยู่ตอนนั้น</>}
          visual={<ChatHistoryMerge mode="watchout" />}
        />

        <Steps
          id="47-009"
          section="Closing"
          title={<>ลงมือทำบท 47</>}
          items={[
            <>เปิด <C>lessons/47-chat-history-page/client.ts</C></>,
            <>ทำข้อ 1 ใต้ 👉 ใน <C>loadHistory</C> แทน <C>todo(1)</C></>,
            <>รัน <C>pnpm chapter 47</C></>,
          ]}
        />

        <Output id="47-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

        <Output id="47-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

        <Summary
          id="47-012"
          section="Closing"
          title={<>สรุป และบทถัดไป</>}
          items={[
            <>ขอประวัติทาง REST แล้วต่อไว้หน้าข้อความสดที่มีอยู่</>,
            <>บท 48 จะดูว่าใครอยู่ในห้องแชท</>,
          ]}
          visual={<ChatHistoryMerge />}
        />

        <Sources
          id="47-013"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN · Using the Fetch API</A>,
            <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax">MDN · Spread syntax</A>,
            <A href="https://socket.io/docs/v4/listening-to-events/#socketoneventname-listener">Socket.IO · Listening to events</A>,
          ]}
        />
      </Deck>
    </>
  );
}
