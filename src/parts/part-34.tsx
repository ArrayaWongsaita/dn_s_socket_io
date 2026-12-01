import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ServerFanout } from '../visuals/part-34';
import { listings, meta, outputs } from './part-34.data';

const TOPIC_LABEL = 'ส่งหาทุกคน';
const TOPIC = `server.emit: ${TOPIC_LABEL}`;
const DECLARATION_LINE = 15;
const [decorator, ...serverProperty] = listings.example.code.split('\n')[DECLARATION_LINE - 1].trim().split(' ');

export default function Part34() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="34-001" section="Opening" title={<>server <span style={{ whiteSpace: 'nowrap' }}>{TOPIC_LABEL}</span></>} body={<>ส่งครั้งเดียว ให้ทุกแท็บที่ต่ออยู่ใน namespace เดียวกัน</>} />

      <Objectives
        id="34-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>รู้ว่า <C>@WebSocketServer()</C> เอาอะไรมาใส่ใน <C>server</C></>,
          <>ใช้ <C>server.emit</C> ส่ง event ให้ทุกคนใน namespace</>,
        ]}
      />

      <Topic id="34-003" section={TOPIC} title={<>server.emit: <span style={{ whiteSpace: 'nowrap' }}>{TOPIC_LABEL}</span></>} visual={<ServerFanout />} />

      <Explain
        id="34-004"
        section={TOPIC}
        phase="know"
        title={<>ส่งครั้งเดียว ทั้งสองแท็บได้รับ</>}
        body={<>บท 07 วนลูปส่งทีละสาย ครั้งนี้ Socket.IO ส่งให้ครบในคำสั่งเดียว ทั้งแท็บ A ที่ส่งมาและแท็บ B ได้ข้อความเดียวกัน</>}
        visual={<ServerFanout mode="trace" />}
      />

      <Anatomy
        id="34-005"
        section={TOPIC}
        phase="parts"
        title={<>Nest ใส่ namespace ไว้ใน server</>}
        pieces={[
          { text: decorator, n: 1 },
          { text: ' ' },
          { text: serverProperty.join(' '), n: 2 },
        ]}
        items={[
          <>บอก Nest ให้เอา namespace ของ gateway มาใส่ให้</>,
          <>ในบทนี้ <C>server</C> คือ namespace <C>/lesson34</C></>,
        ]}
      />

      <Anatomy
        id="34-006"
        section={TOPIC}
        phase="parts"
        title={<>ส่ง event พร้อมข้อมูลให้ทุกสาย</>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.emit(', n: 2 },
          { text: "'event'", n: 3 },
          { text: ', ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>namespace ที่จะส่งหา</>,
          <>ส่งให้ทุก client ที่ต่ออยู่ในนั้น</>,
          <>ชื่อ event ที่ client ฟัง</>,
          <>ข้อมูลที่ส่งไปกับ event</>,
        ]}
      />

      <Example
        id="34-007"
        section={TOPIC}
        phase="example"
        title={<>who นับ client ที่ต่ออยู่</>}
        body={<>เมื่อมี client ต่ออยู่ 2 สาย <C>who</C> อ่านจำนวนจาก <C>this.server.sockets.size</C> แล้วตอบกลับผู้ถาม</>}
        snippet="example"
        lines={[[18, 21]]}
        highlight={[[20, 20]]}
      />

      <Error
        id="34-008"
        section={TOPIC}
        phase="watchout"
        title={<>เผลอส่งจาก socket ของคนเดียว</>}
        symptom={<>แท็บ A ได้ข้อความ แต่แท็บ B เงียบ</>}
        cause={<>ใน gateway <C>client.emit</C> ส่งผ่าน socket เดียว</>}
        fix={<>ใช้ <C>this.server.emit</C> เพื่อส่งให้ทุกสาย</>}
        visual={<ServerFanout mode="single" />}
      />

      <Steps
        id="34-009"
        section="Closing"
        title={<>ลงมือทำบท 34</>}
        items={[
          <>เปิด <C>lessons/34-server-emit/server.ts</C></>,
          <><C>@WebSocketServer()</C> ให้มาแล้ว</>,
          <>ทำข้อ 1 ตรง 👉 บรรทัด 27 ลบ <C>todo(1)</C> แล้วเขียนแทน</>,
          <>รัน <C>pnpm chapter 34</C></>,
        ]}
      />

      <Output id="34-010" section="Closing" title={<>ก่อนทำ ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="34-011" section="Closing" title={<>ทำเสร็จ ข้อ 1 ผ่าน</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="34-012"
        section="Closing"
        title={<>ทุกคนใน namespace ได้ข้อความ</>}
        items={[
          <><C>@WebSocketServer()</C> ให้ gateway เข้าถึง namespace</>,
          <><C>server.emit</C> ส่งถึงทุกสาย รวมคนส่งด้วย</>,
          <><B>บท 35</B> ส่งให้ทุกคนยกเว้นคนส่ง</>,
        ]}
        visual={<ServerFanout mode="trace" />}
      />

      <Sources
        id="34-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways#server-and-namespace">NestJS: Server and namespace</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespaceemiteventname-args">Socket.IO: Namespace emit</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/#single-client">Socket.IO: Single client emit</A>,
        ]}
      />
    </Deck>
  );
}
