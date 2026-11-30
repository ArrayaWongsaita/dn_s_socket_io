import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Envelope, Gate, Unpack } from '../visuals/part-07';
import { listings, meta, outputs } from './part-07.data';

const T1 = 'socket.emit: ส่งซองไปหา server';
const T2 = 'Gateway แกะซอง: decorator 3 ตัว';
const T3 = 'ข้อมูลจาก client เชื่อไม่ได้';
const T4 = 'อ่านผลด้วย GET';
const boardSteps = ['ส่ง event', 'กด GET', 'เห็นบอร์ดล่าสุด'];

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="7-001" section="Opening" title={<>Client ส่งหา Server</>} body={<>ส่งโน้ตจากแท็บไปเก็บที่ server ทาง event</>} />
      <Objectives
        id="7-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่ง event พร้อมข้อมูลด้วย <C>emit</C></>,
          <>รับด้วย <C>@SubscribeMessage</C> + <C>@MessageBody</C></>,
          <>รู้ว่าใครส่งด้วย <C>@ConnectedSocket</C></>,
          <><B>ตรวจข้อมูล</B>จาก client ก่อนใช้</>,
        ]}
      />

      <Topic id="7-003" section={T1} title={<>{T1}</>} body={<>ชื่อหน้าซอง ข้อมูลในซอง</>} visual={<Envelope />} />
      <Explain
        id="7-004"
        section={T1}
        phase="know"
        title={<>โน้ต "ซื้อนม" เดินทางจากแท็บถึง server</>}
        body={<>กดส่ง แท็บ <B>emit</B> ซองชื่อ <C>note:send</C> ที่มี <C>{"{ text: 'ซื้อนม' }"}</C> ไปตามสายเดิม gateway ที่ฟังชื่อนี้อยู่รับไป</>}
        visual={<Envelope mode="trace" />}
      />
      <Code
        id="7-005"
        section={T1}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>หน้าเว็บใช้ <C>useLesson</C> อ่าน state และเรียก action เช่น <C>clearNotes</C> ข้อ 3 อยู่ใน <C>sendNote</C> (บรรทัด 79–91)</>}
        snippet="store"
        lines={[[20, 31]]}
      />
      <Explain
        id="7-006"
        section={T1}
        phase="parts"
        title={<>ชื่อหน้าซอง: event ที่ตั้งเอง</>}
        body={<>ตัวแรกของ <C>emit</C> คือ <B>ชื่อ event</B> ตั้งเองได้ เช่น <C>note:send</C> ต้องตรงกับที่ gateway ฟังทุกตัวอักษร</>}
        visual={<Envelope mode="name" />}
      />
      <Explain
        id="7-007"
        section={T1}
        phase="parts"
        title={<>ข้อมูลในซอง: object ธรรมดา</>}
        body={<>ตัวถัดไปคือ <B>ข้อมูล</B> ส่ง object ได้เลย Socket.IO แปลงเป็น JSON ให้ ไม่ต้อง <C>JSON.stringify</C> เองแบบบท 03</>}
        visual={<Envelope mode="data" />}
      />
      <Anatomy
        id="7-008"
        section={T1}
        phase="parts"
        title={<>emit ส่ง event พร้อมข้อมูล</>}
        body={<>ข้อ 3 อยู่ใน action <C>sendNote</C> ของ <C>client.ts</C> บรรทัด 86</>}
        pieces={[
          { text: 'socket.emit(' },
          { text: 'eventName', n: 1 },
          { text: ', ' },
          { text: 'payload', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่ gateway ฟัง</>,
          <>ข้อมูลที่มากับ event บทนี้ส่งเป็น object</>,
        ]}
      />
      <Explain
        id="7-009"
        section={T1}
        phase="parts"
        title={<>ส่งแล้วไปต่อ ไม่มีอะไรกลับ</>}
        body={<><C>emit</C> ไม่รอ server ดูผลได้ที่ terminal ของ API หรือ <C>GET /lesson07/notes</C> (ขอคำตอบได้ในบท 09)</>}
        visual={<Envelope mode="noreply" />}
      />
      <Example
        id="7-010"
        section={T1}
        phase="example"
        title={<>clearNotes: emit ที่ไม่มีข้อมูล</>}
        body={<>ใช้ <C>socket.emit(eventName)</C> ส่ง <C>note:clear</C> แล้ว <C>clearNotes</C> คืน <C>undefined</C> ทันที รอแล้วกด GET จึงเห็นว่าโน้ตหาย</>}
        snippet="clearNotes"
        lines={[[63, 66]]}
        highlight={[[65, 65]]}
      />
      <Error
        id="7-011"
        section={T1}
        phase="watchout"
        title={<>สะกดชื่อ event ผิด: เงียบ ไม่มี error</>}
        symptom={<>กดส่งแล้วไม่มีอะไรเกิดขึ้น</>}
        cause={<>ไม่มี handler ชื่อนั้น ซองถูกทิ้ง</>}
        fix={<>เทียบชื่อกับ <C>@SubscribeMessage</C></>}
        visual={<Envelope mode="typo" />}
      />

      <Topic id="7-012" section={T2} title={<>{T2}</>} body={<>ชื่อ → method, ข้อมูล → body, คนส่ง → client</>} visual={<Unpack />} />
      <Explain
        id="7-013"
        section={T2}
        phase="know"
        title={<>Nest แกะซองโน้ตใบเดียวอย่างไร</>}
        body={<>อ่าน<B>ชื่อหน้าซอง</B>เพื่อเลือก method แล้วดูป้ายที่ parameter ว่าจะใส่ข้อมูลหรือ socket ของคนส่ง</>}
        visual={<Unpack trace />}
      />
      <Code
        id="7-014"
        section={T2}
        phase="know"
        title={<>gateway บท 07: ตัวอย่าง note:clear</>}
        body={<>ซองนี้ไม่มีข้อมูล handler จึงไม่มี parameter และไม่ return อะไร</>}
        snippet="server"
        lines={[[61, 67]]}
      />
      <Explain
        id="7-015"
        section={T2}
        phase="parts"
        title={<>@SubscribeMessage: ชื่อไหนมาที่ method นี้</>}
        body={<><C>@SubscribeMessage(eventName)</C> จับคู่ชื่อ event กับ method ดู <C>clearNotes</C> (<C>server.ts</C> บรรทัด 64) แล้วใช้กับข้อ 1–2</>}
        visual={<Unpack highlight="name" />}
      />
      <Explain
        id="7-016"
        section={T2}
        phase="parts"
        title={<>@MessageBody: ข้อมูลในซอง</>}
        body={<><C>@MessageBody() payload: unknown</C> ให้ Nest ใส่ข้อมูลที่ส่งมาใน parameter ใช้ใน <C>saveNote</C> ข้อ 1 (<C>server.ts</C> บรรทัด 71)</>}
        visual={<Unpack highlight="data" />}
      />
      <Explain
        id="7-017"
        section={T2}
        phase="parts"
        title={<>@ConnectedSocket: ใครส่งมา</>}
        body={<><C>@ConnectedSocket() sender: Socket</C> ให้ Nest ใส่ socket ของคนส่ง อ่านรหัสด้วย <C>sender.id</C> ใช้ใน <C>markTyping</C> ข้อ 2 (<C>server.ts</C> บรรทัด 79)</>}
        visual={<Unpack highlight="socket" />}
      />
      <Code
        id="7-018"
        section={T2}
        phase="parts"
        title={<>typing ส่งสัญญาณว่าแท็บกำลังพิมพ์</>}
        body={<>ใน <C>typing</C> ใช้ <C>socket.emit(eventName)</C> ส่งสัญญาณเมื่อสายยังต่อและห่างจากครั้งก่อนเกิน 2 วินาที</>}
        snippet="store"
        lines={[[68, 77]]}
        highlight={[[73, 73], [75, 75]]}
      />
      <Example
        id="7-019"
        section={T2}
        phase="example"
        title={<>ในสายมีอะไรวิ่งไปจริง</>}
        body={<>check ข้อ 3 เรียก action <C>sendNote</C> แล้ว server จิ๋วใช้ <C>s.onAny(handler)</C> จดชื่อ event กับข้อมูลทุกก้อนที่มากับมัน</>}
        snippet="wire"
        lines={[[116, 118], [122, 123]]}
        highlight={[[117, 117]]}
      />
      <Error
        id="7-020"
        section={T2}
        phase="watchout"
        title={<>ลืม @MessageBody: ได้ socket แทนข้อมูล</>}
        symptom={<>ส่งแล้วโน้ตไม่ถูกเก็บ</>}
        cause={<>ไม่มี decorator Nest ส่ง socket มาเป็นตัวแรก</>}
        fix={<>ติด <C>@MessageBody()</C> หน้า parameter</>}
        visual={<Unpack broken />}
      />

      <Topic id="7-021" section={T3} title={<>{T3}</>} body={<>ตรวจก่อนเก็บทุกครั้ง</>} visual={<Gate />} />
      <Explain
        id="7-022"
        section={T3}
        phase="know"
        title={<>ซอง 4 ใบ ผ่านด่านได้ใบเดียว</>}
        body={<>ใครก็ emit อะไรมาก็ได้ ด่าน <C>store.add</C> ดูว่าเป็น <C>{'{ text }'}</C> ที่เป็นข้อความไม่ว่างไหม ใบอื่นไม่เก็บ</>}
        visual={<Gate trace />}
      />
      <Code
        id="7-023"
        section={T3}
        phase="know"
        title={<>NoteStore.add: ด่านตรวจของบทนี้</>}
        body={<>รับ body เป็น <C>unknown</C> ตรวจชนิดก่อน ไม่ผ่านก็เตือนใน log แล้วคืน <C>null</C></>}
        snippet="server"
        lines={[[32, 39]]}
      />
      <Explain
        id="7-024"
        section={T3}
        phase="parts"
        title={<>ตรวจชนิดก่อนใช้</>}
        body={<>body ต้องเป็น object และ <C>text</C> ต้องเป็น string ที่ไม่ว่าง ไม่อย่างนั้นอย่าแตะ</>}
        visual={<Gate highlight="check" />}
      />
      <Explain
        id="7-025"
        section={T3}
        phase="parts"
        title={<>ไม่เก็บ แต่บอกใน log</>}
        body={<>ซองเสียไม่ทำให้ server ล้ม แค่<B>เตือนใน terminal</B> ของ API แล้วรับซองถัดไปต่อ</>}
        visual={<Gate highlight="log" />}
      />
      <Output
        id="7-026"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: ซองเสียไม่ถูกเก็บ</>}
        body={<>หลังโน้ต "ซื้อนม" check ข้อ 1 ส่งอีก 4 ซอง (เสีย 3 ดี 1) store เก็บแค่ใบดี</>}
        snippet="badBodies"
      />
      <Error
        id="7-027"
        section={T3}
        phase="watchout"
        title={<>อ่าน body.text เองใน handler</>}
        symptom={<>ได้ event <C>exception</C> เมื่อ body หาย</>}
        cause={<>body ไม่มีมา อ่าน <C>.text</C> ของ undefined จึงพัง</>}
        fix={<>ส่ง body ทั้งก้อนให้ <C>store.add</C> ตรวจ</>}
        visual={<Gate broken />}
      />

      <Topic id="7-028" section={T4} title={<>{T4}</>} visual={<Flow steps={boardSteps} />} />
      <Explain
        id="7-029"
        section={T4}
        phase="know"
        title={<>ส่งจากแท็บหนึ่ง กด GET ในอีกแท็บ</>}
        body={<>แท็บที่เปิดอยู่แสดงบอร์ดที่อ่านครั้งล่าสุด หลังส่งโน้ต ให้กด “ดูโน้ตบน server” ในอีกแท็บเพื่ออ่านบอร์ดใหม่</>}
        visual={<Flow steps={boardSteps} highlight={1} />}
      />
      <Code
        id="7-030"
        section={T4}
        phase="parts"
        title={<>fetch(url) อ่านบอร์ดล่าสุด</>}
        body={<>ใน <C>loadNotes</C> ใช้ <C>fetch(url)</C> ส่ง GET พอสำเร็จ <C>response.json()</C> แปลงข้อมูลแล้วเก็บใน state <C>board</C></>}
        snippet="store"
        lines={[[51, 56]]}
        highlight={[[53, 53], [55, 55]]}
      />
      <Code
        id="7-031"
        section={T4}
        phase="parts"
        title={<>GET /lesson07/notes คืนอะไร</>}
        body={<>ใน <C>Lesson07Controller.board</C> มี <C>notes</C> กับ <C>lastTyping</C> ที่อ่านจาก <C>NoteStore</C> ตอนที่ GET มาถึง</>}
        snippet="server"
        lines={[[87, 88], [91, 94]]}
      />

      <Steps
        id="7-032"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · <C>@SubscribeMessage</C> (15) + <C>@MessageBody</C> (16)</>,
          <>ข้อ 2 · <C>@SubscribeMessage</C> (15) + <C>@ConnectedSocket</C> (17)</>,
          <>ข้อ 3 · <C>emit</C> (สไลด์ 8)</>,
        ]}
      />
      <Steps
        id="7-033"
        section="Closing"
        title={<>ลงมือทำบท 07</>}
        items={[
          <>ใน <C>lessons/07-client-to-server/</C></>,
          <>เปิด <C>server.ts</C> (ข้อ 1–2), <C>client.ts</C> (ข้อ 3)</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 07</C></>,
          <><C>pnpm dev</C> เปิดบท 07 สองแท็บ</>,
        ]}
      />
      <Output id="7-034" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="7-035" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="7-036"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>emit</C> ส่งซอง: ชื่อ + ข้อมูล</>,
          <>gateway แกะซองด้วย 3 decorator</>,
          <>ตรวจข้อมูลจาก client ก่อนใช้</>,
          <>บท 08: server ส่งกลับมาหาแท็บ</>,
        ]}
        visual={<Envelope mode="next" />}
      />
      <Sources
        id="7-037"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO: Emitting events</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/#socketonanylistener">Socket.IO: Listening to events</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
