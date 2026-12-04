import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Channels } from '../visuals/part-39';
import { listings, meta, outputs } from './part-39.data';

const TOPIC = 'namespace: แยกช่อง';

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="39-001"
        section="Opening"
        title={<>แยกช่องด้วย namespace</>}
        body={<>จบบทนี้: แยกช่อง news กับ sports บน server เดียว และบอกได้ว่า gateway ตัวไหนรับ event ของช่องไหน</>}
      />

      <Explain
        id="39-002"
        section="Opening"
        title={<>ตั้งแต่บท 10: หนึ่ง server หนึ่งช่อง</>}
        body={<>ตั้งแต่บท 10 ทุกบทมี gateway หนึ่งตัวกับ namespace ของบท client ต่อที่ <C>url + ชื่อช่อง</C> — วันนี้เปิดหลายช่องบน server เดียว</>}
        visual={<Channels step="known" />}
      />

      <Explain
        id="39-003"
        section={TOPIC}
        phase="know"
        title={<>server เดียว เปิดได้หลายช่อง</>}
        body={<>แต่ละ <B>namespace</B> คือช่องแยกบน server เดียว มี handler และห้องของตัวเอง — เหมือนสายเส้นเดียวที่มีหลายเบอร์ต่อ</>}
        visual={<Channels step="two" />}
      />

      <Explain
        id="39-004"
        section={TOPIC}
        phase="know"
        title={<>ต่อช่องไหน คุยกับช่องนั้น</>}
        body={<>แท็บ news ส่ง <C>who</C> (ถามว่าช่องไหน) เข้าช่อง news — มีแค่ <C>NewsGateway</C> ที่รับและตอบ <C>news</C>; ช่อง sports ไม่เห็น event นี้</>}
        visual={<Channels step="trace" />}
      />

      <Explain
        id="39-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ namespace</>}
        body={<>3 สไลด์ต่อไป: option, ชื่อช่อง, ค่าเริ่มต้น — แล้วปิดท้ายด้วยช่องกับห้อง</>}
        visual={<Flow steps={['option', 'ชื่อช่อง', 'ค่าเริ่มต้น']} />}
      />

      <Anatomy
        id="39-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 namespace: ช่องของ gateway</>}
        pieces={[
          { text: '@WebSocketGateway({ ' },
          { text: 'namespace', n: 1 },
          { text: ': ' },
          { text: "'lesson39'", n: 2 },
          { text: ' })' },
        ]}
        items={[
          <><C>namespace</C>: ชื่อ option</>,
          <><C>'lesson39'</C>: namespace ของช่อง news</>,
        ]}
        body={<>option ที่หัว class บอกช่องของ gateway; gateway แต่ละตัวมีของตัวเอง</>}
      />

      <Explain
        id="39-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 ชื่อช่อง: server กับ client</>}
        body={<>server เขียน <C>'lesson39'</C>; client ต่อที่ <C>url + '/lesson39'</C> — ชื่อเดียวกัน ฝั่ง client มี <C>/</C> นำหน้า; ชื่อมี <C>/</C> ได้อีกชั้น</>}
        visual={<Channels step="two" highlight="name" />}
      />

      <Compare
        id="39-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 ไม่ใส่ namespace: ไปช่อง /</>}
        left={<>มี <C>namespace</C> → ช่องตามชื่อ</>}
        right={<>ไม่มี → ช่อง <C>/</C></>}
        takeaway={<><C>/</C> คือช่องเริ่มต้นที่มีทุก server ไม่ใช่ไม่มีช่อง</>}
      />

      <Compare
        id="39-009"
        section={TOPIC}
        phase="parts"
        title={<>ช่องกับห้อง คนละชั้น</>}
        left={<>ช่อง: เลือกก่อน</>}
        right={<>ห้อง: <C>join</C> ทีหลัง</>}
        takeaway={<>ช่องเดียว · หลายห้อง; ช่องแยก handler</>}
        visual={<Channels step="two" highlight="room" />}
      />

      <Example
        id="39-010"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ช่อง news</>}
        body={<><C>NewsGateway</C> อยู่ช่อง <C>lesson39</C> และ <C>who</C> ตอบ <C>news</C> — ผลรันจริง: <C>who ที่ /lesson39 ได้: news</C></>}
        snippet="example"
        lines={[[13, 18]]}
      />

      <Explain
        id="39-011"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่ทำให้ไม่ถึงช่อง</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="39-012"
        section={TOPIC}
        phase="watchout"
        title={<>gateway ไม่มี namespace</>}
        symptom={<>ถ้าต่อช่อง sports จะได้ <C>Invalid namespace</C></>}
        cause={<>gateway นั้นอยู่ช่อง <C>/</C> ไม่ได้เปิดช่องนี้</>}
        fix={<>ใส่ <C>namespace</C> ให้ทุก gateway</>}
        visual={<Channels step="two" wrong="missing" />}
      />

      <Error
        id="39-013"
        section={TOPIC}
        phase="watchout"
        title={<>client ต่อที่ url เดิม</>}
        symptom={<>ต่อติด มี <C>socket.id</C> แต่ <C>who</C> ไม่มีคำตอบ</>}
        cause={<>client อยู่ช่อง <C>/</C> ไม่ใช่ช่องของ gateway</>}
        fix={<>ต่อที่ <C>url + '/' + ชื่อช่อง</C></>}
        visual={<Channels step="two" wrong="base" />}
      />

      <Summary
        id="39-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>แยกช่องด้วย <C>namespace</C></>,
          <>gateway แต่ละตัวมีช่องของตัวเอง</>,
          <>บท 40: ต่อหลายช่องในสายเดียว</>,
          <>แบบฝึก: <C>lessons/39-namespace-option</C></>,
        ]}
        visual={<Channels step="both" />}
      />

      <Sources
        id="39-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO Documentation: Namespaces</A>,
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS Documentation: Gateways — Server and Namespace</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO Documentation: Client API</A>,
        ]}
      />
    </Deck>
  );
}
