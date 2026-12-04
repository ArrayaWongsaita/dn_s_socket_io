import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { SharedLine } from '../visuals/part-40';
import { listings, meta, outputs } from './part-40.data';

const T = 'ต่อหลายช่องในสายเดียว';

export default function Part40() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="40-001"
        section="Opening"
        title={<>ต่อหลายช่องในสายเดียว</>}
        body={<>จบบทนี้: หน้าเดียวเปิดสองช่องพร้อมกันได้ และบอกได้ว่าที่อยู่ของแต่ละช่องต่างกันตรงไหน</>}
      />

      <Explain
        id="40-002"
        section="Opening"
        title={<>บทที่แล้ว: เปลี่ยนช่องทีละช่อง</>}
        body={<>ตอนนั้นมี <C>socket</C> ตัวเดียว ต่อได้ทีละช่อง อีกช่องจึงต้องต่อใหม่</>}
        visual={<SharedLine step="one" />}
      />

      <Explain
        id="40-003"
        section={T}
        phase="know"
        title={<>หนึ่งหน้า สอง socket</>}
        body={<>เรียก <C>io()</C> สองครั้ง ได้ socket ช่องละตัว แต่ละตัวได้เฉพาะ event ของช่องตัวเอง: <C>who</C> ที่ news ตอบ news</>}
        visual={<SharedLine trace />}
      />

      <Explain
        id="40-004"
        section={T}
        phase="know"
        title={<>สอง socket สายเดียว</>}
        body={<>ทุก socket มี <C>.io</C> คือสายที่มันใช้: ของ news กับ sports เป็นเส้นเดียวกัน ไม่มีสายที่สอง</>}
        visual={<SharedLine highlight="bus" />}
      />

      <Explain
        id="40-005"
        section={T}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของที่อยู่</>}
        body={<>3 สไลด์ต่อไปแยกที่อยู่ของช่องออกเป็นสองส่วน: <C>url</C> ของ server แล้วตามด้วยชื่อช่อง</>}
        visual={<SharedLine numbered />}
      />

      <Explain
        id="40-006"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 1 url: server ตัวเดียวกัน</>}
        body={<><C>url</C> คือที่อยู่ server ทั้งสองช่องใช้ url เดิม เพราะเป็น server เครื่องเดียว สายจึงเส้นเดียว</>}
        visual={<SharedLine highlight="url" />}
      />

      <Anatomy
        id="40-007"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 2 /ชื่อช่อง: ช่องไหน</>}
        pieces={[
          { text: "io('" },
          { text: '<url>' },
          { text: '/', n: 1 },
          { text: '<ns>', n: 2 },
          { text: "')" },
        ]}
        items={[
          <>ต้องมี <C>/</C> คั่นก่อนชื่อช่อง ไม่งั้นชื่อช่องไปติดกับ url</>,
          <>ไม่มีชื่อช่อง → <C>io()</C> ใช้ช่อง <C>/</C></>,
        ]}
      />

      <Explain
        id="40-008"
        section={T}
        phase="parts"
        title={<>ส่วนที่ 2 ชื่อช่อง: มาจาก namespace</>}
        body={<>gateway ประกาศชื่อช่องไว้ที่ <C>namespace</C>: <C>lesson40</C> คือ news ที่อยู่ของช่องนั้นจึงเขียนชื่อเดียวกันนี้</>}
        visual={<SharedLine highlight="tail" />}
      />

      <Example
        id="40-009"
        section={T}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: connectBoth</>}
        body={<>ฟังก์ชันนี้เปิดช่อง news ไว้ก่อน: <C>io()</C> ที่ url ต่อด้วย <C>/lesson40</C> แล้วเก็บ socket ลง state</>}
        snippet="example"
        lines={[[25, 27], [34, 34]]}
        highlight={[[26, 26]]}
      />

      <Explain
        id="40-010"
        section={T}
        phase="watchout"
        title={<>ต่อไป: 2 ความเข้าใจผิด</>}
        body={<>สองสไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="40-011"
        section={T}
        phase="watchout"
        title={<>ใส่ namespace ใน options</>}
        symptom={<>ต่อช่อง <C>/</C> ได้ แต่ <C>who</C> ไม่มีใครตอบ</>}
        cause={<><C>io()</C> อ่านชื่อช่องจากที่อยู่ ไม่ใช่ options</>}
        fix={<>ใส่ชื่อช่องในที่อยู่</>}
        visual={<SharedLine wrong="options" />}
      />

      <Error
        id="40-012"
        section={T}
        phase="watchout"
        title={<>ตัดช่องเดิมก่อนเปิดช่องใหม่</>}
        symptom={<>ช่อง news หลุดตอนเปิดช่องที่สอง</>}
        cause={<>บทที่แล้วสลับทีละช่อง</>}
        fix={<>ไม่ต้องตัดช่องเดิม</>}
        visual={<SharedLine wrong="disconnect" />}
      />

      <Summary
        id="40-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>สองช่องบนสายเดียว: <C>io()</C> สองครั้งกับ url เดียว</>,
          <>บท 41: ส่งชื่อไปกับ handshake</>,
          <>แบบฝึก: <C>lessons/40-multi-namespace</C></>,
        ]}
        visual={<SharedLine highlight="bus" />}
      />

      <Sources
        id="40-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO: Namespaces</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/socket-io-protocol/">Socket.IO: The Socket.IO protocol</A>,
        ]}
      />
    </Deck>
  );
}
