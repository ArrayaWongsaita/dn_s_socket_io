import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Focus, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ClientSteps, GatewayMap, Layers, Lifeline, TwoClients, Upgrade, WrongDoor } from '../visuals/part-04';
import { listings, meta, outputs } from './part-04.data';

const T1 = 'Socket.IO: ชั้นที่อยู่บน WebSocket';
const T2 = 'ต่อด้วย polling ก่อน แล้ว upgrade';
const T3 = 'ฝั่ง server: gateway และคำสั่ง';
const T_SERVER = 'ฝั่ง server: การตั้งค่าและ ack';
const T4 = 'ฝั่ง client: state และ action';
const T_CONNECT = 'เริ่มต่อเข้า namespace';
const T_TRANSPORT = 'จดสายที่ใช้ตามลำดับ';
const T_PAGE = 'หน้าเว็บ: อ่าน state';
const T_PAGE_ADDR = 'หน้าเว็บ: ที่อยู่และปุ่ม';
const T_SETUP = 'check: เปิดและเก็บกวาด';
const T_TESTS = 'check: เลือกตัวอย่างและรอผล';
const T_TESTS_SKIP = 'check: ข้ามข้อที่ยังไม่ทำ';
const T_RESULT = 'check: ตรวจคำตอบและการต่อ';
const T_PROMISE = 'check: รอด้วย Promise และเวลา';

