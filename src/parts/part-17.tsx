import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { CoursePath, Departure, Members, ReturnToRoom } from '../visuals/part-17';
import { listings, meta, outputs } from './part-17.data';

const T1 = 'ใครอยู่ในห้อง';
const T2 = 'จากแท็บเป็นรายชื่อสมาชิก';
const T3 = 'รู้ห้องก่อนสายหลุด';
const T4 = 'หน้าเว็บฟังรายชื่อสมาชิก';
const T5 = 'ต่อติดแล้วขอเข้าห้องเดิม';

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="17-001" section="Opening" title={<>สมาชิกในห้องและการกลับมา</>} body={<>แชทบอกได้ว่าใครยังอยู่ และพาเรากลับเข้าห้องเมื่อสายต่อใหม่</>} visual={<Members />} />
      <Objectives id="17-002" section="Opening" title={<>จบบทนี้คุณจะ…</>} items={[
        <>รวมหลายแท็บของคนเดียวเป็นชื่อเดียว</>,
        <>แจ้งรายชื่อใหม่ให้ห้องเมื่อคนหลุด</>,
        <>กลับเข้าห้องที่เลือกหลัง <C>reconnect</C></>,
      ]} />

      <Topic id="17-003" section={T1} title={<>{T1}</>} visual={<Members />} />
      <Explain id="17-004" section={T1} phase="know" title={<>สามแท็บ สองคน</>} body={<>ใน General มี Alice สองแท็บและ Bob หนึ่งแท็บ รายชื่อสมาชิกจึงมี <B>Alice</B> กับ <B>Bob</B></>} visual={<Members mode="roster" />} />
      <Example id="17-005" section={T1} phase="know" title={<>ดูจำนวน socket</>} body={<><C>room:count</C> เป็นตัวอย่างที่เขียนไว้ให้ ใช้ <C>fetchSockets()</C> ขอ socket ทั้งสามตัวในห้อง General</>} snippet="count" lines={[[106, 112]]} highlight={[[108, 108]]} />
      <Explain id="17-006" section={T1} phase="parts" title={<>in(room) เลือกห้องที่จะถาม</>} body={<><C>namespace.in(room)</C> เลือกห้องแบบ <C>to(room)</C> ใช้ใน <C>count</C> (<C>server.ts:107</C>) พอเลือก General ก็ไม่เห็น Carol</>} visual={<Members mode="scope" />} />
      <Code id="17-007" section={T1} phase="parts" title={<>fetchSockets() ขอ socket ที่ตรงเงื่อนไข</>} body={<><C>await operator.fetchSockets()</C> ได้ socket ในห้องที่เลือก ดู <C>count</C> (<C>server.ts:108</C>) แล้วใช้ใน <C>membersOf</C> ข้อ 1 บรรทัด 81</>} snippet="count" lines={[[106, 108]]} highlight={[[108, 108]]} />
      <Anatomy
        id="17-008"
        section={T1}
        phase="parts"
        title={<>room:count ขอจำนวน socket ด้วย ack</>}
        body={<>check ส่งที่ <C>check.test.ts:73</C> แล้ว <C>count</C> ตอบที่ <C>server.ts:104–112</C></>}
        pieces={[
          { text: 'socket.timeout(ms)', n: 1 },
          { text: '.emitWithAck(' },
          { text: "'room:count'", n: 2 },
          { text: ', ' },
          { text: '{ room }', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>เวลารอ ack</>,
          <>คำตอบคือ <C>{'{ room, sockets }'}</C></>,
          <>ชื่อห้องที่จะนับ</>,
        ]}
      />

      <Topic id="17-009" section={T2} title={<>{T2}</>} visual={<Members mode="roster" />} />
      <Explain id="17-010" section={T2} phase="know" title={<>อ่านชื่อจาก socket.data</>} body={<>อ่านชื่อจาก <C>data.user</C> ที่บันทึกไว้ตอน handshake แล้วรวมชื่อซ้ำและเรียงตามตัวอักษร</>} visual={<Members mode="names" />} />
      <Explain id="17-011" section={T2} phase="parts" title={<>except เว้นแท็บที่กำลังออก</>} body={<><C>operator.except(socketId)</C> เว้นห้องชื่อ id ก่อน <C>fetchSockets()</C> ส่ง <C>[]</C> ถ้าไม่ต้องเว้น ใช้ใน <C>membersOf</C> ข้อ 1 (<C>server.ts:81</C>)</>} />
      <Explain id="17-012" section={T2} phase="parts" title={<>new Set(names) รวมชื่อซ้ำ</>} body={<><C>new Set(values)</C> เก็บแต่ละค่าเพียงครั้งเดียว ใช้กับรายชื่อใน <C>membersOf</C> ข้อ 1 (<C>server.ts:81</C>)</>} />
      <Explain id="17-013" section={T2} phase="parts" title={<>ส่งรายชื่อใหม่ถึงทั้งห้อง</>} body={<>หลังมีคนเข้าหรือออก <C>announce</C> ขอรายชื่อปัจจุบัน แล้วส่ง <C>room:members</C> ให้แท็บที่อยู่ในห้อง</>} visual={<Members mode="publish" />} />
      <Output id="17-014" section={T2} phase="example" title={<>สมาชิกเปลี่ยนตามแท็บที่ยังอยู่</>} body={<>Bob เห็น Alice ชื่อเดียวแม้เปิดสองแท็บ พอ Alice ออกจากทั้งสองแท็บ รายชื่อเหลือ Bob</>} snippet="membersRun" />
      <Error id="17-015" section={T2} phase="watchout" title={<>ชื่อ Alice ขึ้นสองครั้ง</>} symptom={<>เห็น Alice สองชื่อ</>} cause={<>เอาชื่อจากทุก socket มาแสดงทันที</>} fix={<>รวมชื่อซ้ำก่อนส่ง</>} visual={<Members mode="duplicate" />} />

      <Topic id="17-016" section={T3} title={<>{T3}</>} visual={<Departure />} />
      <Explain id="17-017" section={T3} phase="know" title={<>ห้องถูกล้างเมื่อหลุด</>} body={<>ตอน <C>disconnecting</C> ยังเห็นว่า Alice อยู่ General กับ Random พอหลุดเสร็จ Socket.IO พาออกจากทุกห้องอัตโนมัติ</>} visual={<Departure mode="before" />} />
      <Example id="17-018" section={T3} phase="know" title={<>handleDisconnect เห็นอะไร</>} body={<>ตัวอย่างบันทึก <C>client.rooms</C> เมื่อ Nest เรียก <C>handleDisconnect</C> ผลรันขึ้น <C>[]</C></>} snippet="disconnect" lines={[[98, 99]]} highlight={[[98, 98]]} />
      <Explain id="17-019" section={T3} phase="parts" title={<>disconnecting ยังเห็นห้องเดิม</>} body={<><C>client.on('disconnecting', handler)</C> ฝั่ง server เรียก handler ก่อนล้าง <C>client.rooms</C> ใช้ใน <C>handleConnection</C> ข้อ 2 (<C>server.ts:92</C>)</>} />
      <Explain id="17-020" section={T3} phase="parts" title={<>ข้ามห้องชื่อ id</>} body={<>แต่ละ socket มีห้องชื่อ <C>id</C> ของตัวเองไว้ส่งหาแท็บนั้น ข้ามห้องนี้ตอนแจ้งรายชื่อห้องแชท</>} visual={<Departure mode="private" />} />
      <Explain id="17-021" section={T3} phase="parts" title={<>เว้นเฉพาะแท็บที่กำลังหลุด</>} body={<>ตอนประกาศ แท็บ 1 ของ Alice ยังอยู่ในผลค้นหา เว้นด้วย <C>id</C> ของแท็บนั้น ถ้าแท็บ 2 ยังต่ออยู่ ให้นับ Alice</>} visual={<Departure mode="exclude" />} />
      <Output id="17-022" section={T3} phase="example" title={<>Alice หลุดจากสองห้อง</>} body={<>Bob ได้รายชื่อใหม่ของ General และ Carol ได้รายชื่อใหม่ของ Random</>} snippet="disconnectRun" />
      <Error id="17-023" section={T3} phase="watchout" title={<>อ่านห้องตอนสายไปแล้ว</>} symptom={<>ไม่มีห้องให้ประกาศ</>} cause={<>อ่านตอน <C>handleDisconnect</C></>} fix={<>อ่านตอน <C>disconnecting</C></>} visual={<Departure mode="late" />} />

      <Topic id="17-024" section={T4} title={<>{T4}</>} visual={<Members mode="publish" />} />
      <Code id="17-025" section={T4} phase="know" title={<>client.ts คือ zustand store ของบทนี้</>} body={<><C>useLesson</C> เก็บสาย ห้อง รายชื่อ และข้อความ หน้าเว็บเรียก actions ข้อ 3 อยู่ใน <C>start</C> บรรทัด 74 ข้อ 1–2 อยู่ <C>server.ts</C></>} snippet="store" lines={[[21, 32]]} />
      <Code id="17-026" section={T4} phase="parts" title={<>on('room:members') รับรายชื่อของห้อง</>} body={<><C>socket.on('room:members', handler)</C> รับ <C>{'{ room, members }'}</C> จาก <C>announce</C> (<C>server.ts:71–73</C>) ใช้ใน <C>watchMembers</C> (<C>client.ts:110</C>)</>} snippet="store" lines={[[107, 110]]} highlight={[[110, 110]]} />
      <Code id="17-027" section={T4} phase="parts" title={<>off('room:members') ถอดหูฟังรายชื่อ</>} body={<><C>socket.off('room:members', handler)</C> ถอด handler เดิม <C>watchMembers</C> คืนตัวถอดให้ <C>start</C> เรียกตอนปิด (<C>client.ts:79, 111</C>)</>} snippet="store" lines={[[110, 111]]} highlight={[[111, 111]]} />
      <Code id="17-028" section={T4} phase="parts" title={<>subscribe ฟังการเปลี่ยน state</>} body={<><C>store.subscribe(listener)</C> ส่ง state ใหม่กับค่าเดิม หน้าเว็บขอรายชื่อห้องเมื่อต่อติด แล้ว log ถ้าขอไม่สำเร็จ (<C>page.tsx:28–32</C>)</>} snippet="page" lines={[[28, 32]]} highlight={[[28, 28]]} />
      <Code id="17-029" section={T4} phase="parts" title={<>unsubscribe หยุดฟัง state</>} body={<><C>subscribe</C> คืนฟังก์ชัน <C>unsubscribe()</C> เรียกเมื่อออกจากหน้าหรือเปลี่ยนผู้ใช้ (<C>page.tsx:33–36</C>)</>} snippet="page" lines={[[33, 36]]} highlight={[[34, 34]]} />
      <Example id="17-030" section={T4} phase="example" title={<>ตั้งหูฟังแล้วถอดตัวเดิม</>} body={<>บน main ได้ <C>[]</C> เพราะข้อ 1 ยังไม่ทำ พอเรียกตัวถอด <C>show</C> แล้ว Bob เข้า Tech ค่าใน store ยังเท่าเดิม</>} snippet="watch" lines={[[107, 111]]} />

      <Topic id="17-031" section={T5} title={<>{T5}</>} visual={<ReturnToRoom />} />
      <Explain id="17-032" section={T5} phase="know" title={<>socket ใหม่ยังอยู่นอกห้อง</>} body={<>พอต่อใหม่ server ได้ socket ใหม่ที่ยังอยู่นอก Random แม้หน้าเว็บของ Alice ยังจำห้องนั้น</>} visual={<ReturnToRoom mode="reconnect" />} />
      <Code id="17-033" section={T5} phase="parts" title={<>ต่อติดแล้ว ยังรอรายชื่อ</>} body={<>ตอนหลุด store ยังจำ <C>room</C> แต่ล้าง <C>members</C> เป็น <C>null</C> พอต่อติดต้องรอ <C>room:members</C> ถึงส่งแชทได้ แม้รายชื่อที่ได้จะเป็น <C>[]</C></>} snippet="store" lines={[[58, 59]]} />
      <Explain id="17-034" section={T5} phase="parts" title={<>อ่านห้องตอน connect</>} body={<>ใช้ <C>socket.on('connect', handler)</C> ใน <C>start</C> ข้อ 3 (<C>client.ts:74</C>) อ่านห้องล่าสุดใน handler ถ้ามีห้อง ขอ <C>room:join</C> แบบมีเส้นตาย</>} visual={<ReturnToRoom mode="rejoin" />} />
      <Code id="17-035" section={T5} phase="example" title={<>check เปิด server ใหม่ที่พอร์ตเดิม</>} body={<>check ปิด server รอให้ socket ลองต่อ แล้วเปิดอีกครั้งที่พอร์ตเดิม</>} snippet="check" lines={[[203, 204], [208, 209]]} />
      <Output id="17-036" section={T5} phase="example" title={<>กลับ Random แล้วรับข้อความได้</>} body={<>check ปิดแล้วเปิด server ที่พอร์ตเดิม Alice ได้ id ใหม่ กลับเข้า Random และอ่านข้อความของ Bob ได้</>} snippet="reconnectRun" />
      <Error id="17-037" section={T5} phase="watchout" title={<>กลับไปห้องแรกที่เคยเข้า</>} symptom={<>เข้า General แทน Random</>} cause={<>จำห้องตอนตั้งหูฟัง</>} fix={<>อ่านห้องปัจจุบันตอน <C>connect</C></>} visual={<ReturnToRoom mode="stale" />} />

      <Steps id="17-038" section="Closing" title={<>แต่ละข้อใช้คำสั่งไหน</>} items={[
        <>ข้อ 1 · <C>in</C>, <C>fetchSockets</C>, <C>except</C>, <C>Set</C> (สไลด์ 06–07, 11–12)</>,
        <>ข้อ 2 · <C>disconnecting</C> (19–21)</>,
        <>ข้อ 3 · <C>connect</C> + <C>room:join</C> (34) ถอดหูฟังแบบสไลด์ 27</>,
      ]} />
      <Steps id="17-039" section="Closing" title={<>ลงมือทำบท 17</>} items={[
        <>เปิด <C>server.ts</C> และ <C>client.ts</C></>,
        <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียนแทน</>,
        <><C>pnpm chapter 17</C></>,
        <><C>pnpm dev</C> เข้าห้องจากสองแท็บ</>,
        <>ปิดแท็บหรือรีสตาร์ต API ดูรายชื่อ</>,
      ]} />
      <Output id="17-040" section="Closing" title={<>ก่อนทำ</>} body={<>บน <C>main</C> ตัวอย่างรันได้ ส่วนสามข้อยังข้ามอยู่</>} snippet="runMain" />
      <Output id="17-041" section="Closing" title={<>ทำครบ</>} body={<>บน <C>solutions</C> ผ่านทั้งข้อรายชื่อ แจ้งตอนหลุด และกลับเข้าห้อง</>} snippet="runSolutions" />
      <Summary id="17-042" section="Closing" title={<>จาก polling ถึงแชทจริง</>} items={[
        <>ลองประวัติในบท 16 บทนี้ใช้แชทสดฝึกสมาชิกกับ reconnect</>,
        <>เรียนต่อเรื่อง Redis adapter และ connection state recovery</>,
      ]} visual={<CoursePath />} />
      <Sources id="17-043" section="Closing" title={<>อ่านต่อ</>} items={[
        <A href="https://socket.io/docs/v4/rooms/">Rooms</A>,
        <A href="https://socket.io/docs/v4/server-api/#namespacefetchsockets">fetchSockets</A>,
        <A href="https://socket.io/docs/v4/server-api/#namespaceexceptrooms">except</A>,
        <A href="https://socket.io/docs/v4/client-socket-instance/#connect">Client connect</A>,
        <A href="https://docs.nestjs.com/websockets/gateways#lifecycle-hooks">NestJS gateway lifecycle</A>,
        <A href="https://zustand.docs.pmnd.rs/reference/apis/create#subscribing-to-state-updates">Zustand subscribe</A>,
        <A href="https://socket.io/docs/v4/redis-adapter/">Redis adapter</A>,
        <A href="https://socket.io/docs/v4/connection-state-recovery">Connection state recovery</A>,
      ]} />
    </Deck>
  );
}
