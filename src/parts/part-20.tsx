import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { SocketLifetime } from '../visuals/part-20';
import { listings, meta, outputs } from './part-20.data';

const T1 = 'autoConnect: false — สร้างก่อน ต่อทีหลัง';

export default function Part20() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="20-001"
        section="Opening"
        title={<>เก็บ socket ไว้ข้าม render</>}
        body={<>สร้างก่อน ต่อทีหลัง — socket ตัวเดียวที่อยู่ใน store</>}
      />

      <Objectives
        id="20-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าทำไม socket ต้องอยู่ใน store</>,
          <>สร้าง socket ด้วย <C>io(url, {'{ autoConnect: false }'})</C></>,
          <>เริ่มต่อด้วย <C>socket.connect()</C> เมื่อพร้อม</>,
        ]}
      />

      <Topic id="20-003" section={T1} title={<>{T1}</>} body={<>socket เกิดตอนหนึ่ง ต่ออีกตอนหนึ่ง — ระหว่างนั้นเก็บไว้ใน store</>} visual={<SocketLifetime />} />

      <Explain
        id="20-004"
        section={T1}
        phase="know"
        title={<>render หลายรอบ socket ตัวเดียว</>}
        body={<>socket เก็บไว้ใน store · ทุก render อ่านตัวเดิม ไม่สร้างใหม่</>}
        visual={<SocketLifetime focus="renders" />}
      />

      <Explain
        id="20-005"
        section={T1}
        phase="know"
        title={<>หนึ่ง socket สองจังหวะ</>}
        body={<>จังหวะแรกสร้างไว้ ยังไม่ต่อ · จังหวะที่สองค่อยสั่งต่อด้วย <C>connect()</C></>}
        visual={<SocketLifetime focus="moments" />}
      />

      <Anatomy
        id="20-006"
        section={T1}
        phase="parts"
        title={<>io: สร้างไว้ก่อน ยังไม่ต่อ</>}
        body={<>ตัวเลือกอยู่ในอาร์กิวเมนต์ที่สอง</>}
        pieces={[
          { text: 'io', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ', { ' },
          { text: 'autoConnect: false', n: 3 },
          { text: ' }' },
          { text: ')' },
        ]}
        items={[
          <>ฟังก์ชันที่สร้าง socket (บท 12)</>,
          <>ที่อยู่: url + namespace</>,
          <><C>autoConnect: false</C> = ไม่ต่อให้เอง</>,
        ]}
      />

      <Anatomy
        id="20-007"
        section={T1}
        phase="parts"
        title={<>socket.connect(): สั่งเริ่มต่อ</>}
        pieces={[{ text: 'socket', n: 1 }, { text: '.' }, { text: 'connect()', n: 2 }]}
        items={[
          <>socket ตัวที่เก็บไว้ใน store</>,
          <>เริ่มต่อตอนนี้ — ไม่สร้างใหม่</>,
        ]}
      />

      <Example
        id="20-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: connect()</>}
        body={<>ฟังก์ชันนี้เรียก <C>socket.connect()</C> กับ socket ใน store · ผลรันจริงจาก check:</>}
        snippet="example"
        lines={[[23, 26]]}
        highlight={[[25, 25]]}
      />

      <Error
        id="20-009"
        section={T1}
        phase="watchout"
        title={<>สร้าง io() ในตัว component</>}
        symptom={<>ทุก render ได้ socket ใหม่</>}
        cause={<>body ของ component รันใหม่ทุก render</>}
        fix={<>สร้างครั้งเดียวใน store แล้วค่อยต่อ</>}
        visual={<SocketLifetime mode="naive" />}
      />

      <Steps
        id="20-010"
        section="Closing"
        title={<>ลงมือทำบท 20</>}
        items={[
          <>เปิด <C>lessons/20-socket-in-store/client.ts</C></>,
          <>ใต้ 👉 ใน <C>init()</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>io</C> กับ <C>set</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 20</C></>,
        ]}
      />

      <Output id="20-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="20-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="20-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>socket ใน store เป็นตัวเดิมข้าม render</>,
          <><C>autoConnect: false</C> สร้างไว้ก่อน</>,
          <><C>socket.connect()</C> ค่อยเริ่มต่อ</>,
          <>บท 21: <C>on</C>/<C>off</C> ติดและถอด listener</>,
        ]}
        visual={<SocketLifetime />}
      />

      <Sources
        id="20-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-options/">Socket.IO: Client options</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketconnect">Socket.IO: Client API — socket.connect()</A>,
          <A href="https://socket.io/how-to/use-with-react">Socket.IO: Use with React</A>,
        ]}
      />
    </Deck>
  );
}
