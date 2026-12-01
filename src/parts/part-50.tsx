import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { RoomDeparture } from '../visuals/part-50';
import { listings, meta, outputs } from './part-50.data';

const TOPIC = 'disconnecting';

export default function Part50() {
  return (
    <>
      <style>{`
        .rs-phone [data-slide="49-007"] .rs-row {
          display: grid;
          grid-template-columns: 3.2em minmax(0, 1fr);
        }
        .rs-phone [data-slide="49-007"] .rs-src {
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
        .rs-phone [data-slide="49-007"] .rs-hl {
          background: #fff2a8;
        }
      `}</style>
      <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
        <Cover id="50-001" section="Opening" title={<>{meta.title}</>} body={<>สายของ b หลุด แล้ว server จะรู้ได้ยังไงว่า b เคยอยู่ห้องไหน?</>} />

        <Objectives
          id="50-002"
          section="Opening"
          title={<>จบบทนี้คุณจะ…</>}
          items={[
            <>บอกได้ว่าห้องของ socket หายไปตอนไหน</>,
            <>เลือก event ที่ยังอ่านห้องจาก socket ได้</>,
          ]}
        />

        <Topic
          id="50-003"
          section={TOPIC}
          title={<>ดูห้องก่อนออก</>}
          body={<>ห้องของ socket ว่างลงระหว่างสอง event นี้</>}
          visual={<RoomDeparture />}
        />

        <Explain
          id="50-004"
          section={TOPIC}
          phase="know"
          title={<>b ยังอยู่ในห้อง</>}
          body={<>ตอน <C>disconnecting</C> server ยังเห็นห้อง <C>general</C> ของ b พอถึง <C>disconnect</C> Socket.IO พา b ออกจากทุกห้องแล้ว</>}
          visual={<RoomDeparture highlight="before" />}
        />

        <Anatomy
          id="50-005"
          section={TOPIC}
          phase="parts"
          title={<>ฟังตอนที่ยังเห็นห้อง</>}
          pieces={[
            { text: 'client.on(' },
            { text: "'disconnecting'", n: 1 },
            { text: ', ' },
            { text: '() => { /* … */ }', n: 2 },
            { text: ')' },
          ]}
          items={[
            <>event ที่ socket ฝั่ง server ได้ก่อนออกจากห้อง</>,
            <>ฟังก์ชันที่รันทันทีเมื่อเกิด event นี้</>,
          ]}
        />

        <Anatomy
          id="50-006"
          section={TOPIC}
          phase="parts"
          title={<>อ่านชื่อห้องของ socket</>}
          pieces={[
            { text: 'client', n: 1 },
            { text: '.' },
            { text: 'rooms', n: 2 },
          ]}
          items={[
            <>socket หนึ่งตัวที่ server มองเห็น</>,
            <><C>Set</C> ของชื่อห้องที่ socket อยู่ รวมถึงห้องชื่อเดียวกับ <C>client.id</C></>,
          ]}
        />

        <Example
          id="50-007"
          section={TOPIC}
          phase="example"
          title={<>ตอน <C>disconnect</C> เหลือ 0 ห้อง</>}
          body={<>b เข้าห้อง <C>general</C> แล้วตัดสาย จากนั้น <C>handleDisconnect</C> พิมพ์จำนวนห้องที่เหลือ</>}
          snippet="example"
          lines={[[27, 29]]}
          highlight={[[28, 28]]}
        />

        <Error
          id="50-008"
          section={TOPIC}
          phase="watchout"
          title={<>รอถึง <C>disconnect</C> แล้วค่อยอ่านห้อง</>}
          symptom={<><C>client.rooms</C> ว่าง</>}
          cause={<>Socket.IO พา socket ออกจากทุกห้องแล้ว</>}
          fix={<>ถ้าต้องใช้ชื่อห้อง ให้อ่านตอน <C>disconnecting</C></>}
          visual={<RoomDeparture highlight="after" />}
        />

        <Steps
          id="50-009"
          section="Closing"
          title={<>ลงมือทำบท 50</>}
          items={[
            <>เปิด <C>lessons/50-chat-disconnecting/server.ts</C></>,
            <>ทำข้อ 1 ตรง 👉 บรรทัด 20 แล้วแทน <C>todo(1)</C> ด้วยคำตอบ</>,
            <>รัน <C>pnpm chapter 50</C></>,
          ]}
        />

        <Output id="50-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

        <Output id="50-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

        <Summary
          id="50-012"
          section="Closing"
          title={<>สรุป และบทถัดไป</>}
          items={[
            <>อ่าน <C>client.rooms</C> ตอน <C>disconnecting</C> เพื่อรู้ว่า socket อยู่ห้องไหน</>,
            <><C>disconnect</C> มาหลัง socket ออกจากทุกห้อง</>,
            <>บท 51 จะกลับเข้าห้องเดิมหลังต่อใหม่</>,
          ]}
          visual={<RoomDeparture />}
        />

        <Sources
          id="50-013"
          section="Closing"
          title={<>แหล่งอ้างอิง</>}
          items={[
            <A href="https://socket.io/docs/v4/rooms/#disconnection">Socket.IO · Rooms — Disconnection</A>,
          ]}
        />
      </Deck>
    </>
  );
}
