import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AuthWhen, HandshakeAuth } from '../visuals/part-40';
import { listings, meta, outputs } from './part-40.data';

const TOPIC = 'auth: ส่งชื่อไปกับ handshake';

export default function Part40() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="40-001"
        section="Opening"
        title={<>ส่งชื่อไปกับ handshake</>}
        body={<>บอก server ว่าเราเป็นใคร ตั้งแต่ก่อน event แรก</>}
      />

      <Objectives
        id="40-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>auth</C> ไปกับ handshake ตอนต่อครั้งเดียว</>,
          <>ใส่ <C>auth</C> เป็น option ตัวที่สองของ <C>io()</C></>,
          <>รู้ว่าชื่อเปลี่ยนแล้วต้องต่อใหม่</>,
        ]}
      />

      <Topic id="40-003" section={TOPIC} title={<>{TOPIC}</>} body={<>แนบชื่อไปกับตอนต่อ ครั้งเดียว</>} visual={<HandshakeAuth />} />

      <Explain
        id="40-004"
        section={TOPIC}
        phase="know"
        title={<>handshake พา auth ไปด้วย</>}
        body={<>บท 09 เห็น handshake ที่ขอเปิด session · บทนี้แนบข้อมูลของเราไปกับ handshake ตอนต่อ server เก็บไว้คู่กับ socket</>}
        visual={<HandshakeAuth mode="trace" />}
      />

      <Anatomy
        id="40-005"
        section={TOPIC}
        phase="parts"
        title={<>io: แนบ auth ไปกับ handshake</>}
        pieces={[
          { text: 'io(' },
          { text: 'url', n: 1 },
          { text: ', { ' },
          { text: 'auth', n: 2 },
          { text: ': ' },
          { text: '{ name }', n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>ที่อยู่ server รวมชื่อ namespace</>,
          <>ชื่อ option ที่แนบข้อมูลไปกับ handshake</>,
          <>ข้อมูลที่จะส่ง server อ่านที่ <C>handshake.auth</C></>,
        ]}
      />

      <Code
        id="40-006"
        section={TOPIC}
        phase="parts"
        title={<>อีกฝั่ง: server อ่านที่ handshake.auth</>}
        body={<>server อ่านค่าที่แนบมาที่ <C>handleConnection</C> — ชื่อถูกเก็บคู่กับ socket บรรทัดนี้ให้มาแล้ว</>}
        snippet="server"
        lines={[[12, 21]]}
        highlight={[[15, 15]]}
      />

      <Example
        id="40-007"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>แนบ <C>name: 'x'</C> ไปกับ handshake — ผลรันจริง: whoami ตอบ x</>}
        snippet="example"
        lines={[[18, 22]]}
        highlight={[[22, 22]]}
      />

      <Error
        id="40-008"
        section={TOPIC}
        phase="watchout"
        title={<>แก้ auth หลังต่อ ไม่มีผล</>}
        symptom={<>whoami ยังตอบชื่อเก่า</>}
        cause={<>auth ไปกับ handshake ครั้งเดียวตอนต่อ</>}
        fix={<>ต่อใหม่: <C>disconnect()</C> แล้วต่อ auth ใหม่</>}
        visual={<AuthWhen />}
      />

      <Steps
        id="40-009"
        section="Closing"
        title={<>ลงมือทำบท 40</>}
        items={[
          <>เปิด <C>lessons/40-auth-option/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> กับ <C>set</C> ที่ให้มา แล้วเขียนการต่อที่แนบ name</>,
          <>รัน <C>pnpm chapter 40</C></>,
        ]}
      />

      <Output id="40-010" section="Closing" title={<>ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="40-011" section="Closing" title={<>ตัวอย่างและข้อ 1 ผ่านแล้ว</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="40-012"
        section="Closing"
        title={<>สรุปและบทถัดไป</>}
        items={[
          <><C>auth</C> ไปกับ handshake ตอนต่อครั้งเดียว</>,
          <>แก้ชื่อแล้วต้องต่อใหม่</>,
          <>server อ่านที่ <C>handshake.auth</C></>,
          <>บท 41: <C>server.use</C> — ด่านตรวจตอนต่อ</>,
        ]}
        visual={<HandshakeAuth />}
      />

      <Sources
        id="40-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-options/#auth">Socket.IO: Client options (auth)</A>,
          <A href="https://socket.io/docs/v4/middlewares/#sending-credentials">Socket.IO: Middlewares (sending credentials)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#sockethandshake">Socket.IO: The Socket instance (handshake)</A>,
        ]}
      />
    </Deck>
  );
}
