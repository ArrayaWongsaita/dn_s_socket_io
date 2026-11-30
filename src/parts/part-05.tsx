import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Door, Life, ReactBridge, Reasons, Stack } from '../visuals/part-05';
import { listings, meta, outputs } from './part-05.data';

const T1 = 'ฝั่ง server: gateway รู้ว่าใครเข้าใครออก';
const T2 = 'ฝั่ง client เตรียม socket แล้วค่อยต่อ';
const T3 = 'ใครยังต่ออยู่กับ gateway';
const T4 = 'ฝั่ง client: connect, disconnect และ reason';
const T5 = 'ขอให้ server ตัดสาย';
const T6 = 'reconnect: ต่อใหม่ให้เอง';

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="5-001" section="Opening" title={<>เชื่อมต่อ ตัดการเชื่อมต่อ และ reconnect</>} body={<>server ล่มแล้วกลับมา แท็บต่อใหม่เอง</>} visual={<Life />} />
      <Objectives
        id="5-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ให้ gateway จำว่าใครเข้า ใครออก</>,
          <>อ่าน <B>reason</B>: ใครตัด และจะต่อใหม่เองไหม</>,
          <>ฟังการต่อใหม่ที่ <C>socket.io</C></>,
        ]}
      />

      <Topic id="5-003" section={T1} title={<>{T1}</>} body={<>Nest เรียก method ให้เองตอนต่อ และตอนหลุด</>} visual={<Door />} />
      <Explain
        id="5-004"
        section={T1}
        phase="know"
        title={<>แท็บ A ต่อเข้ามา: Nest เรียก handleConnection</>}
        body={<>Nest ส่ง socket ของแท็บนั้นมาเป็น <C>client</C> แล้วข้อ 1 จะใช้ <C>client.id</C> จดว่าแท็บนี้อยู่ใน <B>online</B></>}
        visual={<Door trace />}
      />
      <Code
        id="5-005"
        section={T1}
        phase="know"
        title={<>gateway บท 05</>}
        body={<>class นี้ implements สอง interface เก็บ <C>online</C> กับ <C>left</C> และตอบ event <C>status</C> ว่าตอนนี้ใครอยู่</>}
        snippet="server"
        lines={[[28, 30], [37, 41]]}
      />
      <Anatomy
        id="5-006"
        section={T1}
        phase="parts"
        title={<>handleConnection ตอนต่อติด</>}
        body={<><C>implements OnGatewayConnection</C> ที่ <C>server.ts:28</C> ข้อ 1 บรรทัด 45</>}
        pieces={[
          { text: 'handleConnection', n: 1 },
          { text: '(' },
          { text: 'peer: Socket', n: 2 },
          { text: '): void' },
        ]}
        items={[
          <>Nest เรียกเมื่อมี socket ต่อเข้า</>,
          <>อ่าน id จาก <C>peer.id</C></>,
        ]}
      />
      <Anatomy
        id="5-007"
        section={T1}
        phase="parts"
        title={<>handleDisconnect ตอนหลุด</>}
        body={<><C>implements OnGatewayDisconnect</C> ที่ <C>server.ts:28</C> ข้อ 2 บรรทัด 53</>}
        pieces={[
          { text: 'handleDisconnect', n: 1 },
          { text: '(' },
          { text: 'peer: Socket' },
          { text: ', ' },
          { text: 'why: string', n: 2 },
          { text: '): void' },
        ]}
        items={[
          <>Nest เรียกเมื่อ socket หลุดจาก gateway</>,
          <>เหตุผลอยู่ในค่าตัวที่สอง</>,
        ]}
      />
      <Explain
        id="5-008"
        section={T1}
        phase="parts"
        title={<>handleDisconnect ได้ reason มาด้วย</>}
        body={<>ค่าตัวที่สองบอกว่าหลุดเพราะอะไร เช่น <C>client namespace disconnect</C> เมื่อ client ตัดเอง gateway จึงจดลง <B>left</B> ได้</>}
        visual={<Door highlight="left" />}
      />
      <Error
        id="5-009"
        section={T1}
        phase="watchout"
        title={<>สะกดชื่อ method ผิด Nest ไม่เรียกเลย</>}
        symptom={<>online ว่างเสมอ และไม่มี error</>}
        cause={<>Nest เรียกตามชื่อ: <C>handleConnect</C> ไม่ใช่ชื่อนั้น</>}
        fix={<>implements ไว้ ให้ TypeScript ฟ้องชื่อที่ผิด</>}
        visual={<Door broken />}
      />

      <Topic id="5-010" section={T2} title={<>{T2}</>} visual={<Stack />} />
      <Explain
        id="5-011"
        section={T2}
        phase="know"
        title={<>ใครลองต่อใหม่: Manager (socket.io)</>}
        body={<>ใต้ socket มี <B>Manager</B> อยู่ที่ <C>socket.io</C> มันถือสายและลองต่อใหม่ event ของการต่อใหม่จึงมาจากตรงนั้น</>}
        visual={<Stack highlight />}
      />
      <Code
        id="5-012"
        section={T2}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<><C>useLesson</C> เก็บ socket, รายงาน 8 บรรทัด และคำตอบล่าสุด หน้าเว็บเรียก actions ด้านล่าง ข้อ 3–4 อยู่ใน <C>prepare</C> บรรทัด 49, 55</>}
        snippet="store"
        lines={[[25, 33]]}
      />
      <Code
        id="5-013"
        section={T2}
        phase="parts"
        title={<>autoConnect: false สร้าง socket ไว้ก่อน</>}
        body={<>รูปแบบ <C>io(url, {'{ autoConnect: false }'})</C> ให้ติด listener ได้ก่อนเริ่มต่อ ใช้ใน <C>client.ts</C> action <C>prepare</C> บรรทัด 43</>}
        snippet="store"
        lines={[[43, 43]]}
      />
      <Code
        id="5-014"
        section={T2}
        phase="parts"
        title={<>forceNew: true สร้าง Manager แยก</>}
        body={<>รูปแบบ <C>io(url, {'{ forceNew: true }'})</C> ให้ socket มี Manager ของตัวเอง ใช้ใน <C>client.ts</C> action <C>prepare</C> บรรทัด 43</>}
        snippet="store"
        lines={[[43, 43]]}
      />
      <Code
        id="5-015"
        section={T2}
        phase="parts"
        title={<>socket.connect() สั่งเริ่มต่อ</>}
        body={<>เรียก <C>socket.connect()</C> หลังติด listener หรือกด “ต่อใหม่” หลังตั้งใจตัด ใช้ใน <C>client.ts</C> action <C>connect</C> บรรทัด 62</>}
        snippet="store"
        lines={[[61, 63]]}
      />
      <Code
        id="5-016"
        section={T2}
        phase="parts"
        title={<>removeAllListeners() ล้างตัวฟัง</>}
        body={<><C>emitter.removeAllListeners()</C> ล้างตัวฟังทุก event เมื่อออกจากหน้า <C>dispose</C> ใน <C>client.ts:88–89</C> ล้างทั้ง socket และ Manager</>}
        snippet="store"
        lines={[[85, 91]]}
        highlight={[[88, 89]]}
      />

      <Topic id="5-017" section={T3} title={<>{T3}</>} visual={<Door highlight="online" />} />
      <Code
        id="5-018"
        section={T3}
        phase="know"
        title={<>new Set เก็บ id แบบไม่ซ้ำ</>}
        body={<>รูปแบบ <C>{'new Set<T>()'}</C> สร้างชุดว่างของชนิด <C>T</C> ใน <C>server.ts</C> บรรทัด 29 ใช้เก็บ id ชนิด <C>string</C> ใน <C>online</C></>}
        snippet="server"
        lines={[[29, 29]]}
      />
      <Anatomy
        id="5-019"
        section={T3}
        phase="parts"
        title={<>Set.add เก็บ id ของคนที่เพิ่งต่อ</>}
        body={<>ใช้ใน <C>handleConnection</C> ข้อ 1 ที่ <C>server.ts:47</C></>}
        pieces={[
          { text: 'set', n: 1 },
          { text: '.add(' },
          { text: 'value', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชุดที่เก็บ id ของ socket ที่ยังต่ออยู่</>,
          <>ค่าที่จะเพิ่ม ถ้ามีอยู่แล้วก็เก็บไว้ตัวเดียว</>,
        ]}
      />
      <Anatomy
        id="5-020"
        section={T3}
        phase="parts"
        title={<>Set.delete เอา id ของคนที่หลุดออก</>}
        body={<>ใช้ใน <C>handleDisconnect</C> ข้อ 2 ที่ <C>server.ts:55</C> แล้วต่อท้าย <C>left</C> ด้วย <C>push</C></>}
        pieces={[
          { text: 'set', n: 1 },
          { text: '.delete(' },
          { text: 'value', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ชุด id ที่ยังต่ออยู่</>,
          <>ค่าที่จะลบออกจากชุด</>,
        ]}
      />
      <Code
        id="5-021"
        section={T3}
        phase="parts"
        title={<>socket.timeout(ms) จำกัดเวลารอ ack</>}
        body={<>รูปแบบ <C>socket.timeout(ms).emitWithAck(eventName)</C> เกินเวลาแล้ว Promise จะ reject ใช้ใน <C>client.ts</C> action <C>askStatus</C> บรรทัด 77</>}
        snippet="store"
        lines={[[76, 81]]}
        highlight={[[77, 77]]}
      />
      <Example
        id="5-022"
        section={T3}
        phase="example"
        title={<>ถาม server ว่าตอนนี้ใครอยู่</>}
        body={<><C>askStatus</C> ส่ง <C>status</C> แล้วเก็บ ack ลง state ในผลรันนี้ gateway เห็น 1 socket</>}
        snippet="askStatus"
        lines={[[75, 77]]}
      />

      <Topic id="5-023" section={T4} title={<>{T4}</>} body={<>reason บอกว่าใครตัด และจะต่อใหม่ไหม</>} visual={<Reasons />} />
      <Explain
        id="5-024"
        section={T4}
        phase="know"
        title={<>หลุดทุกครั้ง socket บอกเหตุผลมาด้วย</>}
        body={<>event <C>disconnect</C> ส่ง <B>reason</B> มา เช่น server ตัดสายเรา ได้ <C>io server disconnect</C> อ่านแล้วรู้ว่าใครตัด</>}
        visual={<Reasons trace />}
      />
      <Anatomy
        id="5-025"
        section={T4}
        phase="parts"
        title={<>on('connect') ฟังทุกครั้งที่ต่อติด</>}
        body={<>ข้อ 3 อยู่ใน <C>prepare</C> ที่ <C>client.ts:49</C></>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'connect'", n: 1 },
          { text: ', ' },
          { text: 'handler', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>มาตอนต่อครั้งแรกและตอนต่อใหม่ได้</>,
          <>อ่าน <C>socket.id</C> ใน callback เพราะตอนนั้นมี id แล้ว</>,
        ]}
      />
      <Anatomy
        id="5-026"
        section={T4}
        phase="parts"
        title={<>on('disconnect') ฟังเหตุผลตอนหลุด</>}
        body={<>ข้อ 3 อยู่ใน <C>prepare</C> ที่ <C>client.ts:49</C></>}
        pieces={[
          { text: 'socket.on(' },
          { text: "'disconnect'", n: 1 },
          { text: ', ' },
          { text: '(reason) => { … }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>event มาทุกครั้งที่ socket หลุด</>,
          <>ค่าแรกที่ callback ได้คือเหตุผลที่หลุด</>,
        ]}
      />
      <Code
        id="5-027"
        section={T4}
        phase="parts"
        title={<>socket.disconnect() ตัดสายเอง</>}
        body={<>เรียก <C>socket.disconnect()</C> เพื่อออกจาก namespace หยุดลองต่อ ได้ <C>io client disconnect</C> ใช้ใน <C>disconnect</C> ที่ <C>client.ts:66</C></>}
        snippet="store"
        lines={[[65, 67]]}
      />
      <Explain
        id="5-028"
        section={T4}
        phase="parts"
        title={<>เราตัดเอง หรือ server ตัด: ไม่ต่อใหม่เอง</>}
        body={<>สองแบบนี้มีคนตั้งใจตัด socket จึง <B>ไม่ต่อใหม่เอง</B> รอให้เราเรียก <C>socket.connect()</C></>}
        visual={<Reasons highlight="stop" />}
      />
      <Explain
        id="5-029"
        section={T4}
        phase="parts"
        title={<>สายขาด: ต่อใหม่เอง</>}
        body={<><C>transport close</C> คือสายขาดโดยไม่มีใครตั้งใจ เช่น เน็ตหลุด หรือ server ล่ม socket จึง <B>ลองต่อใหม่ให้เอง</B></>}
        visual={<Reasons highlight="go" />}
      />
      <Explain
        id="5-030"
        section={T4}
        phase="parts"
        title={<>server เรียก reason อีกชื่อ</>}
        body={<>เรื่องเดียวกัน แต่ <C>handleDisconnect</C> ฝั่ง server ได้ชื่ออีกชุด เช่น เราตัดเอง server เห็นเป็น <C>client namespace disconnect</C></>}
        visual={<Reasons side="server" />}
      />
      <Error
        id="5-031"
        section={T4}
        phase="watchout"
        title={<>รอให้ต่อใหม่เองหลังถูกตัด</>}
        symptom={<>แท็บหลุดค้าง ไม่กลับมาเลย</>}
        cause={<><C>io server disconnect</C> และ <C>io client disconnect</C> ไม่ต่อใหม่เอง</>}
        fix={<>เรียก <C>socket.connect()</C> เอง</>}
        visual={<Reasons stuck />}
      />

      <Topic id="5-032" section={T5} title={<>{T5}</>} visual={<Reasons highlight="kick" />} />
      <Code
        id="5-033"
        section={T5}
        phase="know"
        title={<>emit ส่ง event ชื่อ kick-me</>}
        body={<>รูปแบบ <C>socket.emit(eventName)</C> ส่ง event โดยไม่ขอ ack ใช้ใน <C>client.ts</C> action <C>kick</C> บรรทัด 70 ให้ gateway ตัดสายคนส่ง</>}
        snippet="store"
        lines={[[69, 71]]}
      />
      <Anatomy
        id="5-034"
        section={T5}
        phase="parts"
        title={<>@ConnectedSocket() รับ socket ของคนส่ง</>}
        body={<>ใช้ใน <C>kickMe</C> ที่ <C>server.ts:33</C></>}
        pieces={[
          { text: '@ConnectedSocket()', n: 1 },
          { text: ' ' },
          { text: 'peer: Socket', n: 2 },
        ]}
        items={[
          <>ติดที่ parameter ของ method ที่รับ event</>,
          <>Nest ใส่ socket ของคนที่ส่ง event มาให้</>,
        ]}
      />
      <Code
        id="5-035"
        section={T5}
        phase="parts"
        title={<>client.disconnect() ตัดสายจากฝั่ง server</>}
        body={<>เรียก <C>peer.disconnect()</C> บน socket ฝั่ง server เพื่อให้ socket นั้นออกจาก namespace ใช้ใน <C>kickMe</C> ที่ <C>server.ts:34</C></>}
        snippet="server"
        lines={[[33, 35]]}
      />
      <Example
        id="5-036"
        section={T5}
        phase="example"
        title={<>ให้ server ตัดสายเรา</>}
        body={<>event <C>kick-me</C>: server เรียก <C>client.disconnect()</C> client ได้ reason แล้วไม่ต่อใหม่เอง</>}
        snippet="kickMe"
        lines={[[32, 35]]}
      />

      <Topic id="5-037" section={T6} title={<>{T6}</>} body={<>ต่างจากบท 03 ที่หลุดแล้วค้าง</>} visual={<Life />} />
      <Explain
        id="5-038"
        section={T6}
        phase="know"
        title={<>server ล่มแล้วกลับมา</>}
        body={<>สายขาดด้วย <C>transport close</C> socket ลองต่อใหม่เป็นระยะ พอ server กลับมา ก็ได้ <C>connect</C> อีกครั้งเอง</>}
        visual={<Life trace />}
      />
      <Anatomy
        id="5-039"
        section={T6}
        phase="parts"
        title={<>reconnect_attempt บอกว่ากำลังลองครั้งที่เท่าไร</>}
        body={<>ข้อ 4 อยู่ใน <C>prepare</C> ที่ <C>client.ts:55</C></>}
        pieces={[
          { text: 'socket.io.on(' },
          { text: "'reconnect_attempt'", n: 1 },
          { text: ', ' },
          { text: '(n) => { … }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>Manager ส่งก่อนลองต่อแต่ละครั้ง</>,
          <>ค่าแรกคือเลขครั้งที่ลอง เริ่มจาก 1</>,
        ]}
      />
      <Anatomy
        id="5-040"
        section={T6}
        phase="parts"
        title={<>reconnect บอกว่า Manager ต่อสายได้แล้ว</>}
        body={<>ข้อ 4 อยู่ใน <C>prepare</C> ที่ <C>client.ts:55</C></>}
        pieces={[
          { text: 'socket.io.on(' },
          { text: "'reconnect'", n: 1 },
          { text: ', ' },
          { text: '(n) => { … }', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>สายกลับมาแล้ว รอ <C>connect</C> ของ socket เพื่ออ่าน id</>,
          <>ค่าแรกคือเลขครั้งที่ลองแล้วสำเร็จ</>,
        ]}
      />
      <Explain
        id="5-041"
        section={T6}
        phase="parts"
        title={<>รอนานขึ้นทีละรอบ</>}
        body={<>ค่าเริ่ม 1 วินาที เพิ่มเท่าตัวก่อนสุ่มเวลาแต่ละรอบ รอไม่เกิน 5 วินาที และลองไปเรื่อยๆ</>}
        visual={<Life highlight="delay" />}
      />
      <Code
        id="5-042"
        section={T6}
        phase="parts"
        title={<>ตั้งเวลาลองต่อใหม่ใน check</>}
        body={<><C>io(url, options)</C> รับเวลารอเริ่มต้นและสูงสุด (ms) ตั้ง <C>randomizationFactor</C> เป็น 0 เพื่อไม่สุ่ม ใช้ใน <C>prepare</C> ที่ <C>client.ts:43</C></>}
        snippet="retryOptions"
        lines={[[14, 19]]}
      />
      <Explain
        id="5-043"
        section={T6}
        phase="parts"
        title={<>ต่อใหม่ได้ id ใหม่</>}
        body={<><C>socket.id</C> ได้ค่าใหม่เมื่อต่อใหม่ในบทนี้ จึงใช้เป็นรหัสผู้ใช้ไม่ได้ (บท 14 ระบุตัวตนอีกวิธี)</>}
        visual={<Life highlight="id" />}
      />
      <Output
        id="5-044"
        section={T6}
        phase="example"
        title={<>ผลรันจริง: ปิด server แล้วเปิดใหม่</>}
        body={<>check ปิด Nest app แล้วเปิดที่พอร์ตเดิม บท 03 จบที่ closed แต่ครั้งนี้กลับมาเอง และได้ id ใหม่</>}
        snippet="reconnectRun"
      />
      <Error
        id="5-045"
        section={T6}
        phase="watchout"
        title={<>ฟัง reconnect ที่ socket ไม่เคยมา</>}
        symptom={<>ไม่เห็นการลองต่อใหม่เลย</>}
        cause={<>socket ไม่ส่ง event ของการต่อใหม่</>}
        fix={<>ฟังที่ <C>socket.io</C> (Manager)</>}
        visual={<Stack wrong />}
      />

      <Steps
        id="5-046"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 รับคนเข้า เพิ่ม id (สไลด์ 06, 19)</>,
          <>ข้อ 2 รับคนออก ลบ id (07, 20)</>,
          <>ข้อ 3 ฟัง <C>socket</C> (25–26)</>,
          <>ข้อ 4 ฟัง Manager (39–40)</>,
        ]}
      />
      <Steps
        id="5-047"
        section="Closing"
        title={<>ลงมือทำบท 05</>}
        items={[
          <>เปิด <C>lessons/05-connect-disconnect/</C></>,
          <><C>server.ts</C> ข้อ 1–2 และ <C>client.ts</C> ข้อ 3–4</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียนคำตอบ</>,
          <><C>pnpm chapter 05</C></>,
          <><C>pnpm dev</C> เปิดบท 05 สองแท็บ</>,
        ]}
      />
      <Output id="5-048" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="5-049" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="5-050"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>server: handleConnection, handleDisconnect</>,
          <>client: reason บอกว่าใครตัด</>,
          <>Manager ต่อใหม่ให้ ได้ id ใหม่</>,
          <>บท 06: socket ใน React</>,
        ]}
        visual={<ReactBridge />}
      />
      <Sources
        id="5-051"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/">Socket.IO: client socket</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO: server socket</A>,
          <A href="https://socket.io/docs/v4/client-options/">Socket.IO: client options</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: client API</A>,
        ]}
      />
    </Deck>
  );
}
