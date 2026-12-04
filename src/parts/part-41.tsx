import { A, Anatomy, C, Code, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { HandshakeAuth } from '../visuals/part-41';
import { listings, meta, outputs } from './part-41.data';

const T1 = 'auth: ส่งชื่อไปกับ handshake';

export default function Part41() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="41-001"
        section="Opening"
        title={<>ส่งชื่อไปกับ handshake</>}
        body={<>จบบทนี้: แนบชื่อของเราไปกับตอนต่อ ให้ server รู้ตั้งแต่ก่อน event แรก</>}
      />

      <Explain
        id="41-002"
        section="Opening"
        title={<>สิ่งที่การต่อยังไม่ได้บอก</>}
        body={<>ต่อเข้าช่องบอกได้แค่ว่ามาต่อช่องไหน server มี <C>socket.id</C> ให้ทุกสาย แต่ id เปลี่ยนทุกครั้งที่ต่อใหม่ และไม่บอกว่าใครเป็นใคร</>}
        visual={<HandshakeAuth step="known" />}
      />

      <Explain
        id="41-003"
        section={T1}
        phase="know"
        title={<>แนบชื่อไปกับตอนต่อ</>}
        body={<>เหมือนยื่นบัตรชื่อที่ประตู: client แนบกล่องข้อมูลไปกับตอนต่อ (handshake) กล่องนั้นชื่อ <C>auth</C> — ไม่ต้องส่งเป็น event ทีหลัง</>}
        visual={<HandshakeAuth step="carry" />}
      />

      <Explain
        id="41-004"
        section={T1}
        phase="know"
        title={<>server จดชื่อไว้คู่กับสาย</>}
        body={<>server เก็บ <C>auth</C> ไว้กับ socket นั้น <C>whoami</C> ถามเมื่อไรก็ตอบ <C>x</C> โดยไม่ต้องถามเราอีก</>}
        visual={<HandshakeAuth step="ask" />}
      />

      <Explain
        id="41-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ auth</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วน: ที่วาง option, ชื่อ <C>auth</C>, object ที่ส่ง, ที่ server อ่าน</>}
        visual={<HandshakeAuth step="numbered" />}
      />

      <Explain
        id="41-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ที่วาง: option ตัวที่สองของ io()</>}
        body={<><C>io(url, option)</C> — ตัวที่สองคือกล่องใส่ options ของ socket; <C>reconnection: false</C> ที่ให้มาก็อยู่ในกล่องนี้</>}
        visual={<HandshakeAuth step="numbered" highlight={1} />}
      />

      <Anatomy
        id="41-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 รูปของ io() ที่แนบ auth</>}
        pieces={[
          { text: 'io(' },
          { text: '`${url}/lesson41`', n: 1 },
          { text: ', { ' },
          { text: 'auth', n: 2 },
          { text: ': ' },
          { text: "{ name: 'x' }", n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>ที่อยู่ server รวมชื่อ namespace</>,
          <>ชื่อ option ที่ไปกับตอนต่อ</>,
          <>ข้อมูลที่แนบไป server อ่านที่ <C>handshake.auth</C></>,
        ]}
      />

      <Explain
        id="41-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ข้อมูล: object ที่อ่านตามชื่อ</>}
        body={<><C>auth</C> รับ object ฟิลด์ข้างในคือสิ่งที่ server อ่าน เช่น <C>name</C> ต้องสะกดตรงกับที่ server ขอ</>}
        visual={<HandshakeAuth step="numbered" highlight={3} />}
      />

      <Code
        id="41-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ฝั่ง server: อ่านที่ handshake.auth</>}
        body={<>server อ่านตอนสายเข้าที่ <C>client.handshake.auth.name</C> — บทนี้ให้มาแล้ว ยังไม่ได้ตรวจ</>}
        snippet="server"
        lines={[[14, 21]]}
        highlight={[[15, 15]]}
      />

      <Example
        id="41-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>แนบ <C>name: 'x'</C> ไปกับ handshake ผลรันจริง <C>whoami</C> ตอบ <C>x</C></>}
        snippet="example"
        lines={[[21, 22]]}
        highlight={[[22, 22]]}
      />

      <Explain
        id="41-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไปไม่มี error ขึ้น server แค่ตอบ <C>(ไม่มีชื่อ)</C> หรือตอบชื่อเก่า อ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="41-012"
        section={T1}
        phase="watchout"
        title={<>ส่ง auth เป็น string แทน object</>}
        symptom={<><C>whoami</C> ตอบ <C>(ไม่มีชื่อ)</C></>}
        cause={<>ไม่มี <C>handshake.auth.name</C> เพราะ <C>auth</C> เป็น string</>}
        fix={<>ส่งเป็น object ที่มีชื่อฟิลด์</>}
        visual={<HandshakeAuth step="carry" wrong="string" />}
      />

      <Error
        id="41-013"
        section={T1}
        phase="watchout"
        title={<>แก้ auth หลังต่อแล้วไม่มีผล</>}
        symptom={<>สมุดยังเป็นชื่อเดิม <C>whoami</C> ตอบชื่อเก่า</>}
        cause={<><C>auth</C> ไปกับตอนต่อครั้งเดียว</>}
        fix={<>ตัดสายเดิม แล้วต่อใหม่ด้วย <C>io()</C> ที่แนบชื่อใหม่</>}
        visual={<HandshakeAuth step="later" wrong="changed" />}
      />

      <Summary
        id="41-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>แนบชื่อไปกับตอนต่อด้วย <C>auth</C></>,
          <>server อ่านที่ <C>handshake.auth</C></>,
          <>บท 42: <C>server.use</C> ด่านตรวจตอนต่อ</>,
          <>แบบฝึก: <C>lessons/41-auth-option</C></>,
        ]}
        visual={<HandshakeAuth step="ask" />}
      />

      <Sources
        id="41-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-options/#auth">Socket.IO docs: Client options (auth)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#sockethandshake">Socket.IO docs: The Socket instance (handshake)</A>,
          <A href="https://socket.io/docs/v4/middlewares/#sending-credentials">Socket.IO docs: Middlewares (sending credentials)</A>,
        ]}
      />
    </Deck>
  );
}
