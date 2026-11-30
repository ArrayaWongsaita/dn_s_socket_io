import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ChatMap, Silence } from '../visuals/part-15';
import { listings, meta, outputs } from './part-15.data';

const T0 = 'store และรายชื่อห้อง';
const T1 = 'เข้าห้อง: room:join';
const T2 = 'ส่งข้อความในห้อง: chat:send';
const T3 = 'รับข้อความและแสดงเวลา';
const T4 = 'รอ ack มีเส้นตาย';

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="15-001" section="Opening" title={<>ห้องแชท</>} body={<>Alice กับ Bob คุยกันใน General ส่วน Carol อยู่ Random</>} visual={<ChatMap mode="send" />} />
      <Objectives
        id="15-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เข้าห้องด้วย <C>room:join</C> ได้ ack และทั้งห้องรู้</>,
          <>ส่งข้อความได้เฉพาะห้องที่อยู่</>,
          <>ใส่ชื่อคนส่งจาก server ไม่ใช่จาก body</>,
          <>รอ ack แบบมีเส้นตาย หน้าเว็บไม่ค้าง</>,
        ]}
      />

      <Topic id="15-003" section={T0} title={<>{T0}</>} visual={<Flow steps={['connect', 'room:list', 'rooms']} />} />
      <Code
        id="15-004"
        section={T0}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>หน้าเว็บอ่าน state จาก <C>useLesson</C> แล้วเรียก actions ด้านล่าง ข้อ 3 อยู่ใน <C>sendMessage</C> บรรทัด 93</>}
        snippet="store"
        lines={[[20, 31]]}
      />
      <Code
        id="15-005"
        section={T0}
        phase="parts"
        title={<>room:list ขอรายชื่อห้อง</>}
        body={<><C>socket.timeout(ms).emitWithAck('room:list')</C> ขอรายชื่อทุกห้อง ใช้ใน <C>listRooms</C> ที่ <C>client.ts:62</C> ฝั่ง server ตอบใน <C>list</C> ด้านล่าง</>}
        snippet="server"
        lines={[[85, 88]]}
      />
      <Example
        id="15-006"
        section={T0}
        phase="example"
        title={<>listRooms: ถามแบบมีเส้นตาย</>}
        body={<>หลังต่อติด <C>listRooms</C> ขอรายชื่อห้อง แล้วเก็บ ack ลง <C>rooms</C> ให้หน้าเว็บแสดงปุ่ม</>}
        snippet="listRooms"
        lines={[[61, 65]]}
      />

      <Topic id="15-007" section={T1} title={<>{T1}</>} body={<>ขอเข้า ได้คำตอบ ทั้งห้องรู้</>} visual={<ChatMap mode="rooms" />} />
      <Explain
        id="15-008"
        section={T1}
        phase="know"
        title={<>Alice ขอเข้า General</>}
        body={<>Alice ส่ง <C>room:join</C> server ใส่ socket เข้าห้อง แล้วบอก<B>ทุกคนในห้อง</B> รวม Alice เองว่า "Alice เข้าห้อง" ทาง <C>chat:message</C></>}
        visual={<ChatMap mode="join" />}
      />
      <Example
        id="15-009"
        section={T1}
        phase="know"
        title={<>ชื่อในข้อความมาจากไหน</>}
        body={<>middleware แบบบท 14 ติดผู้ใช้ไว้กับ socket ที่ต่อติด ให้ <C>userOf</C> อ่านใน handler ส่วน Mallory ใช้ token ที่ server ไม่รู้จัก</>}
        snippet="authRun"
        lines={[[73, 76]]}
        highlight={[[75, 75]]}
      />
      <Anatomy
        id="15-010"
        section={T1}
        phase="parts"
        title={<>room:join ขอเข้าห้อง</>}
        body={<>ใช้ใน <C>enterRoom</C> ที่ <C>client.ts:74</C> รับที่ <C>onJoin</C> ข้อ 1</>}
        pieces={[
          { text: 'socket.timeout(ms)' },
          { text: '.emitWithAck(' },
          { text: "'room:join'", n: 1 },
          { text: ', ' },
          { text: '{ room: roomName }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ขอเข้าห้อง ได้ ack พร้อมชื่อห้อง</>,
          <>ชื่อห้องที่อยากเข้า</>,
        ]}
      />
      <Explain
        id="15-011"
        section={T1}
        phase="parts"
        title={<>ack: ตอบคนขอคนเดียว</>}
        body={<>ค่าที่ handler return เดินกลับไปหา Alice คนเดียว: <C>{'{ ok: true, room }'}</C> หน้าเว็บรู้ว่าเข้าห้องไหนแล้ว</>}
        visual={<ChatMap mode="ack" />}
      />
      <Anatomy
        id="15-012"
        section={T1}
        phase="parts"
        title={<>room:leave ขอออกจากห้องเดิม</>}
        body={<>ใช้ใน <C>enterRoom</C> ที่ <C>client.ts:73</C> ก่อนขอเข้าห้องใหม่</>}
        pieces={[
          { text: 'socket.timeout(ms)' },
          { text: '.emitWithAck(' },
          { text: "'room:leave'", n: 1 },
          { text: ', ' },
          { text: '{ room: roomName }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ขอออก ได้ ack <C>{'{ ok: true, room }'}</C></>,
          <>ชื่อห้องเดิม</>,
        ]}
      />
      <Explain
        id="15-013"
        section={T1}
        phase="parts"
        title={<>to(room): บอกทั้งห้อง</>}
        body={<><C>this.server.to(room)</C> ถึงทุกคนในห้อง รวมคนที่เพิ่งเข้า ข้อความสร้างด้วย <C>makeMessage</C> โดย <C>from</C> เป็น <C>SYSTEM</C></>}
        visual={<ChatMap mode="system" />}
      />
      <Output
        id="15-014"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: ใครได้ข่าว</>}
        body={<>check ข้อ 1: Alice ได้ ack และข่าวของตัวเอง Bob เข้าตามมา Carol อยู่ Random จึงไม่ได้ข่าวของ General</>}
        snippet="joinRun"
      />
      <Error
        id="15-015"
        section={T1}
        phase="watchout"
        title={<>ส่งข่าวก่อน join</>}
        symptom={<>Alice ไม่ได้ "Alice เข้าห้อง"</>}
        cause={<>ตอน emit Alice ยังไม่อยู่ในห้อง</>}
        fix={<>join ก่อน แล้วค่อยส่ง</>}
        visual={<ChatMap mode="early" />}
      />

      <Topic id="15-016" section={T2} title={<>{T2}</>} body={<>พูดได้เฉพาะห้องที่อยู่ ด้วยชื่อจริง</>} visual={<ChatMap mode="send" trace={false} />} />
      <Explain
        id="15-017"
        section={T2}
        phase="know"
        title={<>Bob พูดใน General</>}
        body={<>Bob ส่ง <C>chat:send</C> server ตรวจว่า Bob อยู่ห้องนั้น ใส่ชื่อ แล้วส่ง <C>chat:message</C> ถึง Alice กับ Bob Carol ไม่ได้</>}
        visual={<ChatMap mode="send" />}
      />
      <Code
        id="15-018"
        section={T2}
        phase="know"
        title={<>ข้อความต้องมี 1 ถึง 500 ตัวอักษร</>}
        body={<><C>SendMessageDto</C> ให้ ValidationPipe ตรวจ <C>text</C> ก่อนถึง <C>onSend</C> ด้วยกฎแบบบท 10 บทนี้จำกัดที่ 500 ตัว</>}
        snippet="server"
        lines={[[48, 52]]}
        highlight={[[50, 50]]}
      />
      <Code
        id="15-019"
        section={T2}
        phase="parts"
        title={<>@IsIn จำกัดค่าที่รับได้</>}
        body={<><C>@IsIn(allowedValues)</C> ให้ field ตรงกับค่าในรายการ <C>RoomDto</C> และ <C>SendMessageDto</C> ใช้ <C>ROOMS</C> ที่ <C>server.ts:39, 45</C></>}
        snippet="server"
        lines={[[25, 26], [38, 40], [44, 46]]}
        highlight={[[39, 39], [45, 45]]}
      />
      <Anatomy
        id="15-020"
        section={T2}
        phase="parts"
        title={<>chat:send ขอส่งข้อความเข้าห้อง</>}
        body={<>ข้อ 3 ใน <C>sendMessage</C> ได้ <C>{'{ ok: true }'}</C> หรือ <C>{'{ ok: false, error }'}</C> จาก <C>onSend</C> ที่ <C>server.ts:115</C></>}
        pieces={[
          { text: 'socket.timeout(ms)' },
          { text: '.emitWithAck(' },
          { text: 'eventName', n: 1 },
          { text: ', ' },
          { text: 'payload', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ใช้ชื่อ <C>chat:send</C></>,
          <>ส่ง <C>{'{ room, text }'}</C></>,
        ]}
      />
      <Explain
        id="15-021"
        section={T2}
        phase="parts"
        title={<>from: ป้ายที่ socket</>}
        body={<>ชื่อคนส่งมาจาก <C>client.data.user</C> ที่ middleware ติดไว้ body ใส่ <C>from</C> มาก็ไม่ใช้</>}
        visual={<ChatMap mode="stamp" />}
      />
      <Explain
        id="15-022"
        section={T2}
        phase="parts"
        title={<>client.rooms: อยู่ห้องนี้จริงไหม</>}
        body={<>ใน <C>onSend</C> ข้อ 2 ตรวจด้วย <C>client.rooms.has(roomName)</C> ถ้า Carol ขอส่งเข้า General จะได้ <C>{'{ ok: false, error }'}</C> และข้อความไม่ถูกส่ง</>}
        visual={<ChatMap mode="outsider" />}
      />
      <Output
        id="15-023"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: ส่งได้ แอบอ้างไม่ได้ คนนอกไม่ได้</>}
        body={<>check ข้อ 2: Bob ส่งได้ แอบใส่ <C>from: 'Alice'</C> ก็ยังเป็น Bob ส่วน Carol ส่งเข้า General ไม่ได้</>}
        snippet="sendRun"
      />
      <Error
        id="15-024"
        section={T2}
        phase="watchout"
        title={<>ลืมตรวจห้อง</>}
        symptom={<>Carol พูดเข้า General ได้</>}
        cause={<>server ส่งเข้าห้องไหนก็ได้ ไม่ดูว่าใครส่ง</>}
        fix={<>ตรวจ <C>client.rooms</C> ก่อน emit</>}
        visual={<ChatMap mode="leak" />}
      />

      <Topic id="15-025" section={T3} title={<>{T3}</>} visual={<ChatMap mode="system" />} />
      <Code
        id="15-026"
        section={T3}
        phase="know"
        title={<>socket.on('chat:message') รับข้อความ</>}
        body={<><C>socket.on(event, handler)</C> ใน <C>start</C> ที่ <C>client.ts:45</C> เก็บ <C>{'{ room, from, text, at }'}</C> หน้าเว็บกรองตามห้องที่ <C>page.tsx:57</C></>}
        snippet="store"
        lines={[[42, 45]]}
        highlight={[[45, 45]]}
      />
      <Code
        id="15-027"
        section={T3}
        phase="parts"
        title={<>makeMessage สร้างข้อความรูปเดียวกัน</>}
        body={<><C>makeMessage(roomName, sender, text)</C> สร้าง <C>{'{ room, from, text, at }'}</C> ใช้ใน <C>onLeave</C> ที่ <C>server.ts:106</C> เพื่อบอกว่ามีคนออก</>}
        snippet="server"
        lines={[[33, 35], [106, 106]]}
      />
      <Explain
        id="15-028"
        section={T3}
        phase="parts"
        title={<>toISOString() เก็บเวลาที่ server</>}
        body={<><C>date.toISOString()</C> แปลงเวลาเป็นข้อความ ISO แบบ UTC ใน <C>makeMessage</C> ที่ <C>server.ts:34</C> ใช้ <C>new Date()</C> เก็บเวลาปัจจุบันใน <C>at</C></>}
      />
      <Code
        id="15-029"
        section={T3}
        phase="parts"
        title={<>toLocaleTimeString() แสดงเวลาของแท็บ</>}
        body={<><C>new Date(isoTime).toLocaleTimeString()</C> อ่านเวลา ISO แล้วแสดงเวลาท้องถิ่นของผู้ใช้ <C>ChatRooms</C> ใช้กับ <C>m.at</C> ที่ <C>page.tsx:78</C></>}
        snippet="page"
        lines={[[78, 78]]}
      />

      <Topic id="15-030" section={T4} title={<>{T4}</>} body={<>server ไม่ตอบ หน้าเว็บต้องไม่ค้าง</>} visual={<Silence />} />
      <Explain
        id="15-031"
        section={T4}
        phase="know"
        title={<>text ว่าง: ไม่มี ack</>}
        body={<>DTO ไม่ผ่าน handler ไม่ถูกเรียก Alice ได้ <C>exception</C> แทน ack คำถามจึง<B>ไม่มีคำตอบ</B> ถ้าไม่ตั้งเส้นตายก็รอไปตลอด</>}
        visual={<Silence mode="trace" />}
      />
      <Example
        id="15-032"
        section={T4}
        phase="know"
        title={<>ผลรันจริง: exception แทน ack</>}
        body={<>ตัวอย่างใน check: ส่ง text ว่าง รอ 500 ms ไม่มี ack แต่ได้ <C>exception</C> พร้อมกฎที่ผิด</>}
        snippet="exceptionRun"
        lines={[[77, 83]]}
      />
      <Explain
        id="15-033"
        section={T4}
        phase="parts"
        title={<>timeout(ms): เส้นตาย</>}
        body={<><C>socket.timeout(ms)</C> ก่อน <C>emitWithAck</C> ครบเวลาแล้วไม่มี ack จะ reject ข้อ 3 ใน <C>sendMessage</C> ที่ <C>client.ts:93</C> ใช้ 2 วินาที</>}
        visual={<Silence mode="deadline" />}
      />
      <Explain
        id="15-034"
        section={T4}
        phase="parts"
        title={<>catch: หมดเวลาก็เป็นคำตอบ</>}
        body={<>ใช้ <C>try/catch</C> จับ reject จากการรอ ack แล้วแปลงเป็น <C>SendReply</C> ที่หน้าเว็บแสดงได้ ฝึกใน <C>sendMessage</C> ที่ <C>client.ts:93</C></>}
        visual={<Silence mode="catch" />}
      />
      <Output
        id="15-035"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: server เงียบ</>}
        body={<>check ข้อ 3: server ตอบก็ได้ ack ตามนั้น server เงียบได้ <C>NO_ANSWER</C> หลังรอ 2 วินาที</>}
        snippet="timeoutRun"
      />
      <Error
        id="15-036"
        section={T4}
        phase="watchout"
        title={<>emitWithAck ไม่มีเส้นตาย</>}
        symptom={<>กดส่งแล้วหน้าเงียบ ไม่มีอะไรขึ้น</>}
        cause={<>รอ ack ที่ไม่มีวันมา</>}
        fix={<><C>timeout</C> + <C>catch</C></>}
        visual={<Silence mode="hang" />}
      />

      <Steps
        id="15-037"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · <C>join</C> + ack + <C>to(room)</C> (สไลด์ 10–11, 13)</>,
          <>ข้อ 2 · <C>rooms.has</C> + <C>from</C> (20–22)</>,
          <>ข้อ 3 · <C>chat:send</C> + <C>timeout</C> + <C>catch</C> (20, 33–34)</>,
        ]}
      />
      <Steps
        id="15-038"
        section="Closing"
        title={<>ลงมือทำบท 15</>}
        items={[
          <>เปิด <C>lessons/15-chat-rooms/</C></>,
          <><C>server.ts</C> ข้อ 1-2, <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียนคำตอบ</>,
          <><C>pnpm chapter 15</C></>,
          <><C>pnpm dev</C> เปิดสามแท็บ Alice Bob Carol</>,
        ]}
      />
      <Output id="15-039" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="15-040" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="15-041"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>join</C> + ack + <C>to(room)</C> บอกทั้งห้อง</>,
          <>ตรวจ <C>client.rooms</C> ชื่อจาก <C>data.user</C></>,
          <><C>timeout</C> + <C>catch</C> หน้าไม่ค้าง</>,
          <>บท 16: เก็บข้อความลงฐานข้อมูล</>,
        ]}
        visual={<ChatMap mode="next" />}
      />
      <Sources
        id="15-042"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://socket.io/docs/v4/client-api/#sockettimeoutvalue">Socket.IO: socket.timeout()</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketrooms">Socket.IO: Server socket instance (rooms)</A>,
          <A href="https://docs.nestjs.com/websockets/pipes">NestJS: Pipes (WebSockets)</A>,
        ]}
      />
    </Deck>
  );
}
