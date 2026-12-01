import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { RoomMembers } from '../visuals/part-48';
import { listings, meta, outputs } from './part-48.data';

const TOPIC = 'fetchSockets: ใครอยู่ในห้อง';

export default function Part48() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="48-007"] .rs-row {
          display: flex;
        }
        .rs-phone [data-slide="48-007"] .rs-ln {
          flex: none;
        }
        .rs-phone [data-slide="48-007"] .rs-src {
          min-width: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover
          id="48-001"
          section="Opening"
          title={<>{meta.title}</>}
          body={<>รู้ว่าห้องแชทมีใครอยู่ด้วย <C>fetchSockets()</C></>}
        />

        <Objectives
          id="48-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>บอกได้ว่า <C>fetchSockets()</C> คืนอะไร และ <C>server.in(room)</C> ทำอะไร</>,
            <>อ่านชื่อของแต่ละคนจาก <C>socket.data.name</C></>,
          ]}
        />

        <Topic
          id="48-003"
          section={TOPIC}
          title={<>{TOPIC}</>}
          body={<>ถาม server ว่าห้องนี้มี socket ของใครอยู่บ้าง</>}
          visual={<RoomMembers />}
        />

        <Explain
          id="48-004"
          section={TOPIC}
          phase="know"
          title={<>server รู้ว่าห้องไหนมีใคร</>}
          body={<>socket ที่เข้าห้องถูกจดไว้ในห้องนั้น server จึงตอบได้ทันทีว่าห้อง <C>general</C> มี dao กับ bob</>}
          visual={<RoomMembers highlight="room" />}
        />

        <Anatomy
          id="48-005"
          section={TOPIC}
          phase="parts"
          title={<>ถามห้องด้วย fetchSockets</>}
          pieces={[
            { text: 'await', n: 1 },
            { text: ' ' },
            { text: 'this.server', n: 2 },
            { text: '.in(room)', n: 3 },
            { text: '.fetchSockets()', n: 4 },
          ]}
          items={[
            <>รอจนได้รายการ socket กลับมา</>,
            <>server ที่ถือรายชื่อทุก socket</>,
            <>เลือกห้องที่ต้องการ เช่น <C>general</C></>,
            <>ขอ socket ทุกตัวในห้องนั้น</>,
          ]}
        />

        <Explain
          id="48-006"
          section={TOPIC}
          phase="parts"
          title={<>socket แต่ละตัวมี data ติดตัว</>}
          body={<>ทุกตัวในรายการมี <C>data</C> ที่เก็บไว้ตั้งแต่ต่อ ชื่อของคนนั้นอยู่ที่ <C>data.name</C></>}
          visual={<RoomMembers mode="data" highlight="socket" />}
        />

        <Example
          id="48-007"
          section={TOPIC}
          phase="example"
          title={<>ตัวอย่างที่ให้มา: room:count</>}
          body={<>นับทุก socket ที่ต่ออยู่ ไม่แยกห้อง มีสองแท็บต่ออยู่ จึงได้ 2</>}
          snippet="example"
          lines={[[21, 25]]}
          highlight={[[24, 24]]}
        />

        <Error
          id="48-008"
          section={TOPIC}
          phase="watchout"
          title={<>ลืม await ตอน fetchSockets</>}
          symptom={<><C>room:count</C> ตอบ <C>undefined</C> แทนจำนวน</>}
          cause={<><C>fetchSockets()</C> คืน Promise ไม่ใช่รายการ</>}
          fix={<>ใส่ <C>await</C> ก่อนอ่านหรือส่งกลับ</>}
          visual={<RoomMembers mode="wrong" />}
        />

        <Steps
          id="48-009"
          section="Closing"
          title={<>ลงมือทำบท 48</>}
          items={[
            <>เปิด <C>lessons/48-chat-members/server.ts</C></>,
            <>ข้อ 1 ใต้ 👉 ใน <C>members</C> ลบ <C>todo(1)</C> แล้วเขียน</>,
            <>รัน <C>pnpm chapter 48</C></>,
            <><C>room:join</C> กับชื่อผู้ใช้ให้มาแล้ว</>,
          ]}
        />

        <Output
          id="48-010"
          section="Closing"
          title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>}
          body={<>ผลรันจริงบน branch main</>}
          snippet="runMain"
        />

        <Output
          id="48-011"
          section="Closing"
          title={<>ทำเสร็จ: ข้อ 1 ผ่าน</>}
          body={<>ผลรันจริงบน branch solutions</>}
          snippet="runSolutions"
        />

        <Summary
          id="48-012"
          section="Closing"
          title={<>สรุป และบทถัดไป</>}
          items={[
            <><C>server.in(room).fetchSockets()</C> คืน socket ของห้องนั้น</>,
            <><C>await</C> ให้ได้รายการก่อน แล้วอ่าน <C>data.name</C></>,
            <>บท 49: รู้ห้องก่อนสายหลุด</>,
          ]}
          visual={<RoomMembers highlight="room" />}
        />

        <Sources
          id="48-013"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://socket.io/docs/v4/server-api/#serverfetchsockets">Socket.IO · server.fetchSockets()</A>,
            <A href="https://socket.io/docs/v4/server-api/#serverinroom">Socket.IO · server.in(room)</A>,
            <A href="https://socket.io/docs/v4/server-api/#socketdata">Socket.IO · socket.data</A>,
          ]}
        />
      </Deck>
    </>
  );
}
