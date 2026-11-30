import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Checkin, Stamp } from '../visuals/part-14';
import { listings, meta, outputs } from './part-14.data';

const T1 = 'ส่ง token ไปกับ handshake';
const T2 = 'ด่านตรวจ: server.use';
const T3 = 'ชื่อ, token และผู้ใช้ในแท็บ';
const T4 = 'socket.data.user: ชื่อมาจาก server';

const userSteps = ['ชื่อ', 'token', 'ผู้ใช้ในแท็บ'];

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="14-001" section="Opening" title={<>ระบุตัวตนตอน handshake</>} body={<>บอกครั้งเดียวตอนต่อ ว่าแท็บนี้เป็นใคร</>} visual={<Checkin mode="trace" />} />
      <Objectives
        id="14-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่ง token ใน <C>auth</C></>,
          <>ตั้งด่านด้วย <C>server.use</C></>,
          <>รับ <C>connect_error</C></>,
          <>ใช้ชื่อจาก <C>client.data.user</C> ไม่ใช่จาก body</>,
        ]}
      />

      <Topic id="14-003" section={T1} title={<>{T1}</>} body={<>บอกครั้งเดียว ตอนต่อ</>} visual={<Checkin />} />
      <Explain
        id="14-004"
        section={T1}
        phase="know"
        title={<>Alice บอกว่าเป็นใครตอนต่อ</>}
        body={<>แท็บต่อ <C>/lesson14</C> พร้อม <C>token-alice</C> <B>ครั้งเดียว</B> ด่านตรวจก่อนให้เข้า ข้อความหลังจากนั้นไม่ต้องแนบ token อีก</>}
        visual={<Checkin mode="trace" />}
      />
      <Code
        id="14-005"
        section={T1}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<><C>useLesson</C> เก็บ socket, ผลการต่อ, ข้อความที่รับ ข้อ 3 อยู่ใน <C>start</C> บรรทัด 34 หน้าเว็บเรียก <C>connect</C> ทีหลัง</>}
        snippet="store"
        lines={[[15, 23]]}
      />
      <Explain
        id="14-006"
        section={T1}
        phase="parts"
        title={<>auth: ตั๋วที่ติดไปกับ handshake</>}
        body={<><C>io(endpoint, {'{ auth: payload }'})</C> ส่งข้อมูลยืนยันตัวตนตอนต่อ บทนี้ส่ง token ใน <C>start</C> ข้อ 3 (<C>client.ts:34</C>)</>}
        visual={<Checkin mode="auth" />}
      />
      <Anatomy
        id="14-007"
        section={T1}
        phase="parts"
        title={<>connect_error: อ่านเหตุที่ด่านไม่ให้เข้า</>}
        body={<><C>start</C> เก็บเหตุไว้ใน <C>outcome</C> (<C>client.ts:43–46</C>)</>}
        pieces={[
          { text: 'socket.once(' },
          { text: "'connect_error'", n: 1 },
          { text: ', (error) => handle(' },
          { text: 'error.message', n: 2 },
          { text: '))' },
        ]}
        items={[<>ฟังผลต่อไม่สำเร็จครั้งเดียว</>, <>อ่านข้อความที่ด่านส่งมา</>]}
      />
      <Output
        id="14-008"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: server เห็นอะไร</>}
        body={<>check ข้อ 3: server จิ๋วเห็น <C>auth</C> ส่วน <C>outcome</C> เก็บผู้ใช้ของ Alice หรือเหตุที่ Mallory ต่อไม่ได้</>}
        snippet="handshakeRun"
      />
      <Error
        id="14-009"
        section={T1}
        phase="watchout"
        title={<>ใส่ token ใน url (?token=...)</>}
        symptom={<>token โผล่ใน url ของการต่อ</>}
        cause={<>query เป็นส่วนของ url ที่ไปค้างใน log ได้</>}
        fix={<>ใส่ในตัวเลือก <C>auth</C></>}
        visual={<Checkin mode="query" />}
      />

      <Topic id="14-010" section={T2} title={<>{T2}</>} body={<>ทุก socket ผ่านด่านก่อน connect</>} visual={<Checkin mode="gate" />} />
      <Explain
        id="14-011"
        section={T2}
        phase="know"
        title={<>ด่านตัดสิน: เข้า หรือไม่เข้า</>}
        body={<>Alice มี token ที่รู้จัก ได้เข้า token ของ Mallory ใช้ไม่ได้ จึงถูก<B>ส่งกลับ</B> ด่านตรวจทุก socket ครั้งเดียวตอนต่อ</>}
        visual={<Checkin mode="both" />}
      />
      <Code
        id="14-012"
        section={T2}
        phase="know"
        title={<>ลงทะเบียนด่านใน afterInit</>}
        body={<><C>namespace.use(middleware)</C> ตั้งด่านก่อนต่อ <C>afterInit</C> ใช้ที่ <C>server.ts:56</C> ส่ง <C>socket</C> กับ <C>next</C> ให้ <C>authenticate</C></>}
        snippet="server"
        lines={[[54, 57]]}
        highlight={[[56, 56]]}
      />
      <Explain
        id="14-013"
        section={T2}
        phase="parts"
        title={<>socket.handshake.auth: อ่านข้อมูลตอนต่อ</>}
        body={<><C>socket.handshake.auth[field]</C> อ่านค่าที่ client ส่งใน <C>auth</C> ข้อ 1 อ่านช่อง <C>token</C> ใน <C>authenticate</C> (<C>server.ts:64</C>)</>}
        visual={<Checkin mode="auth" />}
      />
      <Explain
        id="14-014"
        section={T2}
        phase="parts"
        title={<>next(): ให้ผ่าน</>}
        body={<>ใน <C>authenticate</C> ข้อ 1 (<C>server.ts:64</C>) ใช้ <C>next()</C> ให้ผ่านด่าน เมื่อผ่านครบ client ได้ <C>connect</C></>}
        visual={<Checkin mode="pass" />}
      />
      <Explain
        id="14-015"
        section={T2}
        phase="parts"
        title={<>next(new Error(message)) ปฏิเสธการต่อ</>}
        body={<>ใน <C>authenticate</C> ข้อ 1 (<C>server.ts:64</C>) ส่ง <C>Error</C> เข้า <C>next</C> แล้ว client ได้ <C>connect_error</C> พร้อมข้อความปฏิเสธ</>}
        visual={<Checkin mode="reject" />}
      />
      <Output
        id="14-016"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: Alice เข้า Mallory ไม่ได้</>}
        body={<>check ข้อ 1 ต่อสามแบบ: token ถูก, token ผิด, ไม่มี auth เลย</>}
        snippet="gateRun"
      />
      <Error
        id="14-017"
        section={T2}
        phase="watchout"
        title={<>ลืมเรียก next()</>}
        symptom={<>หน้าค้าง ไม่มีทั้ง <C>connect</C> และ <C>connect_error</C></>}
        cause={<>ด่านไม่ตัดสิน client จึงรอไปเรื่อยๆ</>}
        fix={<>ทุกทางเรียก <C>next</C> ครั้งเดียว</>}
        visual={<Checkin mode="hang" />}
      />
      <Output
        id="14-018"
        section={T2}
        phase="watchout"
        title={<>ผลรันจริง: ด่านที่เงียบ</>}
        body={<>ตัวอย่างใน check: middleware ไม่เรียก <C>next</C> รอ 1000 ms แล้วยังไม่ connected และไม่มี event ใดมาเลย</>}
        snippet="hangRun"
      />

      <Topic id="14-019" section={T3} title={<>{T3}</>} visual={<Flow steps={userSteps} />} />
      <Explain
        id="14-020"
        section={T3}
        phase="know"
        title={<>tokenFor: แปลงชื่อเป็น token ของบทนี้</>}
        body={<><C>tokenFor(name)</C> สร้าง token จำลองจากชื่อ เขียนไว้ที่ <C>client.ts:83–85</C> หน้าเว็บเรียกใช้ใน <C>HandshakeAuthLesson</C> (<C>page.tsx:20</C>)</>}
        visual={<Flow steps={userSteps} highlight={1} />}
      />
      <Anatomy
        id="14-021"
        section={T3}
        phase="parts"
        title={<>Object.hasOwn: คีย์นี้อยู่ในตารางไหม</>}
        body={<><C>findUser</C> ใช้ที่ <C>server.ts:34</C> ก่อนคืนผู้ใช้</>}
        pieces={[
          { text: 'Object.hasOwn(' },
          { text: 'table', n: 1 },
          { text: ', ' },
          { text: 'key', n: 2 },
          { text: ')' },
        ]}
        items={[<>object ที่เก็บข้อมูล</>, <>ได้ true ถ้าคีย์นี้อยู่ใน object เอง</>]}
      />
      <Explain
        id="14-022"
        section={T3}
        phase="parts"
        title={<>saveCurrentUser: จำผู้ใช้ที่ server ยืนยัน</>}
        body={<><C>saveCurrentUser(user)</C> จำผู้ใช้ในแท็บ ส่ง <C>null</C> เพื่อล้าง ใช้ใน <C>logOutcome</C> (<C>page.tsx:37, 40</C>)</>}
        visual={<Flow steps={userSteps} highlight={2} />}
      />
      <Explain
        id="14-023"
        section={T3}
        phase="parts"
        title={<>useCurrentUser: อ่านผู้ใช้ที่แท็บจำไว้</>}
        body={<><C>useCurrentUser()</C> คืนผู้ใช้ที่จำไว้หรือ <C>null</C> ใช้ตั้งชื่อเริ่มต้นใน <C>HandshakeAuthLesson</C> (<C>page.tsx:17–19</C>)</>}
        visual={<Flow steps={userSteps} highlight={0} />}
      />
      <Example
        id="14-024"
        section={T3}
        phase="example"
        title={<>ตาราง token: findUser</>}
        body={<>คืนผู้ใช้เมื่อ token ตรงกับคีย์ที่อยู่ในตาราง ค่าอื่นได้ <C>null</C></>}
        snippet="findUser"
        lines={[[22, 23], [32, 36]]}
      />

      <Topic id="14-025" section={T4} title={<>{T4}</>} body={<>ผ่านด่านแล้ว ป้ายชื่อติดไปกับ socket</>} visual={<Stamp />} />
      <Explain
        id="14-026"
        section={T4}
        phase="know"
        title={<>Bob พิมพ์ server ใส่ชื่อให้</>}
        body={<>Bob ส่งแค่ <C>text</C> server ดูป้ายที่ socket ของ Bob แล้วส่ง <C>said</C> พร้อม <C>from: 'Bob'</C> ถึงทุกคน</>}
        visual={<Stamp mode="trace" />}
      />
      <Code
        id="14-027"
        section={T4}
        phase="know"
        title={<>whoami และ say ไม่ถามชื่อจาก client</>}
        body={<><C>whoami</C> ตอบจาก <C>client.data.user</C> ส่วน <C>onSay</C> ให้ <C>stamp</C> (ข้อ 2) ใส่ชื่อ แล้วส่งถึงทุกคน</>}
        snippet="server"
        lines={[[71, 74], [77, 82]]}
        highlight={[[71, 71]]}
      />
      <Explain
        id="14-028"
        section={T4}
        phase="parts"
        title={<>socket.data: กล่องของ server</>}
        body={<><C>authenticate</C> เขียนลง <C>socket.data[field]</C> (<C>server.ts:64</C>) แล้ว <C>stamp</C> อ่าน <C>client.data[field]</C> (89) ช่องของบทนี้คือ <C>user</C></>}
        visual={<Stamp mode="data" />}
      />
      <Anatomy
        id="14-029"
        section={T4}
        phase="parts"
        title={<>timeout กับ emit: รับ ack ผ่าน callback</>}
        body={<><C>whoAmI</C> ใช้ที่ <C>client.ts:65</C></>}
        pieces={[
          { text: 'socket.timeout(' },
          { text: 'ms', n: 1 },
          { text: ').emit(' },
          { text: 'event', n: 2 },
          { text: ', ' },
          { text: '(error, reply) => …', n: 3 },
          { text: ')' },
        ]}
        items={[<>เวลารอ ack (ms)</>, <>ชื่อ event ที่ส่ง</>, <>หมดเวลาหรือสายหลุดดู error ถ้าได้ ack อ่าน reply</>]}
      />
      <Example
        id="14-030"
        section={T4}
        phase="example"
        title={<>whoAmI: ถามว่าเราเป็นใคร</>}
        body={<>ตัวอย่างใน action <C>whoAmI</C>: ถาม <C>whoami</C> แล้วเก็บคำตอบลง <C>outcome</C></>}
        snippet="whoAmI"
        lines={[[65, 69]]}
      />
      <Output
        id="14-031"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: Bob แอบอ้างไม่ได้</>}
        body={<>check ข้อ 2: ส่งปกติได้ <C>from: 'Bob'</C> แอบใส่ <C>from: 'Alice'</C> มาก็ยังได้ Bob</>}
        snippet="stampRun"
      />
      <Error
        id="14-032"
        section={T4}
        phase="watchout"
        title={<>เชื่อ from ใน body</>}
        symptom={<>ใครก็แอบอ้างเป็นคนอื่นได้</>}
        cause={<>body มาจาก client พิมพ์อะไรมาก็ได้</>}
        fix={<>ใช้ชื่อจาก <C>client.data.user</C></>}
        visual={<Stamp mode="spoof" />}
      />

      <Steps
        id="14-033"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 ตรวจ token แล้วเก็บผู้ใช้ (สไลด์ 13–15, 24, 28)</>,
          <>ข้อ 2 อ่านผู้ใช้จาก <C>client.data</C> (28)</>,
          <>ข้อ 3 ส่ง <C>auth</C> (06) ดู <C>connect_error</C> (07)</>,
        ]}
      />
      <Steps
        id="14-034"
        section="Closing"
        title={<>ลงมือทำบท 14</>}
        items={[
          <>เปิด <C>lessons/14-handshake-auth/</C></>,
          <><C>server.ts</C> ข้อ 1–2, <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียนคำตอบ</>,
          <>รัน <C>pnpm chapter 14</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ คนละคน</>,
        ]}
      />
      <Output id="14-035" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="14-036" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="14-037"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>token ไปกับ handshake ใน <C>auth</C></>,
          <><C>server.use</C> + <C>next</C> ไม่ผ่านได้ <C>connect_error</C></>,
          <>ชื่อคนส่งมาจาก <C>client.data.user</C></>,
          <>บท 15: ห้องแชทชื่อจริง</>,
        ]}
        visual={<Stamp mode="next" />}
      />
      <Sources
        id="14-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/middlewares/">Socket.IO: Middlewares</A>,
          <A href="https://socket.io/docs/v4/client-options/#auth">Socket.IO: Client options (auth)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketdata">Socket.IO: Server socket instance (socket.data)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
