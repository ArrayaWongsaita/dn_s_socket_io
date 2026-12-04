import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { SocketStore } from '../visuals/part-20';
import { listings, meta, outputs } from './part-20.data';

const T1 = 'socket ตัวเดียว: สร้างก่อน ต่อทีหลัง';

export default function Part20() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="20-001"
        section="Opening"
        title={<>เก็บ socket ไว้ข้าม render</>}
        body={<>จบบทนี้: socket ตัวเดียวใน store รอต่อได้ข้าม render และสั่งเริ่มต่อเมื่อพร้อม</>}
      />

      <Explain
        id="20-002"
        section="Opening"
        title={<>socket ที่คุณมี อยู่ข้าม render แล้ว</>}
        body={<>บท 19: socket ใน store ต่อติดแล้ว · หน้า render กี่ครั้งก็อ่านตัวเดิม · แต่วันนี้สร้างกับต่อพร้อมกันในปุ่มเดียว</>}
        visual={<SocketStore step="today" />}
      />

      <Explain
        id="20-003"
        section={T1}
        phase="know"
        title={<>socket อยู่ได้ก่อนสายเปิด</>}
        body={<>socket อยู่ใน store ได้โดยยังไม่ต่อ เหมือนถือเครื่องไว้ยังไม่กดเบอร์ — เตรียมตัวฟัง <C>connect</C> ให้เสร็จก่อน แล้วค่อยเปิดสาย</>}
        visual={<SocketStore step="idle" highlight="line" />}
      />

      <Explain
        id="20-004"
        section={T1}
        phase="know"
        title={<>สองจังหวะ: สร้าง แล้วค่อยต่อ</>}
        body={<>จังหวะแรก <C>io()</C> สร้าง socket เก็บลง store ด้วย <C>autoConnect: false</C> — ยังไม่ต่อ · จังหวะที่สอง <C>socket.connect()</C> กดเบอร์ของตัวเดิม</>}
        visual={<SocketStore step="connect" highlight="timeline" />}
      />

      <Explain
        id="20-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ socket ตัวเดียว</>}
        body={<>2 สไลด์ต่อไป: ตัวเลือกตอนสร้างที่บอกว่ายังไม่ต้องต่อ และคำสั่งที่เปิดสายของตัวเดิม</>}
        visual={<SocketStore step="numbered" />}
      />

      <Anatomy
        id="20-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>autoConnect</C></>}
        pieces={[
          { text: 'io(', n: 1 },
          { text: '<ที่อยู่>' },
          { text: ', { ' },
          { text: 'autoConnect: false', n: 2 },
          { text: ' }' },
          { text: ')' },
        ]}
        items={[
          <><C>io()</C> สร้าง socket และรับตัวเลือกเป็นอาร์กิวเมนต์ที่สอง</>,
          <><C>autoConnect: false</C> = สร้างไว้ก่อน ยังไม่ต่อ (ค่าเริ่มต้น <C>true</C> = ต่อให้เอง)</>,
        ]}
      />

      <Anatomy
        id="20-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 <C>socket.connect()</C></>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.' },
          { text: 'connect()', n: 2 },
          { text: ';' },
        ]}
        items={[
          <>socket ตัวที่เก็บใน store</>,
          <>สั่งเริ่มต่อ ไม่สร้าง object ใหม่ · ต่ออยู่แล้วเรียกซ้ำไม่เปิดสายใหม่</>,
        ]}
      />

      <Example
        id="20-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: <C>connect()</C></>}
        body={<><C>connect()</C> ใน <C>client.ts</C> สั่งเริ่มต่อ socket ที่เก็บไว้ แล้วรอ event <C>connect</C> ให้สถานะใน store เป็น ต่อแล้ว · ผลรันจริง: ต่อแล้ว</>}
        snippet="example"
        lines={[[23, 26]]}
        highlight={[[25, 25]]}
      />

      <Explain
        id="20-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดของ socket ใน store</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="20-010"
        section={T1}
        phase="watchout"
        title={<>สร้าง <C>io()</C> ใน body ของ component</>}
        symptom={<>ทุก render ได้ socket ใหม่และเปิดสายเพิ่มอีกเส้น</>}
        cause={<>body รันใหม่ทุก render</>}
        fix={<>สร้างครั้งเดียวใน store แล้วค่อยต่อ</>}
        visual={<SocketStore step="idle" wrong="render" />}
      />

      <Error
        id="20-011"
        section={T1}
        phase="watchout"
        title={<>ลืม <C>autoConnect: false</C></>}
        symptom={<>สถานะเปลี่ยนก่อนกดปุ่ม และฟัง <C>connect</C> อาจไม่ทัน</>}
        cause={<><C>io()</C> ต่อให้เองเมื่อสร้าง (ค่าเริ่มต้น <C>true</C>)</>}
        fix={<>ใส่ <C>false</C> แล้วค่อยเรียก <C>connect()</C></>}
        visual={<SocketStore step="idle" wrong="autoconnect" />}
      />

      <Summary
        id="20-012"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <>socket ตัวเดียวใน store รอต่อได้ข้าม render</>,
          <><C>autoConnect: false</C> สร้างไว้ก่อน ยังไม่ต่อ</>,
          <><C>socket.connect()</C> เปิดสายของตัวเดิมเมื่อพร้อม</>,
        ]}
      />

      <Summary
        id="20-013"
        section="Closing"
        title={<>บทถัดไป</>}
        items={[
          <>บท 21: ติดและถอด listener</>,
          <>แบบฝึก: <C>lessons/20-socket-in-store</C></>,
        ]}
        visual={<SocketStore step="connect" />}
      />

      <Sources
        id="20-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-options/#autoconnect">Socket.IO Documentation: Client options — autoConnect</A>,
          <A href="https://socket.io/docs/v4/client-api/#socketconnect">Socket.IO Documentation: Client API — socket.connect()</A>,
          <A href="https://socket.io/how-to/use-with-react">Socket.IO Documentation: How to use with React</A>,
          <A href="https://react.dev/learn/keeping-components-pure">React Documentation: Keeping Components Pure</A>,
        ]}
      />
    </Deck>
  );
}
