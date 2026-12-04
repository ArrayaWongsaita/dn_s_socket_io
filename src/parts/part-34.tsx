import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { FanOut } from '../visuals/part-34';
import { listings, meta, outputs } from './part-34.data';

const TOPIC = 'server.emit: ส่งถึงทุกคนใน namespace';

const declaration =
  listings.example.code.split('\n').find((line) => line.includes('@WebSocketServer()'))?.trim() ?? '@WebSocketServer() server!: Namespace;';
const [decorator = '@WebSocketServer()', propertyWithColon = 'server!:', typeWithSemi = 'Namespace;'] = declaration.split(/\s+/);
const property = propertyWithColon.replace(/:$/, '');
const type = typeWithSemi.replace(/;$/, '');

export default function Part34() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="34-001"
        section="Opening"
        title={<>server ส่งหาทุกคน</>}
        body={<>จบบทนี้: ส่ง event จาก server ถึงทุกแท็บใน namespace เดียวกันด้วยคำสั่งเดียว</>}
      />

      <Explain
        id="34-002"
        section="Opening"
        title={<>สิ่งที่คุณมีตอนนี้</>}
        body={<>แท็บ A ถาม server แล้วได้ ack กลับมาคนเดียว แท็บ B ไม่เห็นทั้งคำถามและคำตอบ</>}
        visual={<FanOut step="one" />}
      />

      <Explain
        id="34-003"
        section={TOPIC}
        phase="know"
        title={<>ส่งครั้งเดียว ถึงทุกแท็บ</>}
        body={<>server ส่งต่อ <C>shout: hi</C> ถึงทุกแท็บใน namespace นี้ตอนนั้นด้วยคำสั่งเดียว ไม่ต้องวนลูปเหมือนบท 07 รวมคนส่ง คือ <C>server.emit</C></>}
        visual={<FanOut step="all" highlight="sender" />}
      />

      <Explain
        id="34-004"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ <C>server.emit</C></>}
        body={<>2 สไลด์ต่อไป: ตัว server ที่ Nest ใส่ให้ และการ emit ที่ส่งถึงทุกคนใน namespace</>}
        visual={<FanOut step="numbered" />}
      />

      <Anatomy
        id="34-005"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 <C>@WebSocketServer</C>: Nest ใส่ namespace ให้</>}
        pieces={[
          { text: decorator, n: 1 },
          { text: ' ' },
          { text: property, n: 2 },
          { text: `: ${type}`, n: 3 },
          { text: ';' },
        ]}
        items={[
          <>Nest ใส่ namespace ให้หลังสร้าง gateway</>,
          <>ใช้ผ่าน <C>this.server</C></>,
          <><C>Namespace</C> มี <C>.sockets</C> เป็น Map ของ <C>/lesson34</C></>,
        ]}
      />

      <Anatomy
        id="34-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 <C>this.server.emit</C>: ส่งถึงทุกคน</>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.emit(', n: 2 },
          { text: "'event'", n: 3 },
          { text: ', ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>namespace ของ gateway นี้</>,
          <>ส่งให้ทุก socket ใน namespace</>,
          <>ชื่อ event ที่ client ฟัง</>,
          <>ข้อมูลที่ไปกับ event</>,
        ]}
      />

      <Example
        id="34-007"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: <C>who</C> นับคนที่ต่ออยู่</>}
        body={<><C>this.server.sockets</C> คือ Map ของ socket; <C>.size</C> คือจำนวนที่ต่ออยู่ตอนนี้ ตัวอย่างนี้ใช้ <C>this.server</C> นับ การ emit อยู่ในข้อ 1</>}
        snippet="example"
        lines={[[18, 21]]}
        highlight={[[20, 20]]}
      />

      <Explain
        id="34-008"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: ข้อผิดพลาดที่ส่งถึงคนเดียว</>}
        body={<>สไลด์ถัดไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="34-009"
        section={TOPIC}
        phase="watchout"
        title={<>ส่งจาก socket ของคนเดียว</>}
        symptom={<>แท็บ A ได้ข้อความ แท็บ B เงียบ</>}
        cause={<>ใน gateway <C>client.emit</C> ส่งผ่าน socket เดียว</>}
        fix={<><C>this.server.emit('event', …)</C> ไม่ใช่ <C>client.emit</C></>}
        visual={<FanOut wrong="single" />}
      />

      <Summary
        id="34-010"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>server.emit</C> ส่งถึงทุกแท็บใน namespace รวมคนส่ง</>,
          <><C>@WebSocketServer</C> ให้ <C>this.server</C></>,
          <>บท 35: ทุกคนยกเว้นฉัน</>,
          <>แบบฝึก: <C>lessons/34-server-emit</C></>,
        ]}
        visual={<FanOut step="all" />}
      />

      <Sources
        id="34-011"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS Documentation: Gateways — Server and Namespace</A>,
          <A href="https://socket.io/docs/v4/broadcasting-events/">Socket.IO Documentation: Broadcasting events</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespaceemiteventname-args">Socket.IO Documentation: Server API — Namespace.emit</A>,
        ]}
      />
    </Deck>
  );
}