const pageFlow = ['ปุ่มบนหน้า', 'action ใน store', 'state บนหน้า'];
const addrFlow = ['API_URL', 'ต่อ server', 'ส่ง event'];
const setupFlow = ['เปิด server', 'รันแต่ละ test', 'คืน state', 'ปิด server'];
const testFlow = ['อ่านไฟล์โจทย์', 'เลือก test', 'รอผล'];
const skipFlow = ['อ่าน client.ts', 'หา todo', 'ข้ามข้อนั้น'];
const resultFlow = ['ส่ง event', 'รอ ack', 'เทียบคำตอบ'];
const promiseFlow = ['สร้าง Promise', 'รอ resolve', 'race กับเวลา'];

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="4-001" section="Opening" title={<>Socket.IO คืออะไร</>} body={<>ของที่บท 03 ต้องทำเอง มีคนทำไว้ให้แล้ว</>} />

      <Objectives
        id="4-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า Socket.IO <B>เพิ่มอะไร</B> และต่อด้วย <B>polling ก่อน</B></>,
          <>รู้ว่า <B>แต่ละคำสั่ง</B> ทำอะไร ใช้ตอนไหน</>,
          <>เขียน <B>gateway</B> แรก และต่อ <C>io()</C> เข้า <C>lesson04</C></>,
        ]}
      />

      <Focus
        id="4-003"
        section="Opening"
        title={<>บทนี้จะเห็นอะไร</>}
        body={<>กด “ต่อ server” แล้วดู id, transport ที่เปลี่ยนจาก polling เป็น websocket และคำตอบจาก gateway</>}
        visual={<ClientSteps />}
      />

      <Topic id="4-004" section={T1} title={<>{T1}</>} body={<>library + protocol ไม่ใช่ WebSocket อีกตัว</>} visual={<Layers />} />

      <Explain
        id="4-005"
        section={T1}
        phase="know"
        title={<>event 'hello' เดินทางผ่านชั้นไหนบ้าง</>}
        body={<>เราส่ง event ชื่อ <C>hello</C> ชั้น <B>Socket.IO</B> ห่อชื่อกับข้อมูลเป็นแพ็กเก็ต แล้วชั้น <B>Engine.IO</B> พามันไปตามสายถึง server</>}
        visual={<Layers trace />}
      />

      <Explain
        id="4-006"
        section={T1}
        phase="parts"
        title={<>event มีชื่อ: ไม่ต้องใส่ type ใน JSON เอง</>}
        body={<>บท 03 ต้อง <C>JSON.stringify</C> พร้อม type แล้วแยกเองว่าเป็นข้อความแบบไหน ตอนนี้ส่ง <B>ชื่อ event</B> ไปพร้อมข้อมูลได้เลย</>}
        visual={<Layers highlight="events" />}
      />

      <Explain
        id="4-007"
        section={T1}
        phase="parts"
        title={<>หลุดแล้วต่อใหม่เอง</>}
        body={<>มี heartbeat คอยดูว่าสายยังอยู่ไหม พอสายขาดก็ลอง <B>ต่อใหม่เอง</B> โดยรอนานขึ้นทีละรอบ ของที่ส่งตอนหลุดถูกเก็บไว้ส่งทีหลัง</>}
        visual={<Layers highlight="reconnect" />}
      />

      <Explain
        id="4-008"
        section={T1}
        phase="parts"
        title={<>ส่งหาหลายคน และขอคำตอบได้</>}
        body={<>ส่งหาทุกคนหรือเฉพาะ <B>ห้อง</B> ได้โดยไม่ต้องวนลูปเอง และขอ <B>ack</B> (คำตอบของ event นั้น) ได้ บท 09 และ 11-12 ลงลึก</>}
        visual={<Layers highlight="rooms" />}
      />

      <Error
        id="4-009"
        section={T1}
        phase="watchout"
        title={<>new WebSocket() ต่อ server ของ Socket.IO ไม่ได้</>}
        symptom={<>ต่อไม่ติด หรือคุยกันไม่รู้เรื่อง</>}
        cause={<>Socket.IO ใส่ข้อมูลของตัวเองลงทุกแพ็กเก็ต</>}
        fix={<>ใช้ <C>io()</C> จาก socket.io-client</>}
        visual={<TwoClients />}
      />

      <Topic id="4-010" section={T2} title={<>{T2}</>} body={<>ชัวร์ก่อน เร็วทีหลัง</>} visual={<Upgrade />} />

      <Explain
        id="4-011"
        section={T2}
        phase="know"
        title={<>io() เริ่มด้วย HTTP แล้วย้ายไป WebSocket</>}
        body={<>ค่าเริ่มต้นของบทนี้คือ <B>HTTP long-polling</B> แล้วลองเปิด WebSocket ถ้าเปิดได้ก็ <B>upgrade</B> ย้ายไปใช้สายนั้น และปิดทางเดิม</>}
        visual={<Upgrade focus="upgrade" />}
      />

      <Explain
        id="4-012"
        section={T2}
        phase="parts"
        title={<>long-polling: ใช้ได้ทุกที่ แต่ช้ากว่า</>}
        body={<>GET ค้างไว้รอรับของ (server ตอบทันทีที่มีของ) และ POST สั้นๆ เพื่อส่ง คุยต่อด้วย HTTP หลาย request</>}
        visual={<Upgrade focus="polling" />}
      />

      <Explain
        id="4-013"
        section={T2}
        phase="parts"
        title={<>ทำไมไม่ลอง WebSocket ก่อน</>}
        body={<>บาง proxy หรือ firewall บล็อก WebSocket ถ้ารอให้มันล้มก่อน อาจช้าถึง 10 วินาที เริ่มด้วย HTTP จึงต่อติดแน่กว่า</>}
        visual={<Upgrade blocked />}
      />

      <Topic id="4-014" section={T3} title={<>{T3}</>} body={<>รับ event ตามชื่อ แทน request ตาม path</>} visual={<GatewayMap />} />

      <Explain
        id="4-015"
        section={T3}
        phase="know"
        title={<>path คู่กับ controller ชื่อ event คู่กับ gateway</>}
        body={<>class ติด decorator แต่ละ method รับของตามชื่อ: event <C>hello</C> มาที่ namespace แล้วถึง method ของมัน</>}
        visual={<GatewayMap trace />}
      />

      <Code
        id="4-016"
        section={T3}
        phase="know"
        title={<>gateway แรกของเรา</>}
        body={<>มี 3 คำสั่ง: <C>@WebSocketGateway</C> บน class, <C>@SubscribeMessage</C> บน method และ <C>@Module</C> ที่ใส่ gateway ไว้ใน providers</>}
        snippet="server"
        lines={[[18, 26], [38, 39]]}
      />

      <Anatomy
        id="4-017"
        section={T3}
        phase="parts"
        title={<>@WebSocketGateway: รับที่ไหน</>}
        pieces={[
          { text: '@WebSocketGateway', n: 1 },
          { text: '({ ' },
          { text: "namespace", n: 2 },
          { text: ', ' },
          { text: 'cors', n: 3 },
          { text: ' })' },
        ]}
        items={[
          <>ติดบน class: class นี้รับ event ของ Socket.IO</>,
          <>ชื่อช่องที่ client ต่อ ที่ <C>server.ts:19</C> ใช้ <C>lesson04</C></>,
          <>ให้เว็บพอร์ต 3000 ต่อได้</>,
        ]}
      />

      <Anatomy
        id="4-018"
        section={T3}
        phase="parts"
        title={<>@SubscribeMessage: รับ event ชื่ออะไร</>}
        pieces={[
          { text: '@SubscribeMessage', n: 1 },
          { text: '(' },
          { text: 'eventName', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>ติดบน method: ให้ method นี้รับ event</>,
          <>ชื่อต้องตรงกับที่ client ส่ง และอยู่ที่ <C>server.ts:23</C></>,
        ]}
      />

      <Explain
        id="4-019"
        section={T3}
        phase="parts"
        title={<>namespace เป็นส่วนหนึ่งของที่อยู่</>}
        body={<>client ต่อที่ <C>http://localhost:3001/lesson04</C> ส่วน <C>/lesson04</C> คือ namespace ไม่ใช่ path ของ HTTP (บท 13 ลงลึก)</>}
        visual={<GatewayMap highlight="namespace" />}
      />

      <Anatomy
        id="4-020"
        section={T3}
        phase="parts"
        title={<>@Module: ใส่ gateway ไว้ใน providers</>}
        pieces={[
          { text: '@Module', n: 1 },
          { text: '({ ' },
          { text: 'providers', n: 2 },
          { text: ': [' },
          { text: 'GatewayClass', n: 3 },
          { text: '] })' },
        ]}
        items={[
          <>module คือกลุ่มของ class ที่ Nest จัดการให้</>,
          <>รายชื่อ class ที่ Nest จะสร้างให้</>,
          <><C>Lesson04Gateway</C> ที่ <C>server.ts:38</C></>,
        ]}
      />

      <Code
        id="4-021"
        section={T3}
        phase="parts"
        title={<>ข้อ 1 อยู่ตรงไหนใน server.ts</>}
        body={<>method <C>ping</C> ยังว่าง: เติม decorator กับคำตอบเอง ตัวอย่าง <C>hello</C> ด้านบนคือรูปแบบ</>}
        snippet="server"
        lines={[[28, 28], [30, 34]]}
      />

      <Error
        id="4-022"
        section={T3}
        phase="watchout"
        title={<>ลืมใส่ gateway ใน providers</>}
        symptom={<>client ได้ connect_error "Invalid namespace"</>}
        cause={<>Nest ไม่สร้าง gateway namespace จึงไม่มีอยู่</>}
        fix={<>ใส่ gateway ใน providers ของ module</>}
        visual={<GatewayMap broken />}
      />

      <Topic
        id="4-023"
        section={T_SERVER}
        title={<>{T_SERVER}</>}
        visual={<GatewayMap trace />}
      />

      <Example
        id="4-024"
        section={T_SERVER}
        phase="know"
        title={<><C>{'cors'}</C> ให้หน้าเว็บคุยข้าม origin</>}
        body={<>รูปแบบ <C>{'cors: options'}</C> ส่งตัวเลือก CORS ให้ Socket.IO ที่ <C>{'server.ts:20'}</C> เพราะเว็บกับ API อยู่คนละพอร์ต</>}
        snippet="gatewayHello"
        lines={[[18, 21]]}
      />

      <Example
        id="4-025"
        section={T_SERVER}
        phase="parts"
        title={<><C>{'origin'}</C> กำหนดว่าเว็บไหนต่อได้</>}
        body={<>รูปแบบ <C>{'cors: { origin: webOrigin }'}</C> ใน <C>{'server.ts:20'}</C> อ่าน <C>{'WEB_ORIGIN'}</C> ถ้าไม่ได้ตั้ง ให้ใช้เว็บพอร์ต 3000</>}
        snippet="gatewayHello"
        lines={[[19, 21]]}
      />

      <Example
        id="4-026"
        section={T_SERVER}
        phase="parts"
        title={<><C>{'return'}</C> ส่งค่ากลับเป็น ack</>}
        body={<>รูปแบบ <C>{'return value'}</C> ที่ <C>{'server.ts:25'}</C> ค่าออกจาก <C>{'hello()'}</C> กลับไปหา <C>{'ask'}</C> ของคนส่ง event</>}
        snippet="gatewayHello"
        lines={[[23, 26]]}
      />

      <Example
        id="4-027"
        section={T_SERVER}
        phase="parts"
        title={<><C>{'export default'}</C> ให้แอปโหลด module</>}
        body={<>ใช้ <C>{'export default class ModuleClass'}</C> ที่ <C>{'server.ts:39'}</C> ทั้ง dev app และ check โหลด module ของบทจากจุดนี้</>}
        snippet="gatewayHello"
        lines={[[38, 39]]}
      />

      <Topic id="4-028" section={T4} title={<>{T4}</>} body={<>เก็บ socket, สายที่ใช้ และคำตอบของ server</>} visual={<ClientSteps />} />

      <Code
        id="4-029"
        section={T4}
        phase="know"
        title={<><C>client.ts</C> คือ zustand store ของบทนี้</>}
        body={<>state เก็บ <C>socket</C>, <C>id</C>, <C>transports</C>, <C>reply</C> ข้อ 2–3 อยู่ใน <C>connect</C> ส่วน <C>ask</C> เขียนไว้ให้แล้ว</>}
        snippet="store"
        lines={[[20, 25], [28, 32]]}
      />

      <Code
        id="4-030"
        section={T4}
        phase="parts"
        title={<>state กับ action อยู่ใน type เดียว</>}
        body={<><C>LessonState</C> บอกว่ามีอะไรบ้าง: 4 ค่าและ 2 action หน้าเว็บจึงรู้ชนิดของทุกอย่าง</>}
        snippet="store"
        lines={[[19, 26]]}
      />

      <Code
        id="4-031"
        section={T4}
        phase="parts"
        title={<><C>create()</C>: สร้าง store ที่ React ใช้</>}
        body={<><C>{'create<LessonState>((set, get) => ({ … }))'}</C> คืน hook ชื่อ <C>useLesson</C> ใช้ที่ <C>client.ts:28</C></>}
        snippet="store"
        lines={[[28, 32]]}
      />

      <Code
        id="4-032"
        section={T4}
        phase="parts"
        title={<>connect: ช่วงที่เราเขียน (ข้อ 2–3)</>}
        body={<>12 บรรทัดนี้คือที่ว่างของโจทย์: สร้าง socket แล้วเก็บ id ที่เหลือเขียนไว้ให้แล้ว</>}
        snippet="store"
        lines={[[34, 45]]}
      />

      <Example
        id="4-033"
        section={T4}
        phase="parts"
        title={<>connect: ช่วงที่ให้มา จดชื่อสาย</>}
        body={<><C>addTransport</C> ต่อชื่อสายลง <C>transports</C> ทุกครั้งที่ Manager เปิดหรือ upgrade (<C>client.ts:47–53</C>)</>}
        snippet="storeRun"
        lines={[[47, 53]]}
      />

      <Example
        id="4-034"
        section={T4}
        phase="parts"
        title={<>action ask เก็บสถานะระหว่างรอ</>}
        body={<><C>{'client.ts:56–59'}</C> ใช้ <C>{'set(patch)'}</C> ขึ้น “รอคำตอบ…” แล้ว <C>{'get()'}</C> อ่าน socket ปัจจุบัน พอได้ ack จึงแทน <C>{'reply'}</C></>}
        snippet="ask"
        lines={[[56, 59]]}
      />

      <Compare
        id="4-035"
        section={T4}
        phase="parts"
        title={<><C>{'set({...})'}</C> กับ <C>{'set(fn)'}</C></>}
        left={<><C>{'set({ reply })'}</C> เขียนทับบาง key</>}
        right={<><C>{'set((state) => …)'}</C> อ่านค่าเดิมก่อนคืนค่าใหม่</>}
        takeaway={<>ใช้ <C>fn</C> เมื่อต้องต่อจากค่าเดิม</>}
      />

      <Example
        id="4-036"
        section={T4}
        phase="example"
        title={<>5 · emitWithAck: ส่ง event แล้วรอคำตอบ</>}
        body={<>รูปแบบ <C>socket.emitWithAck(event, ...args)</C> ได้ Promise ของ ack ที่ gateway <C>return</C> ใช้ใน <C>ask</C> ที่ <C>client.ts:58</C></>}
        snippet="ask"
        lines={[[56, 59]]}
      />

      <Topic
        id="4-037"
        section={T_CONNECT}
        title={<>{T_CONNECT}</>}
        visual={<ClientSteps highlight={1} />}
      />

      <Code
        id="4-038"
        section={T_CONNECT}
        phase="know"
        title={<>io มาจาก package ชื่อ socket.io-client</>}
        body={<>นำเข้า <C>io</C> ไว้สร้าง socket และ <C>type Socket</C> ไว้บอกชนิดใน state (<C>client.ts:1</C>)</>}
        snippet="store"
        lines={[[1, 1]]}
      />

      <Anatomy
        id="4-039"
        section={T_CONNECT}
        phase="know"
        title={<>1 · io(): สร้าง socket แล้วต่อเข้า namespace</>}
        body={<>ข้อ 2 อยู่ใน <C>connect</C> ที่ <C>client.ts:35–40</C></>}
        pieces={[
          { text: 'io', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: " + '/" },
          { text: 'namespace', n: 3 },
          { text: "')" },
        ]}
        items={[
          <>สร้าง socket แล้วต่อเอง</>,
          <>ที่อยู่ของ server</>,
          <>ชื่อ namespace ของ gateway</>,
        ]}
      />

      <Code
        id="4-040"
        section={T_CONNECT}
        phase="parts"
        title={<><C>{'autoConnect: false'}</C> สร้างไว้ก่อน</>}
        body={<>รูปแบบ <C>{'io(url, { autoConnect: false })'}</C> เลื่อนการต่อออกไป ที่ <C>{'client.ts:39'}</C> เป็น socket ชั่วคราวของโจทย์ ข้อ 2 ต้องเริ่มต่อเอง</>}
        snippet="store"
        lines={[[38, 39]]}
      />

      <Anatomy
        id="4-041"
        section={T_CONNECT}
        phase="parts"
        title={<>3 · once('connect'): ฟังครั้งเดียวตอนต่อติด</>}
        body={<>ข้อ 3 อยู่ใน <C>connect</C> ที่ <C>client.ts:42–45</C></>}
        pieces={[
          { text: 'socket' },
          { text: '.once', n: 1 },
          { text: "('connect'", n: 2 },
          { text: ', ' },
          { text: 'handler', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ฟังครั้งเดียว (<C>on</C> = ทุกครั้ง)</>,
          <>event ตอนต่อติด</>,
          <>อ่าน <C>socket.id</C> ใน callback</>,
        ]}
      />

      <Explain
        id="4-042"
        section={T_CONNECT}
        phase="parts"
        title={<><C>socket.id</C> มีค่าหลัง connect</>}
        body={<>id คือรหัสที่ server ตั้งให้ socket นี้ อ่านใน callback ของ <C>connect</C> แล้วเก็บลง state (<C>client.ts:43</C>)</>}
        visual={<ClientSteps highlight={3} />}
      />

      <Error
        id="4-043"
        section={T_CONNECT}
        phase="watchout"
        title={<>ต่อด้วย io(url) เฉยๆ แล้วไม่มีคำตอบ</>}
        symptom={<>ต่อติด แต่ส่ง hello แล้วเงียบ</>}
        cause={<>ไม่ใส่ namespace จึงไปอยู่ที่ <C>/</C> ซึ่งไม่มี gateway</>}
        fix={<>ต่อท้าย url ด้วย <C>/lesson04</C></>}
        visual={<WrongDoor />}
      />

      <Topic
        id="4-044"
        section={T_TRANSPORT}
        title={<>{T_TRANSPORT}</>}
        visual={<Upgrade focus="upgrade" />}
      />

      <Example
        id="4-045"
        section={T_TRANSPORT}
        phase="know"
        title={<><C>{'socket.io.engine'}</C> เข้าถึงสายที่วิ่งจริง</>}
        body={<>รูปแบบ <C>{'socket.io.engine'}</C> อ่าน Engine.IO จาก Manager ใช้ใน <C>{'connect'}</C> ที่ <C>{'client.ts:51–52'}</C> เพื่ออ่านและเฝ้าดูสาย</>}
        snippet="storeRun"
        lines={[[50, 53]]}
      />

      <Example
        id="4-046"
        section={T_TRANSPORT}
        phase="parts"
        title={<>2 · socket.io.on('open'): สายเปิดแล้ว</>}
        body={<><C>manager.on(event, handler)</C> ฟังทุกครั้งที่ event มา <C>connect</C> ที่ <C>client.ts:50–51</C> ฟัง <C>open</C> แล้วอ่าน <C>engine.transport.name</C></>}
        snippet="storeOpen"
        lines={[[50, 53]]}
        highlight={[[50, 51]]}
      />

      <Example
        id="4-047"
        section={T_TRANSPORT}
        phase="parts"
        title={<>4 · engine.once('upgrade'): ย้ายไป websocket</>}
        body={<><C>engine.once(event, handler)</C> ฟังครั้งเดียว ที่ <C>client.ts:52</C> callback ได้ transport ใหม่</>}
        snippet="storeUpgrade"
        lines={[[50, 53]]}
        highlight={[[52, 52]]}
      />

      <Example
        id="4-048"
        section={T_TRANSPORT}
        phase="parts"
        title={<><C>{'set(updater)'}</C> ต่อท้ายประวัติสาย</>}
        body={<><C>{'addTransport'}</C> ที่ <C>{'client.ts:48–49'}</C> อ่าน <C>{'state.transports'}</C> ล่าสุด แล้วคืน array ใหม่ที่ต่อท้ายชื่อสาย</>}
        snippet="storeRun"
        lines={[[48, 49]]}
      />

      <Compare
        id="4-049"
        section={T_TRANSPORT}
        phase="parts"
        title={<>Manager กับ engine ต่างกัน</>}
        left={<><C>socket.io</C>: ถือการต่อและ event ของ Manager</>}
        right={<><C>socket.io.engine</C>: สายจริง มี transport</>}
        takeaway={<>ฟัง event ให้ถูกชั้น</>}
      />

      <Example
        id="4-050"
        section={T_TRANSPORT}
        phase="example"
        title={<>ผลรันจริง: polling แล้ว websocket</>}
        body={<>check ต่อ server ผ่าน store แล้วอ่านประวัติ <C>transports</C> ใน <C>check.test.ts:50–56</C></>}
        snippet="storeRun"
        lines={[[48, 53]]}
      />

      <Topic
        id="4-051"
        section={T_PAGE}
        title={<>{T_PAGE}</>}
        visual={<Flow steps={pageFlow} />}
      />

      <Code
        id="4-052"
        section={T_PAGE}
        phase="know"
        title={<><C>{'"use client"'}</C> ให้หน้านี้ทำงานใน browser</>}
        body={<>วาง <C>{'"use client"'}</C> ไว้ต้น <C>{'page.tsx:1'}</C> เพื่อให้หน้านี้ใช้ hook ของ store และรับการกดปุ่มได้</>}
        snippet="page"
        lines={[[1, 6]]}
      />

      <Code
        id="4-053"
        section={T_PAGE}
        phase="parts"
        title={<><C>{'useLesson()'}</C> อ่าน state และ actions ของหน้า</>}
        body={<>หน้าเรียก <C>{'useLesson()'}</C> ที่ <C>{'page.tsx:13'}</C> พอ store เปลี่ยน ค่าที่แสดงก็เปลี่ยนตาม</>}
        snippet="page"
        lines={[[12, 14]]}
      />

      <Code
        id="4-054"
        section={T_PAGE}
        phase="parts"
        title={<>หน้าเว็บแสดง id และคำตอบล่าสุด</>}
        body={<><C>{'page.tsx:25, 31'}</C> อ่าน id กับ reply จาก store ถ้า id ยังว่างจะแสดงว่ารอต่อหรือยังทำข้อ 2–3 ไม่ครบ</>}
        snippet="page"
        lines={[[24, 26], [30, 32]]}
      />

      <Code
        id="4-055"
        section={T_PAGE}
        phase="parts"
        title={<><C>{'join(separator)'}</C> แสดงลำดับ transport</>}
        body={<><C>{'array.join(separator)'}</C> รวมชื่อสายคั่นด้วยลูกศรใน <C>{'page.tsx:28'}</C> ถ้ายังไม่มีชื่อสายให้แสดงขีด</>}
        snippet="page"
        lines={[[27, 29]]}
      />

      <Code
        id="4-056"
        section={T_PAGE}
        phase="parts"
        title={<><C>{'useSocketLog(socket)'}</C> เก็บ log ของ socket</>}
        body={<>ที่ <C>{'page.tsx:14'}</C> ส่ง socket ปัจจุบันให้ hook เพื่อเก็บ event ที่ส่ง รับ และสถานะสาย แล้วได้ <C>{'entries'}</C> กับ <C>{'clear'}</C></>}
        snippet="page"
        lines={[[12, 14]]}
      />

      <Code
        id="4-057"
        section={T_PAGE}
        phase="parts"
        title={<>EventLog อ่านรายการและมีปุ่มล้าง</>}
        body={<>รูปแบบ <C>{'<EventLog entries={list} onClear={clearLog} />'}</C> ที่ <C>{'page.tsx:45'}</C> ส่งรายการให้แผง และผูกปุ่มล้างกับ <C>{'clear'}</C></>}
        snippet="page"
        lines={[[44, 46]]}
      />

      <Topic
        id="4-058"
        section={T_PAGE_ADDR}
        title={<>{T_PAGE_ADDR}</>}
        body={<>API_URL มาจากไหน และปุ่มเปิดได้เมื่อไร</>}
        visual={<Flow steps={addrFlow} />}
      />

      <Code
        id="4-059"
        section={T_PAGE_ADDR}
        phase="know"
        title={<><C>API_URL</C> คือที่อยู่ของ server</>}
        body={<>มาจาก <C>{'NEXT_PUBLIC_API_URL'}</C> หรือ <C>{'http://localhost:3001'}</C> แล้วต่อท้าย <C>{'/lesson04'}</C> (<C>{'page.tsx:22'}</C>)</>}
        snippet="page"
        lines={[[4, 4], [21, 23]]}
      />

      <Code
        id="4-060"
        section={T_PAGE_ADDR}
        phase="parts"
        title={<>ปุ่มต่อ server เรียก action connect</>}
        body={<><C>{'connect(url)'}</C> เริ่มต่อ ที่ <C>{'page.tsx:34'}</C> ส่ง <C>{'API_URL'}</C> ให้ store</>}
        snippet="page"
        lines={[[33, 36]]}
      />

      <Code
        id="4-061"
        section={T_PAGE_ADDR}
        phase="parts"
        title={<><C>{'disabled={condition}'}</C> ปิดปุ่มเมื่อยังไม่พร้อม</>}
        body={<>ปุ่มต่อ server ปิดเมื่อมี socket แล้ว ปุ่มส่งปิดจนกว่าจะมี id (<C>{'page.tsx:34, 37–42'}</C>)</>}
        snippet="page"
        lines={[[34, 34], [37, 42]]}
      />

      <Code
        id="4-062"
        section={T_PAGE_ADDR}
        phase="parts"
        title={<>ปุ่มส่ง event ใช้ action เดียวกัน</>}
        body={<><C>{'ask(eventName)'}</C> ส่ง event ตามชื่อปุ่มใน <C>{'page.tsx:37–42'}</C> ปุ่มทั้งคู่รอให้ state มี id ก่อน</>}
        snippet="page"
        lines={[[37, 42]]}
      />

      <Topic
        id="4-063"
        section={T_SETUP}
        title={<>{T_SETUP}</>}
        visual={<Flow steps={setupFlow} />}
      />

      <Example
        id="4-064"
        section={T_SETUP}
        phase="know"
        title={<><C>{'beforeAll(fn)'}</C> เปิด server ก่อนเริ่มชุด test</>}
        body={<>ก่อน test แรก <C>{'check.test.ts:14–16'}</C> เรียก <C>{'startLesson(ModuleClass)'}</C> ให้ Nest เปิด module ของบทบนพอร์ตว่าง</>}
        snippet="checkSuite"
        lines={[[14, 16]]}
      />

      <Example
        id="4-065"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'afterEach(fn)'}</C> คืนค่าก่อน test ถัดไป</>}
        body={<><C>{'check.test.ts:17–21'}</C> เรียก <C>{'socket.close()'}</C> ปิดทั้ง socket ที่ check สร้างกับ socket ใน store แล้วคืน state เริ่มต้น</>}
        snippet="checkSuite"
        lines={[[17, 21]]}
      />

      <Example
        id="4-066"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'afterAll(fn)'}</C> ปิด server เมื่อจบชุด test</>}
        body={<><C>{'check.test.ts:22'}</C> เรียก <C>{'server.close()'}</C> หลัง test สุดท้าย ฝั่ง Nest จึงคืนพอร์ตที่เปิดไว้</>}
        snippet="checkSuite"
        lines={[[22, 22]]}
      />

      <Example
        id="4-067"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'getState()'}</C> ให้ check อ่าน store ตรงๆ</>}
        body={<><C>{'store.getState()'}</C> อ่านค่าล่าสุดโดยไม่ใช้ React ที่ <C>{'check.test.ts:12, 39–41'}</C> ใช้อ่าน action และผลหลังได้ ack</>}
        snippet="checkHello"
        lines={[[39, 41]]}
      />

      <Example
        id="4-068"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'setState(patch, replace?)'}</C> จัด state ให้ test</>}
        body={<><C>{'check.test.ts:38'}</C> ใส่ socket ที่ต่อเองลง store ส่วนบรรทัด 20 ส่ง <C>{'true'}</C> เป็น arg ที่สองเพื่อแทน state ทั้งก้อน</>}
        snippet="checkHello"
        lines={[[36, 40]]}
      />

      <Example
        id="4-069"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'forceNew: true'}</C> สร้าง Manager แยก</>}
        body={<>รูปแบบ <C>{'io(url, { forceNew: true })'}</C> ให้ socket ของ <C>{'lessonSocket()'}</C> ใช้ Manager ใหม่ที่ <C>{'check.test.ts:26'}</C></>}
        snippet="checkHello"
        lines={[[25, 29]]}
      />

      <Example
        id="4-070"
        section={T_SETUP}
        phase="parts"
        title={<><C>{'reconnection: false'}</C> ปิดการลองต่อใหม่</>}
        body={<>รูปแบบ <C>{'io(url, { reconnection: false })'}</C> ปิดการลองใหม่อัตโนมัติ เฉพาะ socket ของ check ที่ <C>{'check.test.ts:26'}</C></>}
        snippet="checkHello"
        lines={[[25, 29]]}
      />

      <Example
        id="4-071"
        section={T_SETUP}
        phase="parts"
        title={<><C>opened</C> เก็บ socket ที่ check เปิดไว้</>}
        body={<><C>{'lessonSocket()'}</C> push socket ลง <C>{'opened'}</C> แล้ว <C>{'afterEach'}</C> ปิดให้หมด (<C>{'check.test.ts:18, 27'}</C>)</>}
        snippet="checkSuite"
        lines={[[17, 19], [25, 29]]}
      />

      <Topic
        id="4-072"
        section={T_TESTS}
        title={<>{T_TESTS}</>}
        visual={<Flow steps={testFlow} />}
      />

      <Example
        id="4-073"
        section={T_TESTS}
        phase="know"
        title={<><C>{'exercises()'}</C> หาโจทย์ที่ยังมี todo</>}
        body={<><C>{'exercises(testUrl, files)'}</C> ที่ <C>{'check.test.ts:9'}</C> คืน <C>{'exercise(n, title, fn)'}</C> ไว้ลงทะเบียนและข้ามข้อที่ยังมี <C>{'todo(n)'}</C></>}
        snippet="checkSkipped"
        lines={[[9, 9]]}
      />

      <Example
        id="4-074"
        section={T_TESTS}
        phase="parts"
        title={<><C>{'it(title, fn)'}</C> รันตัวอย่าง hello</>}
        body={<><C>{'check.test.ts:35–42'}</C> ต่อ socket ของ check เอง ใส่ลง store แล้วเรียก <C>{'ask'}</C> จึงลองรับ ack ได้ตั้งแต่ก่อนทำโจทย์</>}
        snippet="checkHello"
        lines={[[36, 41]]}
      />

      <Example
        id="4-075"
        section={T_TESTS}
        phase="parts"
        title={<><C>{'waitFor(socket, event, ms)'}</C> รอ event</>}
        body={<>ตัวช่วยใน kit รอ event ครั้งเดียว เกินเวลาจะ reject ใช้ที่ <C>{'check.test.ts:37'}</C> เพื่อให้ต่อติดก่อนส่ง <C>{'hello'}</C></>}
        snippet="checkHello"
        lines={[[36, 39]]}
      />

      <Output
        id="4-076"
        section={T_TESTS}
        phase="parts"
        title={<><C>{'vi.waitFor(fn, options)'}</C> ลองตรวจซ้ำจนผ่าน</>}
        body={<><C>{'check.test.ts:51'}</C> ตั้ง <C>{'timeout'}</C> 3,000 ms แล้วใช้ <C>{'toHaveLength(n)'}</C> รอชื่อสายครบ 2 ชื่อก่อนอ่านค่า</>}
        snippet="storeRun"
      />

      <Example
        id="4-077"
        section={T_TESTS}
        phase="example"
        title={<><C>console.log</C> พิมพ์ค่าจริงให้สไลด์</>}
        body={<>check พิมพ์ <C>ask ได้:</C> และชื่อ transport ที่ได้ เพื่อให้เห็นผลจริง (<C>{'check.test.ts:40, 53–54'}</C>)</>}
        snippet="checkHello"
        lines={[[40, 40]]}
      />

      <Topic
        id="4-078"
        section={T_TESTS_SKIP}
        title={<>{T_TESTS_SKIP}</>}
        body={<>อ่านไฟล์โจทย์ หา todo แล้วข้ามข้อนั้น</>}
        visual={<Flow steps={skipFlow} />}
      />

      <Example
        id="4-079"
        section={T_TESTS_SKIP}
        phase="parts"
        title={<><C>{'readFileSync(path, encoding)'}</C> อ่านไฟล์โจทย์</>}
        body={<><C>{'check.test.ts:45'}</C> ใช้ <C>{'new URL(relative, base)'}</C> หา <C>{'client.ts'}</C> เทียบกับไฟล์ check แล้วอ่านเป็นข้อความ UTF-8</>}
        snippet="checkPending"
        lines={[[45, 45]]}
      />

      <Example
        id="4-080"
        section={T_TESTS_SKIP}
        phase="parts"
        title={<><C>{'regex.test(text)'}</C> มองหาบรรทัด todo</>}
        body={<><C>{'pending(n)'}</C> ที่ <C>{'check.test.ts:46–47'}</C> ใช้ <C>{"new RegExp(pattern, 'm')"}</C> มองหา <C>{'todo(n)'}</C> ต้นบรรทัดใน <C>{'client.ts'}</C></>}
        snippet="checkPending"
        lines={[[46, 47]]}
      />

      <Output
        id="4-081"
        section={T_TESTS_SKIP}
        phase="parts"
        title={<><C>{'it.skipIf(condition)'}</C> ข้ามตัวอย่าง transport</>}
        body={<>ใช้ <C>{'it.skipIf(condition)(title, fn)'}</C> ที่ <C>{'check.test.ts:49'}</C> เพราะตัวอย่างนี้ใช้ action <C>{'connect'}</C> ต้องรอข้อ 2 และ 3</>}
        snippet="checkPending"
      />

      <Example
        id="4-082"
        section={T_TESTS_SKIP}
        phase="example"
        title={<><C>answered</C>: เช็กก่อนว่าจะข้ามตัวอย่างไหม</>}
        body={<><C>{'pending(2)'}</C> กับ <C>{'pending(3)'}</C> ยังจริงไหม ถ้าครบ <C>{'answered'}</C> เป็น true ตัวอย่างจึงรัน (<C>{'check.test.ts:45–49'}</C>)</>}
        snippet="checkPending"
        lines={[[45, 48]]}
      />

      <Topic
        id="4-083"
        section={T_RESULT}
        title={<>{T_RESULT}</>}
        visual={<Flow steps={resultFlow} />}
      />

      <Output
        id="4-084"
        section={T_RESULT}
        phase="know"
        title={<><C>{'socket.timeout(ms)'}</C> จำกัดเวลารอ ack</>}
        body={<><C>{'socket.timeout(ms).emitWithAck(event)'}</C> ตั้งเส้นตายให้คำถามใน <C>{'check.test.ts:32'}</C> ข้อ 1 รอได้ 1 วินาที</>}
        snippet="checkPing"
      />

      <Output
        id="4-085"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'promise.catch(handler)'}</C> จัดการเมื่อหมดเวลา</>}
        body={<>ที่ <C>{'check.test.ts:32'}</C> เปลี่ยน Promise ที่ reject ให้ได้ “(ไม่มีคำตอบ)” ผลรันนี้ข้อ 1 ผ่านเพราะได้ ack ทัน</>}
        snippet="checkPing"
      />

      <Output
        id="4-086"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'connect_error'}</C> บอกว่าต่อไม่สำเร็จ</>}
        body={<>ที่ <C>{'check.test.ts:72'}</C> ฟังด้วย <C>{'socket.once(event, handler)'}</C> แล้วอ่าน <C>{'error.message'}</C> เช่น namespace สะกดผิด</>}
        snippet="checkNamespace"
      />

      <Example
        id="4-087"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'socket.nsp'}</C> อ่าน namespace ที่ต่ออยู่</>}
        body={<>ข้อ 2 อ่านที่ <C>{'check.test.ts:75'}</C> เพื่อเทียบกับ <C>{'/lesson04'}</C> โค้ดระบุชนิดให้ TypeScript ตรงจุดที่อ่าน</>}
        snippet="checkNamespace"
        lines={[[75, 75]]}
      />

      <Example
        id="4-088"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'socket.connected'}</C> บอกว่าต่อติดอยู่ไหม</>}
        body={<>ข้อ 3 ที่ <C>{'check.test.ts:91'}</C> อ่าน boolean นี้ก่อนเทียบ id ถ้ายังไม่ต่อ ให้ย้อนดูข้อ 2</>}
        snippet="checkId"
        lines={[[90, 91]]}
      />

      <Example
        id="4-089"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'expect(actual).toBe(expected)'}</C> เทียบคำตอบ</>}
        body={<>ตัวอย่าง <C>{'hello'}</C> เทียบ <C>{'reply'}</C> ที่ <C>{'check.test.ts:41'}</C> ข้อ 1 ใช้แบบเดียวกัน ที่ 63 เพิ่มข้อความช่วยเมื่อผิด</>}
        snippet="checkHello"
        lines={[[39, 41]]}
      />

      <Example
        id="4-090"
        section={T_RESULT}
        phase="parts"
        title={<><C>{'expect(value).not.toBeNull()'}</C> เช็กว่ามี socket</>}
        body={<>ข้อ 2 ที่ <C>{'check.test.ts:68–69'}</C> ตรวจว่า action เก็บ socket ลง store แล้ว ก่อนรอ event จาก socket นั้น</>}
        snippet="checkNamespace"
        lines={[[67, 69]]}
      />

      <Topic
        id="4-091"
        section={T_PROMISE}
        title={<>{T_PROMISE}</>}
        body={<>event ครั้งเดียวกลายเป็น Promise ที่ race กับเวลาได้</>}
        visual={<Flow steps={promiseFlow} />}
      />

      <Example
        id="4-092"
        section={T_PROMISE}
        phase="know"
        title={<><C>new Promise</C>: ห่อ event ให้รอได้</>}
        body={<><C>{'new Promise((resolve) => { … })'}</C> เรียก <C>resolve</C> เองเมื่อ event มา ใช้ที่ <C>{'check.test.ts:71–72'}</C></>}
        snippet="checkNamespace"
        lines={[[70, 71]]}
      />

      <Code
        id="4-093"
        section={T_PROMISE}
        phase="parts"
        title={<><C>{'sleep(ms)'}</C>: หน่วงเวลาเป็น Promise</>}
        body={<><C>{'sleep(ms)'}</C> คืน Promise ที่เสร็จหลัง ms แล้ว <C>{'.then(fn)'}</C> ทำงานต่อ ใช้แทนหมดเวลา (<C>{'check.test.ts:73'}</C>)</>}
        snippet="checkNamespace"
        lines={[[73, 73]]}
      />

      <Example
        id="4-094"
        section={T_PROMISE}
        phase="example"
        title={<><C>{'Promise.race(promises)'}</C> เอาผลที่มาก่อน</>}
        body={<>ข้อ 2 ที่ <C>{'check.test.ts:70–74'}</C> แข่งระหว่างต่อติด ต่อผิด หรือ <C>{'sleep(ms).then(fn)'}</C> ครบ 2 วินาที</>}
        snippet="checkNamespace"
        lines={[[70, 71], [73, 74]]}
      />

      <Steps
        id="4-095"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 <C>@SubscribeMessage</C> (18)</>,
          <>ข้อ 2 <C>io()</C> (39)</>,
          <>ข้อ 3 <C>once('connect')</C> กับ <C>socket.id</C> (41–42)</>,
        ]}
      />

      <Steps
        id="4-096"
        section="Closing"
        title={<>ลงมือทำบท 04</>}
        items={[
          <>เปิด <C>lessons/04-what-is-socketio/</C></>,
          <><C>server.ts</C> ข้อ 1 · <C>client.ts</C> ข้อ 2–3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <><C>pnpm chapter 04</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ</>,
        ]}
      />

      <Output id="4-097" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />

      <Output id="4-098" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="4-099"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>Socket.IO: ชั้นบน WebSocket</>,
          <>polling ก่อน แล้ว upgrade</>,
          <>server: gateway รับ event ตามชื่อ</>,
          <>client: <C>io</C> <C>once</C> <C>emitWithAck</C></>,
          <>บท 05: ต่อติด หลุด ต่อใหม่</>,
        ]}
        visual={<Lifeline />}
      />

      <Sources
        id="4-100"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/">Socket.IO: Introduction</A>,
          <A href="https://socket.io/docs/v4/how-it-works/">Socket.IO: How it works</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API</A>,
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO: Namespaces</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://vitest.dev/api/">Vitest</A>,
        ]}
      />
    </Deck>
  );
}
