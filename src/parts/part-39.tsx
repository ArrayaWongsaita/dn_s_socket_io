import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { NamespaceDoors } from '../visuals/part-39';
import { listings, meta, outputs } from './part-39.data';

const TOPIC = 'namespace: แยกช่อง';

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="39-001"
        section="Opening"
        title={<>แยกช่องด้วย namespace</>}
        body={<>แยกช่อง news กับ sports บน server เดียว</>}
      />

      <Objectives
        id="39-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>กำหนดช่องของ gateway ด้วย <C>namespace</C></>,
          <>บอกได้ว่า handler ช่องไหนรับ <C>who</C></>,
        ]}
      />

      <Topic
        id="39-003"
        section={TOPIC}
        title={<>namespace: <span style={{ whiteSpace: 'nowrap' }}>แยกช่อง</span></>}
        body={<>server เดียว สองประตู</>}
        visual={<NamespaceDoors />}
      />

      <Explain
        id="39-004"
        section={TOPIC}
        phase="know"
        title={<>ต่อช่องไหน คุยกับช่องนั้น</>}
        body={<>แต่ละ <B>namespace</B> คือช่องคุยแยกกัน พอแท็บ news ส่ง <C>who</C> ก็มีแค่ gateway ของช่อง news ที่รับและตอบ</>}
        visual={<NamespaceDoors mode="trace" />}
      />

      <Anatomy
        id="39-005"
        section={TOPIC}
        phase="parts"
        title={<>กำหนดช่องให้ gateway</>}
        pieces={[
          { text: '@WebSocketGateway({ ' },
          { text: 'namespace', n: 1 },
          { text: ': ' },
          { text: "'ns'", n: 2 },
          { text: ' })' },
        ]}
        items={[
          <>option ที่กำหนดช่องของ gateway</>,
          <>ชื่อช่อง เช่น <C>lesson39</C> ของช่อง news</>,
        ]}
      />

      <Anatomy
        id="39-006"
        section={TOPIC}
        phase="parts"
        title={<>ต่อชื่อช่องท้ายที่อยู่ server</>}
        pieces={[
          { text: 'url', n: 1 },
          { text: ' + ' },
          { text: "'/ns'", n: 2 },
        ]}
        items={[
          <>ที่อยู่ server ที่ใช้ร่วมกัน</>,
          <>ชื่อช่องขึ้นต้นด้วย <C>/</C> เช่น <C>/lesson39</C> สำหรับ news</>,
        ]}
      />

      <Example
        id="39-007"
        section={TOPIC}
        phase="example"
        title={<>ถาม who ที่ช่อง news</>}
        body={<>ส่ง <C>who</C> ที่ <C>/lesson39</C> แล้ว <C>NewsGateway</C> ตอบกลับ</>}
        snippet="example"
        lines={[[13, 18]]}
        highlight={[[16, 16]]}
      />

      <Error
        id="39-008"
        section={TOPIC}
        phase="watchout"
        title={<>who เหมือนกัน คนละ handler</>}
        symptom={<>ถาม <C>who</C> ที่ news แล้วรอให้ sports ตอบ</>}
        cause={<>แต่ละช่องมี handler ของตัวเอง</>}
        fix={<>อยากถาม sports ให้ต่อเข้าช่อง sports แล้วค่อยส่ง <C>who</C></>}
        visual={<NamespaceDoors mode="watchout" />}
      />

      <Steps
        id="39-009"
        section="Closing"
        title={<>ลงมือทำบท 39</>}
        items={[
          <>เปิด <C>lessons/39-namespace-option/server.ts</C></>,
          <>ทำข้อ 1 ตรง 👉 บรรทัด 22 ลบ <C>todo(1)</C> แล้วเขียนคำตอบ</>,
          <>ดู <C>cors</C> ที่ให้มาแล้วใน <C>NewsGateway</C></>,
          <>รัน <C>pnpm chapter 39</C></>,
        ]}
      />

      <Output
        id="39-010"
        section="Closing"
        title={<>ข้อ 1 ยังไม่ทำ</>}
        body={<>ผลรันจริงบน branch main</>}
        snippet="runMain"
      />

      <Output
        id="39-011"
        section="Closing"
        title={<>ตัวอย่างและข้อ 1 ผ่านแล้ว</>}
        body={<>ผลรันจริงบน branch solutions</>}
        snippet="runSolutions"
      />

      <Summary
        id="39-012"
        section="Closing"
        title={<>สรุปและบทถัดไป</>}
        items={[
          <><C>namespace</C> กำหนดช่องของ gateway</>,
          <>แต่ละช่องมี handler ของตัวเอง</>,
          <>บท 40 ต่อหลายช่องในสายเดียว</>,
        ]}
        visual={<NamespaceDoors />}
      />

      <Sources
        id="39-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS · Gateways</A>,
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO · Namespaces</A>,
        ]}
      />
    </Deck>
  );
}
