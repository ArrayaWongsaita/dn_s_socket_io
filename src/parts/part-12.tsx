import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { GatewayMap } from '../visuals/part-04';
import { AskRooms, Rooms } from '../visuals/part-12';
import { listings, meta, outputs } from './part-12.data';

const T1 = 'เข้าห้องและออก';
const T2 = 'ส่งเข้าห้อง: to(room)';
const T3 = 'ฝั่ง browser: ขอเข้าห้องด้วย ack';

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="12-001" section="Opening" title={<>Rooms</>} body={<>จัดแท็บเป็นกลุ่ม แล้วส่งถึงเฉพาะกลุ่ม</>} visual={<Rooms />} />
      <Objectives
        id="12-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เข้าและออกห้องด้วย <C>join</C> / <C>leave</C></>,
          <>ส่งถึงเฉพาะคนในห้องด้วย <C>to(room)</C></>,
          <>รู้ว่าห้อง<B>อยู่ที่ server เท่านั้น</B></>,
          <>ขอเข้าห้องจาก browser แล้วเก็บ ack ลง store</>,
        ]}
      />

      <Topic id="12-003" section={T1} title={<>{T1}</>} body={<>ห้องคือรายชื่อกลุ่มที่ server จดไว้</>} visual={<Rooms />} />
      <Explain
        id="12-004"
        section={T1}
        phase="know"
        title={<>A ขอเข้าห้อง red</>}
        body={<>A ส่ง <C>room:join</C> พร้อม <C>{"{ room: 'red' }"}</C> แล้ว server จด A ไว้ในกลุ่ม red ห้องที่ยังไม่มี <B>ถูกสร้างให้เอง</B></>}
        visual={<Rooms mode="join" />}
      />
      <Code
        id="12-005"
        section={T1}
        phase="know"
        title={<>gateway บท 12: mine และ onJoin</>}
        body={<>ตัวอย่าง <C>mine</C> ตอบ <C>[...client.rooms]</C> เป็น ack ส่วน <C>onJoin</C> ตรวจชื่อห้องแล้วเรียก <C>join</C> (ข้อ 1)</>}
        snippet="server"
        lines={[[53, 56], [59, 63], [67, 68]]}
        highlight={[[55, 55]]}
      />
      <Anatomy
        id="12-006"
        section={T1}
        phase="parts"
        title={<><C>client.join(room)</C>: ใส่ socket เข้าห้อง</>}
        body={<>ใน <C>server.ts</C> <C>client</C> คือ socket ของแท็บ · ข้อ 1 method <C>join</C> บรรทัด 72–78</>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.join(' },
          { text: 'room', n: 2 },
          { text: ')' },
        ]}
        items={[<>socket ของแท็บนั้น</>, <>ชื่อห้องที่ขอเข้า</>]}
      />
      <Explain
        id="12-007"
        section={T1}
        phase="parts"
        title={<><C>client.rooms</C>: ห้องที่ socket อยู่</>}
        body={<>Set ของชื่อห้อง · อ่าน <C>[...client.rooms]</C> ที่ <C>mine</C> :55 · เช็ค <C>has(room)</C> ที่ <C>onSay</C> :96 · มีห้อง id ตัวเองเสมอ</>}
        visual={<Rooms mode="own" />}
      />
      <Explain
        id="12-008"
        section={T1}
        phase="parts"
        title={<><C>client.leave(room)</C>: ออกจากห้อง</>}
        body={<>onLeave (ให้มา) เรียก <C>client.leave(room)</C> แล้วตอบห้องที่เหลือ <C>server.ts:85</C> · หลุดแล้วออกจากทุกห้องเอง</>}
        visual={<Rooms mode="leave" />}
      />
      <Output
        id="12-009"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: ack ของ room:join</>}
        body={<>check ข้อ 1: A เข้า red ได้ห้อง id กับ red, B ที่อยู่ก่อนได้ <C>room:joined</C> แล้ว A เข้า blue ต่อได้สามห้อง</>}
        snippet="joinRun"
      />
      <Error
        id="12-010"
        section={T1}
        phase="watchout"
        title={<>เปลี่ยนห้องแต่ลืม leave</>}
        symptom={<>B ไป blue แล้วยังได้ข้อความของ red</>}
        cause={<>แท็บอยู่ได้หลายห้องพร้อมกัน</>}
        fix={<><C>leave</C> ห้องเดิมก่อนเข้าห้องใหม่</>}
        visual={<Rooms mode="forgot" />}
      />

      <Topic id="12-011" section={T2} title={<>{T2}</>} body={<>เลือกห้องก่อน แล้ว emit</>} visual={<Rooms mode="say" />} />
      <Explain
        id="12-012"
        section={T2}
        phase="know"
        title={<>A พูดใน red: ถึง A กับ B</>}
        body={<>A ส่ง <C>room:say</C> แล้ว server ส่ง <C>room:said</C> ถึงทุกคนในห้อง red <B>รวม A</B> ส่วน C อยู่ blue ไม่ได้</>}
        visual={<Rooms mode="say" trace />}
      />
      <Code
        id="12-013"
        section={T2}
        phase="know"
        title={<>onSay: ตรวจก่อนส่ง</>}
        body={<><C>onSay</C> (ให้มา) ตรวจ body และตรวจว่าคนพูดอยู่ในห้องนั้นจริง แล้วจึงเรียก <C>say</C> (ข้อ 2)</>}
        snippet="server"
        lines={[[91, 99]]}
        highlight={[[96, 96]]}
      />
      <Explain
        id="12-014"
        section={T2}
        phase="parts"
        title={<><C>this.server.to(room)</C>: ผู้รับคือห้อง</>}
        body={<><C>this.server.to(room).emit(event, payload)</C> · ข้อ 2 method <C>say</C> <C>server.ts:103–107</C> · ถึงทุกคนในห้องรวมคนส่ง</>}
        visual={<Rooms mode="say" highlight="server" />}
      />
      <Explain
        id="12-015"
        section={T2}
        phase="parts"
        title={<><C>client.to(room)</C>: ในห้องยกเว้นคนส่ง</>}
        body={<><C>client.to(room).emit(event, payload)</C> ถึงคนในห้องยกเว้นคนส่ง · onJoin ใช้ที่ <C>server.ts:66</C></>}
        visual={<Rooms mode="others" trace />}
      />
      <Code
        id="12-016"
        section={T2}
        phase="parts"
        title={<><C>socket.on('room:said')</C>: รับข้อความของห้อง</>}
        body={<>รูปแบบ <C>socket.on(event, handler)</C> · ฟัง <C>room:said</C> ที่ <C>start</C> <C>client.ts:50</C> · เก็บ <C>said</C> 8 อันใหม่สุดอยู่ต้น</>}
        snippet="store"
        lines={[[47, 48], [50, 50]]}
        highlight={[[50, 50]]}
      />
      <Output
        id="12-017"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: ใครได้ room:said</>}
        body={<>check ข้อ 2: A พูดแล้ว A กับ B ได้ C พูดเข้า red ถูกปฏิเสธ B ออกแล้วไม่ได้อีก</>}
        snippet="sayRun"
      />
      <Error
        id="12-018"
        section={T2}
        phase="watchout"
        title={<>ไม่ตรวจว่าคนพูดอยู่ในห้อง</>}
        symptom={<>C จาก blue พูดเข้า red ได้</>}
        cause={<>server ส่งเข้าห้องไหนก็ได้ คนส่งไม่ต้องอยู่ในห้อง</>}
        fix={<>ตรวจ <C>client.rooms.has(room)</C> ก่อนส่ง</>}
        visual={<Rooms mode="outsider" />}
      />

      <Topic id="12-019" section={T3} title={<>{T3}</>} body={<>ห้องอยู่ที่ server เท่านั้น</>} visual={<AskRooms />} />
      <Explain
        id="12-020"
        section={T3}
        phase="know"
        title={<>browser มองไม่เห็นห้องของตัวเอง</>}
        body={<>รายชื่อห้องอยู่ที่ server แท็บต้อง<B>ถาม</B> แล้วได้คำตอบกลับมาเป็น ack แบบบท 09</>}
        visual={<AskRooms mode="trace" />}
      />
      <Code
        id="12-021"
        section={T3}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state: <C>socket</C>, <C>myId</C>, <C>rooms</C>, <C>said</C> · actions: <C>start</C>, <C>connect</C>, <C>join</C> (ข้อ 3), <C>leave</C>, <C>mine</C>, <C>say</C> · ข้อ 1–2 อยู่ server.ts</>}
        snippet="store"
        lines={[[23, 31]]}
      />
      <Explain
        id="12-022"
        section={T3}
        phase="parts"
        title={<><C>emitWithAck</C>: ถามแล้วรอ ack</>}
        body={<><C>await socket.emitWithAck(event, payload)</C> · <C>room:join</C> ที่ action <C>join</C> :64–74 · <C>room:mine</C> :82, <C>room:leave</C> :77, <C>room:say</C> :84</>}
        visual={<AskRooms mode="ask" />}
      />
      <Explain
        id="12-023"
        section={T3}
        phase="parts"
        title={<>ตัดห้อง id ของตัวเองออก</>}
        body={<>ack ได้ <C>{'{ rooms }'}</C> ให้ตัด <C>socket.id</C> ก่อนเก็บลง state · ได้ <C>{'{ error }'}</C> ให้คืนตามเดิม</>}
        visual={<AskRooms mode="filter" />}
      />
      <Example
        id="12-024"
        section={T3}
        phase="example"
        title={<><C>mine</C>: ถามว่าอยู่ห้องไหน</>}
        body={<>action <C>mine</C> (ให้มา) ส่ง <C>room:mine</C> แล้วรอ ack · ผลจริง: ได้ห้อง id ของ A ห้องเดียว และ browser ไม่มี join/rooms</>}
        snippet="mine"
        lines={[[82, 82]]}
      />
      <Example
        id="12-025"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: join('red') จาก store</>}
        body={<>check ข้อ 3: join red แล้ว blue ได้สองห้อง · join green ได้ <C>{'{ error }'}</C> และ rooms เดิมยังอยู่</>}
        snippet="joinClientRun"
        lines={[[142, 143]]}
      />
      <Error
        id="12-026"
        section={T3}
        phase="watchout"
        title={<>เรียก socket.join ใน browser</>}
        symptom={<>TypeError: <C>socket.join</C> is not a function</>}
        cause={<>socket ฝั่ง client ไม่มีคำสั่ง join</>}
        fix={<>ส่ง event ให้ server เป็นคน join</>}
        visual={<AskRooms mode="nojoin" />}
      />

      <Steps
        id="12-027"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 <C>client.join</C> + <C>client.rooms</C> (สไลด์ 6–7)</>,
          <>ข้อ 2 <C>this.server.to(room).emit</C> (สไลด์ 14)</>,
          <>ข้อ 3 <C>emitWithAck</C> + <C>set({'{ rooms }'})</C> (สไลด์ 22–23)</>,
        ]}
      />
      <Steps
        id="12-028"
        section="Closing"
        title={<>ลงมือทำบท 12</>}
        items={[
          <>เปิด <C>lessons/12-rooms/</C></>,
          <><C>server.ts</C> ข้อ 1-2, <C>client.ts</C> action <C>join</C> (ข้อ 3)</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 12</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 12 สามแท็บ</>,
        ]}
      />
      <Output id="12-029" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="12-030" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="12-031"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>join</C> / <C>leave</C> / <C>rooms</C> ทำที่ server</>,
          <><C>this.server.to(room)</C> ถึงทั้งห้อง</>,
          <><C>client.to(room)</C> ยกเว้นคนส่ง</>,
          <>browser ขอเข้าห้องผ่าน <C>emitWithAck</C></>,
          <>บท 13: namespace</>,
        ]}
        visual={<GatewayMap highlight="namespace" />}
      />
      <Sources
        id="12-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/">Socket.IO: Emit cheatsheet</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO: Acknowledgements</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
