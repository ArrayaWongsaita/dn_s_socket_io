import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Focus, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ChatRoom, HandMade, StatusLine, Wire } from '../visuals/part-03';
import { listings, meta, outputs } from './part-03.data';

const T1 = 'ข้อความในสายเป็นแค่ string';
const T2 = 'จากข้อความดิบถึงข้อความที่ใช้ได้';
const T3 = 'ส่งหาทุกคน: วนลูปเอง';
const T4 = 'Nest เปิด WebSocket server อย่างไร';
const T5 = 'ฝั่ง server ดูแลแต่ละสาย';
const T6 = 'ฝั่ง browser เก็บสายและข้อความใน store';
const T7 = 'หลุดแล้วไม่กลับมาเอง';
const T8 = 'หน้าเว็บต่อสายและส่งข้อความ';
const T9 = 'หน้าเว็บบันทึกอะไรใน EventLog';
const T10 = 'check เปิดบทและล้างค่าระหว่าง test';
const T11 = 'check จำลองคนคุยและรอข้อความ';

export default function Part03() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="3-001" section="Opening" title={<>ข้อจำกัดของ WebSocket ดิบ</>} body={<>สายเปิดค้างได้แล้ว แต่ที่เหลือต้องเขียนเองหมด</>} />
      <Objectives
        id="3-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่งและรับ object เป็น JSON เองทั้งสองฝั่ง</>,
          <>แยกข้อความด้วยช่อง <C>type</C></>,
          <>ส่งหาทุกคนด้วยการ <B>วนลูป</B> เอง</>,
          <>บอกได้ว่าสายหลุดแล้ว <B>ไม่กลับมาเอง</B></>,
        ]}
      />
      <Focus
        id="3-003"
        section="Opening"
        title={<>ห้องแชทจิ๋วของบทนี้</>}
        body={<>ทุกแท็บต่อ WebSocket เข้า server เดียวกัน ตั้งชื่อเล่นได้ พิมพ์แล้วทุกคนเห็น ทำด้วย <C>ws</C> ตัวเดียวกับบท 02</>}
        visual={<ChatRoom />}
      />

      <Topic id="3-004" section={T1} title={<>{T1}</>} body={<>ห้องแชทนี้ส่ง JSON เป็น string</>} visual={<Wire />} />
      <Explain
        id="3-005"
        section={T1}
        phase="know"
        title={<>ส่ง object เป็น JSON string</>}
        body={<>ฝั่งส่งแปลง object เป็น string ด้วย <C>JSON.stringify</C> ฝั่งรับได้ string แล้วแปลงกลับด้วย <C>JSON.parse</C></>}
        visual={<Wire mode="trace" />}
      />
      <Explain
        id="3-006"
        section={T1}
        phase="parts"
        title={<>ช่อง type: ป้ายบอกว่าข้อความนี้คืออะไร</>}
        body={<>ข้อความเข้าทาง event <C>message</C> เดียว แอปจึงเพิ่ม <C>type</C> ไว้ให้ผู้รับแยกชนิดเอง</>}
        visual={<Wire mode="type" />}
      />
      <Code
        id="3-007"
        section={T1}
        phase="parts"
        title={<>ข้อความของห้องแชทนี้</>}
        body={<>ทุกข้อความเป็น JSON และมีช่อง <C>type</C> บอกชนิด ส่วน <C>ChatIn</C> กับ <C>ChatOut</C> รวมชนิดที่อนุญาต</>}
        snippet="server"
        lines={[[15, 20], [25, 25]]}
        highlight={[[25, 25]]}
      />
      <Anatomy
        id="3-008"
        section={T1}
        phase="parts"
        title={<><C>JSON.stringify</C>: object → JSON string</>}
        body={<>แปลง object เป็น string ก่อนส่ง</>}
        pieces={[
          { text: 'JSON.stringify', n: 1 },
          { text: '(' },
          { text: 'value', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ค่าที่จะแปลง</>,
          <>ได้ JSON string</>,
          <>ใช้ที่ server.ts:29 และ client.ts:58</>,
        ]}
      />
      <Anatomy
        id="3-009"
        section={T1}
        phase="parts"
        title={<><C>JSON.parse</C>: JSON string → object</>}
        body={<>อ่านข้อความที่เข้ามากลับเป็น object</>}
        pieces={[
          { text: 'JSON.parse', n: 1 },
          { text: '(' },
          { text: 'text', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>JSON string ที่จะอ่าน</>,
          <>ได้ object กลับมา</>,
          <>throw ถ้าอ่านไม่ออก</>,
          <>ใช้ที่ client.ts:45 และข้อ 1</>,
        ]}
      />
      <Code
        id="3-010"
        section={T1}
        phase="parts"
        title={<><C>socket.onmessage</C>: รับข้อความที่เข้ามา</>}
        body={<><C>onmessage</C> เป็น property · <C>event.data</C> เป็น string · <C>String(event.data)</C> แล้ว <C>JSON.parse</C> · <C>as</C> บอกชนิด</>}
        snippet="store"
        lines={[[44, 45]]}
        highlight={[[45, 45]]}
      />
      <Example
        id="3-011"
        section={T1}
        phase="example"
        title={<>ในโค้ด: sendJson</>}
        body={<><C>sendJson(socket, message)</C> แปลงเป็น JSON แล้วส่งหาสายเดียว <C>start</C> ใช้ทักคนที่เพิ่งต่อ (server.ts:93)</>}
        snippet="sendJson"
        lines={[[28, 30]]}
      />

      <Topic id="3-012" section={T2} title={<>{T2}</>} visual={<Wire mode="type" />} />
      <Explain
        id="3-013"
        section={T2}
        phase="parts"
        title={<>try/catch รับมือ JSON ที่อ่านไม่ได้</>}
        body={<><C>{'try { read() } catch { handleError() }'}</C> · ถ้าใน <C>try</C> โยน error จะเข้า <C>catch</C> ใช้ใน <C>parseMessage</C> ข้อ 1</>}
      />
      <Explain
        id="3-014"
        section={T2}
        phase="parts"
        title={<>typeof เช็กชนิดของข้อมูล</>}
        body={<><C>typeof value === "string"</C> · <C>message?.type</C> อ่าน type ถ้ามี · <C>isChatIn</C> 36–37 เช็ก name/text</>}
      />
      <Code
        id="3-015"
        section={T2}
        phase="parts"
        title={<>isChatIn เช็กช่องของแต่ละชนิด</>}
        body={<><C>isChatIn(message)</C> ใช้ <C>message is ChatIn</C> ให้ TypeScript รู้ชนิดเมื่อคืน <C>true</C></>}
        snippet="server"
        lines={[[35, 39]]}
      />
      <Anatomy
        id="3-016"
        section={T2}
        phase="parts"
        title={<><C>switch</C>: แยกทางตามค่า</>}
        body={<>ใช้ค่า <C>type</C> เลือกทางที่ตรงกัน ข้อ 3 ใช้แยก nick / chat / error</>}
        pieces={[
          { text: 'switch (' },
          { text: 'value', n: 1 },
          { text: ') { ' },
          { text: "case 'nick':", n: 2 },
          { text: ' … }' },
        ]}
        items={[
          <>ค่าที่จะตรวจ</>,
          <>ทางที่ตรงกับค่า</>,
          <>แต่ละ case ทำงานเมื่อค่าเท่ากัน</>,
        ]}
      />
      <Code
        id="3-017"
        section={T2}
        phase="parts"
        title={<>handleMessage รับเฉพาะข้อความที่ผ่านการเช็ก</>}
        body={<><C>handleMessage(socket, raw)</C> ใช้ <C>parseMessage(raw)</C> อ่านซอง แล้วเตรียม <C>message</C> ให้ข้อ 3 แยกทาง</>}
        snippet="server"
        lines={[[115, 118]]}
      />
      <Error
        id="3-018"
        section={T2}
        phase="watchout"
        title={<>ถ้าอ่าน JSON โดยไม่ดัก error</>}
        symptom={<>server อาจหยุดเมื่อ SyntaxError หลุดจาก handler</>}
        cause={<><C>JSON.parse</C> throw เมื่อข้อความไม่ใช่ JSON</>}
        fix={<>ดัก error แล้วตอบ error กลับแทน</>}
        visual={<Wire mode="bad" />}
      />

      <Topic id="3-019" section={T3} title={<>{T3}</>} body={<>ws ไม่มีคำว่า "ทุกคน"</>} visual={<ChatRoom mode="all" />} />
      <Explain
        id="3-020"
        section={T3}
        phase="know"
        title={<>ws มีแค่รายชื่อ socket</>}
        body={<><C>wss.clients</C> คือชุด socket ที่ต่ออยู่ · กรองด้วย <C>readyState === WebSocket.OPEN</C> · ข้อ 3 ใช้เป็นกลุ่มผู้รับ</>}
        visual={<ChatRoom mode="loop" />}
      />
      <Anatomy
        id="3-021"
        section={T3}
        phase="parts"
        title={<><C>readyState === WebSocket.OPEN</C>: ด่านก่อนส่ง</>}
        body={<><C>send</C> บรรทัด 56 ข้ามสายที่ยังไม่เปิด ข้อ 2 ใช้เลือกผู้รับใน <C>broadcast</C></>}
        pieces={[
          { text: 'socket' },
          { text: '?.readyState', n: 1 },
          { text: ' === ' },
          { text: 'WebSocket.OPEN', n: 2 },
        ]}
        items={[
          <>ค่าสถานะของสาย: 1 คือเปิดอยู่</>,
          <>ค่าคงที่ของสถานะเปิด</>,
        ]}
      />
      <Explain
        id="3-022"
        section={T3}
        phase="parts"
        title={<>for…of หยิบสมาชิกมาทีละตัว</>}
        body={<><C>{'for (const item of iterable) { … }'}</C> · วนบนชุดหรืออาร์เรย์ <C>stop</C> ใช้ที่บรรทัด 106 และข้อ 2 ใช้วนกลุ่มผู้รับ</>}
      />
      <Explain
        id="3-023"
        section={T3}
        phase="parts"
        title={<>ถึงคนเดียว หรือ ถึงทุกคน</>}
        body={<>ข้อ 3 เลือกตาม <C>type</C> · nick กับ error ใช้ <C>sendJson</C> · chat ใช้ <C>broadcast(clients, message)</C> จากข้อ 2</>}
        visual={<ChatRoom mode="one" />}
      />
      <Explain
        id="3-024"
        section={T3}
        phase="example"
        title={<>ต้นพิมพ์ "สวัสดี"</>}
        body={<>แท็บ A ตั้งชื่อว่า ต้น แล้วส่ง chat ทุกแท็บได้ <C>{`{ type: 'chat', from: 'ต้น', text: 'สวัสดี' }`}</C></>}
        visual={<ChatRoom mode="chat" />}
      />
      <Error
        id="3-025"
        section={T3}
        phase="watchout"
        title={<>ทุกคนเห็น "ตอนนี้คุณชื่อ ต้น"</>}
        symptom={<>ทุกแท็บได้ข้อความยืนยันชื่อ</>}
        cause={<>ส่งข้อความที่ควรถึงคนเดียวแบบหาทุกคน</>}
        fix={<>ข้อความถึงคนเดียวใช้ <C>sendJson</C></>}
        visual={<ChatRoom mode="oops" />}
      />

      <Topic
        id="3-026"
        section={T4}
        title={<>{T4}</>}
        visual={<Flow steps={['Nest', 'start', 'listening']} />}
      />
      <Code
        id="3-027"
        section={T4}
        phase="know"
        title={<><C>@Injectable</C> ให้ Nest สร้าง ChatServer</>}
        body={<><C>@Injectable()</C> ที่ 61 ทำให้คลาสเป็น provider ใช้ <C>{'@Module({ providers: [ChatServer] })'}</C> ลงทะเบียนที่ 126</>}
        snippet="server"
        lines={[[61, 62], [126, 127]]}
      />
      <Code
        id="3-028"
        section={T4}
        phase="parts"
        title={<><C>onModuleInit</C> / <C>onModuleDestroy</C>: เปิดและปิด server</>}
        body={<>Nest เรียกสองตัวนี้เอง · อ่านพอร์ตจาก <C>process.env</C> · <C>start</C> ตอนพร้อม · <C>stop()</C> ตอนปิด</>}
        snippet="server"
        lines={[[70, 76]]}
      />
      <Anatomy
        id="3-029"
        section={T4}
        phase="parts"
        title={<><C>new WebSocketServer</C>: เปิด server ฟังพอร์ต</>}
        body={<><C>start</C> คืน Promise ของพอร์ตที่ได้</>}
        pieces={[
          { text: 'new WebSocketServer', n: 1 },
          { text: '({ ' },
          { text: 'port', n: 2 },
          { text: ' })' },
        ]}
        items={[
          <>สร้าง server ของ ws</>,
          <>0 = พอร์ตว่าง</>,
          <>start ที่ server.ts:81</>,
        ]}
      />
      <Code
        id="3-030"
        section={T4}
        phase="parts"
        title={<><C>once(&apos;listening&apos;)</C> แล้วอ่านพอร์ตด้วย <C>address()</C></>}
        body={<><C>start</C> ครอบด้วย <C>new Promise</C> · <C>once(&apos;listening&apos;)</C> รอครั้งเดียว · <C>address()</C> อ่านพอร์ต</>}
        snippet="server"
        lines={[[79, 85]]}
      />
      <Code
        id="3-031"
        section={T4}
        phase="parts"
        title={<><C>wss.on(&apos;connection&apos;)</C>: รับสายใหม่</>}
        body={<>เรียกทุกครั้งที่มีคนต่อเข้า · <C>socket</C> คือสายนั้น · ตรงนี้ตั้งชื่อ ส่ง welcome และติด handler</>}
        snippet="server"
        lines={[[90, 96]]}
      />
      <Code
        id="3-032"
        section={T4}
        phase="parts"
        title={<>เปิดพอร์ตไม่ได้: <C>error</C> กับ <C>logger.error</C></>}
        body={<><C>new Logger(&apos;Lesson03&apos;)</C> ตั้งชื่อ log · <C>wss.once(&apos;error&apos;)</C> ฟังตอนเปิดไม่สำเร็จ · <C>logger.error</C> พิมพ์สาเหตุ</>}
        snippet="server"
        lines={[[67, 67], [86, 89]]}
      />

      <Topic id="3-033" section={T5} title={<>{T5}</>} visual={<ChatRoom />} />
      <Code
        id="3-034"
        section={T5}
        phase="parts"
        title={<>server จำชื่อของแต่ละสายด้วย Map</>}
        body={<><C>new Map()</C> ที่ 65 สร้างตารางว่าง · <C>map.set(socket, name)</C> ที่ 92 จับคู่สายกับชื่อ</>}
        snippet="server"
        lines={[[65, 65], [92, 92]]}
      />
      <Anatomy
        id="3-035"
        section={T5}
        phase="parts"
        title={<><C>map.get</C>: หาค่าของ key</>}
        body={<>ข้อ 3 ใช้หาชื่อของผู้ส่งจาก socket</>}
        pieces={[
          { text: 'map', n: 1 },
          { text: '.get(' },
          { text: 'key', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>Map ที่เก็บชื่อของแต่ละ socket</>,
          <>key คือ socket ของคนส่ง</>,
          <>คืนชื่อ หรือ undefined ถ้าไม่มี</>,
        ]}
      />
      <Code
        id="3-036"
        section={T5}
        phase="parts"
        title={<>close: เอาชื่อของสายที่ปิดแล้วออก</>}
        body={<><C>socket.on(&apos;close&apos;, handler)</C> เรียกตอนสายปิด · <C>map.delete(socket)</C> เอาชื่อออก</>}
        snippet="server"
        lines={[[95, 95]]}
      />
      <Code
        id="3-037"
        section={T5}
        phase="parts"
        title={<>message: อ่านข้อมูลดิบเป็น string</>}
        body={<>event <C>message</C> ให้ข้อมูลดิบ · <C>raw.toString()</C> แปลงเป็น string · <C>handleMessage</C> รับต่อ</>}
        snippet="server"
        lines={[[94, 94]]}
      />
      <Code
        id="3-038"
        section={T5}
        phase="parts"
        title={<>stop: ตัดทุกสายแล้วหยุดรับสายใหม่</>}
        body={<><C>socket.terminate()</C> ตัดสายทันที · <C>wss.close(callback)</C> หยุดรับสายใหม่ · <C>resolve</C> เมื่อปิดเสร็จ</>}
        snippet="server"
        lines={[[103, 107]]}
      />

      <Topic
        id="3-039"
        section={T6}
        title={<>{T6}</>}
        visual={<Flow steps={['หน้าเว็บ', 'useLesson', 'WebSocket']} />}
      />
      <Code
        id="3-040"
        section={T6}
        phase="know"
        title={<><C>client.ts</C> คือ zustand store ของบทนี้</>}
        body={<><C>create&lt;State&gt;((set, get) =&gt; …)</C> สร้าง hook · state: status/socket/messages · งานมือ 1–3 ใน <C>connect</C> งานมือ 4 ใน <C>send</C></>}
        snippet="store"
        lines={[[15, 21], [24, 27]]}
      />
      <Code
        id="3-041"
        section={T6}
        phase="parts"
        title={<><C>get()</C>: อ่าน state ปัจจุบัน</>}
        body={<><C>connect</C> หาสายเก่าที่ 31 · <C>send</C> หาสายที่จะส่งที่ 55 · <C>close</C> หาสายที่จะปิดที่ 62</>}
        snippet="store"
        lines={[[31, 31], [55, 55], [62, 62]]}
      />
      <Code
        id="3-042"
        section={T6}
        phase="parts"
        title={<><C>set(partial)</C>: อัปเดตเฉพาะช่องที่ให้</>}
        body={<><C>connect</C> ตั้ง <C>socket</C> กับ <C>status</C> ที่ 40 · <C>onopen</C> เปลี่ยน <C>status</C> เป็น open ที่ 41</>}
        snippet="store"
        lines={[[40, 41]]}
      />
      <Code
        id="3-043"
        section={T6}
        phase="parts"
        title={<><C>set(state =&gt; …)</C> และ <C>slice(-50)</C></>}
        body={<>ใช้ค่าล่าสุดแล้วต่อข้อความใหม่ · <C>slice(-50)</C> เก็บ 50 อันล่าสุด</>}
        snippet="store"
        lines={[[44, 47]]}
      />
      <Code
        id="3-044"
        section={T6}
        phase="parts"
        title={<><C>socket.onopen</C>: ต่อติดแล้ว</>}
        body={<>สร้างสายด้วย <C>new WebSocket(url)</C> แล้วรอ event นี้ · <C>set</C> เปลี่ยน <C>status</C> เป็น open (client.ts:41)</>}
        snippet="store"
        lines={[[39, 41]]}
      />
      <Code
        id="3-045"
        section={T6}
        phase="parts"
        title={<><C>close()</C>: ปิดสายแล้วล้าง store</>}
        body={<>ปิด <C>onclose</C> ก่อนปิดสาย · <C>set</C> ให้ <C>socket</C> เป็น null และ <C>status</C> เป็น closed</>}
        snippet="store"
        lines={[[61, 67]]}
      />
      <Example
        id="3-046"
        section={T6}
        phase="example"
        title={<>ผลรันจริง: ต่อติดแล้ว status เป็น open</>}
        body={<>check ต่อ store แล้วรอจนสถานะเปลี่ยน · ผลรันพิมพ์สถานะที่ได้จริง</>}
        snippet="openRun"
        lines={[[60, 62]]}
      />

      <Topic id="3-047" section={T7} title={<>{T7}</>} body={<>server กลับมา แต่ browser ไม่ต่อ</>} visual={<StatusLine />} />
      <Code
        id="3-048"
        section={T7}
        phase="know"
        title={<><C>socket.onclose</C>: หลุดแล้วจบแค่นั้น</>}
        body={<>เรียกครั้งเดียวตอนสายปิด · <C>set</C> สถานะเป็น closed · ไม่มีใครสร้างสายใหม่ให้ (client.ts:51)</>}
        snippet="store"
        lines={[[51, 51]]}
      />
      <Code
        id="3-049"
        section={T7}
        phase="parts"
        title={<>ต่อใหม่ = เริ่มใหม่ทั้งหมด</>}
        body={<>ปุ่ม “ต่อใหม่” ที่ <C>page.tsx</C> เรียก <C>connect(url)</C> อีกครั้ง · สร้างสายใหม่และได้ชื่อ guest ใหม่</>}
        snippet="store"
        lines={[[31, 37], [39, 41]]}
        highlight={[[39, 40]]}
      />
      <Code
        id="3-050"
        section={T7}
        phase="parts"
        title={<><C>store.subscribe</C>: จดทุกครั้งที่สถานะเปลี่ยน</>}
        body={<>คืนฟังก์ชันเลิกฟัง · check ใช้เก็บลำดับ status · เลิกฟังที่บรรทัด 144</>}
        snippet="check"
        lines={[[132, 135]]}
      />
      <Example
        id="3-051"
        section={T7}
        phase="example"
        title={<>ผลรันจริง: ปิด server แล้วเปิดใหม่</>}
        body={<>check ปิด server แล้วเปิดที่พอร์ตเดิม · status จบที่ <C>closed</C></>}
        snippet="reconnectRun"
        lines={[[136, 146]]}
      />
      <Error
        id="3-052"
        section={T7}
        phase="watchout"
        title={<>พิมพ์ตอนหลุด ข้อความหายเงียบ</>}
        symptom={<>กดส่งแล้วไม่มีใครเห็น ไม่มี error</>}
        cause={<>สายปิดแล้ว และไม่มีที่เก็บข้อความรอไว้</>}
        fix={<>ดูสถานะก่อนส่ง หรือต่อใหม่ก่อน</>}
        visual={<StatusLine mode="lost" />}
      />

      <Topic
        id="3-053"
        section={T8}
        title={<>{T8}</>}
        visual={<Flow steps={['ปุ่ม / ฟอร์ม', 'send', 'WebSocket']} />}
      />
      <Code
        id="3-054"
        section={T8}
        phase="know"
        title={<>หน้าเว็บใช้ URL ของ WebSocket จาก config</>}
        body={<><C>NEXT_PUBLIC_…</C> ตั้ง URL ให้หน้า client · <C>??</C> ใช้ค่าเริ่มต้น <C>ws://localhost:3003</C> · <C>&quot;use client&quot;</C> ที่บรรทัด 1</>}
        snippet="page"
        lines={[[1, 1], [13, 13]]}
      />
      <Code
        id="3-055"
        section={T8}
        phase="parts"
        title={<><C>useEffect</C> ต่อสายเมื่อเปิดหน้า</>}
        body={<>เรียก <C>connect</C> ตอนเริ่ม · คืน cleanup ที่เรียก <C>close</C> ตอนออกจากหน้า</>}
        snippet="page"
        lines={[[28, 31]]}
      />
      <Code
        id="3-056"
        section={T8}
        phase="parts"
        title={<><C>useState</C> และ <C>useRef</C> เก็บค่าของหน้า</>}
        body={<><C>useState</C> เก็บค่าที่พิมพ์ · <C>useRef</C> เก็บค่าที่ไม่ทำให้ render ใหม่ · <C>seen</C> กันจด log ซ้ำ</>}
        snippet="page"
        lines={[[24, 26]]}
      />
      <Code
        id="3-057"
        section={T8}
        phase="parts"
        title={<>onChange / onClick / onSubmit</>}
        body={<><C>onChange</C> อัปเดตช่อง · <C>onClick</C> เรียกฟังก์ชัน · <C>onSubmit</C> เรียก <C>preventDefault</C> กันโหลดหน้าใหม่</>}
        snippet="page"
        lines={[[61, 61], [71, 71], [94, 98]]}
      />
      <Code
        id="3-058"
        section={T8}
        phase="parts"
        title={<><C>map</C> เปลี่ยนข้อความเป็นแถว</>}
        body={<>แต่ละข้อความกลายเป็น <C>&lt;li&gt;</C> · <C>{'key={i}'}</C> ให้ React รู้ว่าแถวไหนคือแถวไหน</>}
        snippet="page"
        lines={[[81, 81], [83, 88]]}
      />
      <Code
        id="3-059"
        section={T8}
        phase="parts"
        title={<><C>Record</C> จับคู่สถานะกับข้อความ</>}
        body={<>ตารางนี้จับคู่ <C>status</C> กับข้อความ · <C>{'status === "closed" && …'}</C> แสดงปุ่มต่อใหม่</>}
        snippet="page"
        lines={[[15, 19]]}
      />

      <Topic
        id="3-060"
        section={T9}
        title={<>{T9}</>}
        visual={<Flow steps={['store', 'useLog', 'EventLog']} />}
      />
      <Code
        id="3-061"
        section={T9}
        phase="know"
        title={<><C>useLog()</C> ให้รายการและฟังก์ชันจด log</>}
        body={<>คืน <C>entries</C> <C>add</C> <C>clear</C> · <C>add(kind, text)</C> จดหนึ่งบรรทัด · <C>EventLog</C> แสดงที่บรรทัด 110</>}
        snippet="page"
        lines={[[23, 23], [36, 36], [44, 44]]}
      />
      <Code
        id="3-062"
        section={T9}
        phase="parts"
        title={<><C>filter</C> + <C>includes</C> เลือกข้อความที่ยังไม่จด</>}
        body={<>เทียบกับ <C>seen.current</C> · <C>sendAndLog</C> ส่งแล้วจด JSON ที่ส่ง · <C>JSON.stringify</C> ใช้ทำ log</>}
        snippet="page"
        lines={[[34, 39], [48, 51]]}
      />

      <Topic
        id="3-063"
        section={T10}
        title={<>{T10}</>}
        visual={<Flow steps={['เริ่ม Nest', 'รัน test', 'ล้าง state']} />}
      />
      <Code
        id="3-064"
        section={T10}
        phase="know"
        title={<><C>exercises</C> สร้างชุด check ของแต่ละข้อ</>}
        body={<><C>exercises(fileUrl, files)</C> คืน <C>exercise(n, title, check)</C> · ถ้ายังมี <C>todo(n)</C> จะข้ามข้อนั้น</>}
        snippet="check"
        lines={[[8, 8]]}
      />
      <Code
        id="3-065"
        section={T10}
        phase="parts"
        title={<><C>startLesson</C> / <C>afterAll</C> / <C>afterEach</C></>}
        body={<><C>startLesson(Module)</C> เปิด Nest ใน <C>beforeAll</C> · <C>app.get</C> ดึง server · <C>afterEach</C> ตัดสาย <C>splice(0)</C> · <C>afterAll</C> ปิด · port 0</>}
        snippet="check"
        lines={[[13, 23]]}
      />
      <Code
        id="3-066"
        section={T10}
        phase="parts"
        title={<><C>getState</C> / <C>setState</C> อ่านและคืนค่า store</>}
        body={<><C>getState()</C> อ่านค่าปัจจุบัน · <C>setState(next, true)</C> แทน state ทั้งก้อน · check ใช้รีเซ็ต</>}
        snippet="check"
        lines={[[11, 11], [22, 22], [61, 61]]}
      />

      <Topic
        id="3-067"
        section={T11}
        title={<>{T11}</>}
        visual={<Flow steps={['join', 'รอข้อความ', 'ตรวจผล']} />}
      />
      <Code
        id="3-068"
        section={T11}
        phase="know"
        title={<>join เก็บข้อความดิบและ JSON ที่อ่านได้</>}
        body={<>เก็บ <C>data.toString()</C> ลง <C>raw</C> · <C>JSON.parse</C> ลง <C>inbox</C> · <C>push</C> เก็บผู้ใช้</>}
        snippet="check"
        lines={[[29, 40]]}
      />
      <Code
        id="3-069"
        section={T11}
        phase="parts"
        title={<><C>new Promise</C> กับ <C>once</C> รอ open</>}
        body={<>สำเร็จเมื่อ <C>open</C> · ล้มเหลวเมื่อ <C>error</C> · ใช้ใน <C>join</C> บรรทัด 41–44</>}
        snippet="check"
        lines={[[41, 44]]}
      />
      <Code
        id="3-070"
        section={T11}
        phase="parts"
        title={<><C>waitUntil</C> รอให้เงื่อนไขเป็นจริง</>}
        body={<>วน <C>sleep(10)</C> จน <C>done()</C> จริง · ครบเวลายังไม่จริง throw พร้อมบอกสิ่งที่รอ</>}
        snippet="check"
        lines={[[50, 54]]}
      />
      <Code
        id="3-071"
        section={T11}
        phase="parts"
        title={<><C>it</C> + <C>console.log</C> + <C>toMatchObject</C></>}
        body={<><C>it(title, check)</C> รัน test · <C>console.log</C> พิมพ์ค่าจริง · <C>toMatchObject</C> เช็กเฉพาะบางช่อง</>}
        snippet="check"
        lines={[[60, 69]]}
      />
      <Anatomy
        id="3-072"
        section={T11}
        phase="parts"
        title={<><C>expect</C> ใส่ข้อความบอกใบ้ แล้วเทียบ</>}
        body={<>ข้อ 1 ใช้ <C>toEqual</C> เทียบ object · <C>toBeNull</C> เช็ก null · <C>not.toThrow</C> เช็กไม่ throw</>}
        pieces={[
          { text: 'expect(' },
          { text: 'actual', n: 1 },
          { text: ', ' },
          { text: 'hint', n: 2 },
          { text: ').toEqual(' },
          { text: 'expected', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ค่าจริง</>,
          <>คำใบ้</>,
          <>ค่าที่คาดไว้</>,
        ]}
      />
      <Code
        id="3-073"
        section={T11}
        phase="parts"
        title={<><C>every</C> / <C>some</C> / <C>toBe</C> ตรวจหลายคน</>}
        body={<>ข้อ 2 ใช้ <C>every</C> ตรวจทุกคน · <C>toBe</C> เช็กจำนวน · <C>some</C> ใช้ใน <C>has</C></>}
        snippet="check"
        lines={[[90, 93]]}
      />
      <Explain
        id="3-074"
        section={T11}
        phase="example"
        title={<>ข้อ 3 ตรวจว่าใครได้รับข้อความ</>}
        body={<>ชื่อใหม่ถึงคนตั้งคนเดียว · แชทถึงทั้งคู่ · error สี่แบบถึงเฉพาะคนส่ง</>}
        visual={<ChatRoom mode="one" />}
      />

      <Steps
        id="3-075"
        section="Closing"
        title={<>ข้อไหนใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · <C>JSON.parse</C> / <C>try/catch</C> / <C>typeof</C> (9/13/14)</>,
          <>ข้อ 2 · <C>for…of</C> / <C>OPEN</C> / <C>sendJson</C> (22/21/11)</>,
          <>ข้อ 3 · <C>switch</C> / <C>map.get</C> / <C>broadcast</C> (16/35/23)</>,
        ]}
      />
      <Steps
        id="3-076"
        section="Closing"
        title={<>ลงมือทำบท 03</>}
        items={[
          <>เปิด <C>lessons/03-raw-ws-limits/</C></>,
          <><C>server.ts</C>: ลบ <C>todo(N)</C> ใต้ 👉 แล้วเขียน</>,
          <><C>client.ts</C>: งานมือ 1–4</>,
          <><C>pnpm chapter 03</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ</>,
        ]}
      />
      <Output id="3-077" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="3-078" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="3-079"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>JSON ไปกลับ และช่อง type ต้องทำเอง</>,
          <>ส่งหาทุกคน = วนลูปเอง</>,
          <>ไม่มีห้อง ไม่มี ack ไม่มี reconnect</>,
          <>บท 04: Socket.IO ทำเรื่องเหล่านี้ให้</>,
        ]}
        visual={<HandMade />}
      />
      <Sources
        id="3-080"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN: WebSocket.send()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState">MDN: WebSocket.readyState</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse">MDN: JSON.parse()</A>,
          <A href="https://zustand.docs.pmnd.rs/reference/apis/create">Zustand: create</A>,
          <A href="https://docs.nestjs.com/fundamentals/lifecycle-events">Nest: lifecycle</A>,
          <A href="https://github.com/websockets/ws/blob/master/README.md">ws: README</A>,
          <A href="https://socket.io/docs/v4/">Socket.IO: Introduction</A>,
        ]}
      />
    </Deck>
  );
}
