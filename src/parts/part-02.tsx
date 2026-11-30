import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Focus, Objectives, Output, Pipeline, Sources, Steps, Summary, Topic } from '../components';
import { Bridge } from '../visuals/part-01';
import { DevTools, Handshake, Pipe, States } from '../visuals/part-02';
import { listings, meta, outputs } from './part-02.data';

const T1 = 'Handshake: จาก HTTP เป็นสายเปิดค้าง';
const T2 = 'ส่งและรับในสายเดียว';
const T3 = 'ปิดสาย';
const T4 = 'อ่าน store ทีละ action';
const T5 = 'ฝั่ง server: echo server อ่านอย่างไร';
const T6 = 'server เริ่มและหยุดตามแอป';
const T7 = 'หน้าเว็บ: อ่าน state แล้วเรียก action';
const T8 = 'check: ตรวจงานอย่างไร';

export default function Part02() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="2-001" section="Opening" title={<>WebSocket ดิบ</>} body={<>สายเดียวที่เปิดค้าง server ส่งหา browser เองได้</>} />
      <Objectives
        id="2-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>อธิบาย handshake ที่ได้ <B>101</B></>,
          <>เปิด ฟัง ส่ง ปิดสายด้วย <C>WebSocket</C></>,
          <>เห็นว่า <B>server ส่งมาเองได้</B></>,
          <>อ่าน <B>store</B>, <B>server</B>, <B>page</B> และ <B>check</B> ของบทได้</>,
        ]}
      />
      <Focus
        id="2-003"
        section="Opening"
        title={<>echo server ของบทนี้</>}
        body={<>ต่อติดปุ๊บได้ welcome ส่งอะไรไปได้ echo กลับ และ server ส่ง tick มาเองทุก 5 วินาที ทั้งหมดวิ่งในสายเดียว</>}
        visual={<Pipe />}
      />

      <Topic id="2-004" section={T1} title={<>{T1}</>} body={<>ถามครั้งเดียว แล้วไม่วางสาย</>} visual={<Handshake />} />
      <Explain
        id="2-005"
        section={T1}
        phase="know"
        title={<>ขอเปลี่ยนสาย แล้ว server ตอบ 101</>}
        body={<>เริ่มด้วย HTTP request เหมือนบท 01 แต่ขอ <B>Upgrade</B> ถ้า server ตกลงจะตอบ <B>101</B> แล้วสายนั้นไม่ปิด กลายเป็นสายที่คุยได้ตลอด</>}
        visual={<Handshake focus="pipe" />}
      />
      <Example
        id="2-006"
        section={T1}
        phase="know"
        title={<>ในโค้ด: action connect</>}
        body={<><C>new WebSocket(url)</C> เริ่ม handshake แล้วรอ event <C>open</C> ผลรันจริง: readyState 1 และ server ตอบ 101</>}
        snippet="connectRun"
        lines={[[32, 39]]}
      />
      <Code
        id="2-007"
        section={T1}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state: <C>socket</C> <C>readyState</C> <C>messages</C> · action <C>connect</C> = ข้อ 1, <C>send</C> = ข้อ 2, <C>disconnect</C> = ข้อ 3</>}
        snippet="store"
        lines={[[18, 25], [27, 30]]}
      />
      <Anatomy
        id="2-008"
        section={T1}
        phase="parts"
        title={<>new WebSocket(url): สร้าง socket</>}
        body={<>อยู่ใน action <C>connect</C> ของ store ที่ <C>client.ts:35</C></>}
        pieces={[
          { text: 'new WebSocket', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ')' },
        ]}
        items={[
          <>สร้าง socket ใหม่ (ยังไม่ต่อติดทันที)</>,
          <>ที่อยู่ <C>ws://</C> ของ server</>,
        ]}
      />
      <Explain
        id="2-009"
        section={T1}
        phase="parts"
        title={<>request: ขอ Upgrade: websocket</>}
        body={<>เป็น <C>GET</C> ธรรมดา แต่มี header <C>Upgrade: websocket</C> และกุญแจสุ่ม <C>Sec-WebSocket-Key</C> ที่ browser ใส่ให้เอง</>}
        visual={<Handshake focus="request" />}
      />
      <Explain
        id="2-010"
        section={T1}
        phase="parts"
        title={<>response: 101 Switching Protocols</>}
        body={<><B>101</B> แปลว่า "ตกลง เปลี่ยนเป็น websocket" ไม่ใช่ 200 หลังจากนี้สายเดิมไม่ได้คุยแบบ HTTP อีกแล้ว</>}
        visual={<Handshake focus="response" />}
      />
      <Explain
        id="2-011"
        section={T1}
        phase="parts"
        title={<>readyState: สายอยู่ขั้นไหน</>}
        body={<><C>socket.readyState</C> เป็นเลข 0 ถึง 3 ระหว่าง handshake เป็น 0 พอได้ 101 เป็น <B>1 OPEN</B> store จดค่าล่าสุดไว้ใน <C>readyState</C></>}
        visual={<States current={[1]} />}
      />
      <Error
        id="2-012"
        section={T1}
        phase="watchout"
        title={<>ส่งทันทีหลัง new WebSocket</>}
        symptom={<>error ชื่อ <C>InvalidStateError</C></>}
        cause={<>สายยังเป็น CONNECTING handshake ยังไม่เสร็จ</>}
        fix={<>รอ event <C>open</C> ก่อน (action <C>connect</C> ทำให้แล้ว)</>}
        visual={<Handshake focus="early" />}
      />

      <Topic id="2-013" section={T2} title={<>{T2}</>} body={<>ใครจะส่งก่อนก็ได้</>} visual={<Pipe />} />
      <Explain
        id="2-014"
        section={T2}
        phase="know"
        title={<>ข้อความวิ่งได้ทั้งสองทาง</>}
        body={<>browser ส่ง "สวัสดี" ไปตามสาย server ได้แล้วส่ง "echo: สวัสดี" กลับมาในสายเดิม ไม่ต้องเปิด request ใหม่</>}
        visual={<Pipe mode="echo" />}
      />
      <Code
        id="2-015"
        section={T2}
        phase="know"
        title={<>ฝั่ง server เขียนไว้ให้แล้ว</>}
        body={<>package <C>ws</C>: พอมีคนต่อติด server ส่ง welcome ตั้ง tick และตอบ echo ทุกข้อความที่ได้</>}
        snippet="server"
        lines={[[37, 41]]}
      />
      <Anatomy
        id="2-016"
        section={T2}
        phase="parts"
        title={<>addEventListener: ฟัง event</>}
        body={<>connect ฟังให้แล้ว <C>client.ts:37–39</C> · ข้อ 1 เพิ่ม <C>message</C> · ข้อ 2-3 ใช้ <C>once</C></>}
        pieces={[
          { text: 'socket' },
          { text: '.addEventListener', n: 1 },
          { text: "('" },
          { text: 'open | message', n: 2 },
          { text: ' | error | close' },
          { text: "', " },
          { text: 'handler', n: 3 },
          { text: ', ' },
          { text: '{ once: true }', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>ฟัง event</>,
          <>ชื่อ event</>,
          <>ฟังก์ชันรับ</>,
          <>ฟังครั้งเดียว</>,
        ]}
      />
      <Explain
        id="2-017"
        section={T2}
        phase="parts"
        title={<>send: ใส่ข้อความลงสาย</>}
        body={<><C>socket.send(data)</C> ส่งออกไปแล้วจบ ไม่มีคำตอบติดกลับมา ใช้ที่ <C>client.ts:58</C> คำตอบมาทีหลังเป็น event <C>message</C></>}
        visual={<Pipe mode="send" />}
      />
      <Explain
        id="2-018"
        section={T2}
        phase="parts"
        title={<>event message: ข้อความที่เข้ามา</>}
        body={<>ทุกข้อความมาเป็น event <C>message</C> ข้อความอยู่ใน <C>event.data</C> action <C>connect</C> เก็บลง <C>messages</C> (ข้อ 1) · check ใช้ <C>String(event.data)</C></>}
        visual={<Pipe mode="message" />}
      />
      <Compare
        id="2-019"
        section={T2}
        phase="parts"
        title={<>server ส่งเองได้แล้ว</>}
        left={<><B>บท 01</B>: server ตอบได้อย่างเดียว</>}
        right={<><B>WebSocket</B>: server ส่ง welcome, tick มาเองได้</>}
        takeaway={<>ไม่ต้อง polling ของใหม่มาถึงทันที</>}
        visual={<Bridge />}
      />
      <Explain
        id="2-020"
        section={T2}
        phase="example"
        title={<>ดูข้อความวิ่งจริงใน DevTools</>}
        body={<>เปิดหน้าบท 02 แล้วไปที่ Network กรอง <B>WS</B> คลิก request ที่ได้ 101 แล้วเปิดแท็บ <B>Messages</B> ข้อความที่ส่งออกเป็นแถวสีเขียว</>}
        visual={<DevTools />}
      />
      <Error
        id="2-021"
        section={T2}
        phase="watchout"
        title={<>ข้อความถัดไปไม่ใช่คำตอบเสมอ</>}
        symptom={<>ส่ง "สวัสดี" แต่ได้ "tick 1"</>}
        cause={<>server ส่งเองคั่นได้ ไม่มีอะไรจับคู่คำตอบ</>}
        fix={<>action <C>send</C> ฟังครั้งเดียว จึงอาจได้ tick</>}
        visual={<Pipe mode="race" />}
      />

      <Topic id="2-022" section={T3} title={<>{T3}</>} body={<>ขอปิด แล้วรอให้ปิดจริง</>} visual={<Pipe mode="close" />} />
      <Explain
        id="2-023"
        section={T3}
        phase="know"
        title={<>ปิดก็ต้องคุยกันสองฝั่ง</>}
        body={<><C>close()</C> ส่ง "ขอปิด" ไปตามสาย อีกฝั่งตอบรับ แล้ว event <C>close</C> จึงมา action <C>disconnect</C> รอ event นี้ก่อนคืนค่า</>}
        visual={<Pipe mode="closeAck" />}
      />
      <Explain
        id="2-024"
        section={T3}
        phase="parts"
        title={<>CLOSING ก่อน แล้วจึง CLOSED</>}
        body={<>หลังเรียก <C>close()</C> readyState เป็น <B>2 CLOSING</B> ทันที และเป็น <B>3 CLOSED</B> ตอน event close มา</>}
        visual={<States current={[2, 3]} />}
      />
      <Explain
        id="2-025"
        section={T3}
        phase="parts"
        title={<>close(code, reason): ปิดเพราะอะไร</>}
        body={<><C>socket.close(code, reason)</C> · code 1000 = ปิดปกติ · reason ไม่เกิน 123 bytes · ข้อ 3 เขียนที่ <C>client.ts:72</C></>}
        visual={<Pipe mode="closeCode" />}
      />
      <Error
        id="2-026"
        section={T3}
        phase="watchout"
        title={<>อีกฝั่งได้ code 1005</>}
        symptom={<>server เห็นว่าปิดด้วย 1005</>}
        cause={<>เรียก <C>close()</C> โดยไม่ส่ง code (1005 = ไม่ได้บอก)</>}
        fix={<>ส่ง code ไปกับ close ด้วย</>}
        visual={<Pipe mode="closeBroken" />}
      />

      <Topic id="2-027" section={T4} title={<>{T4}</>} body={<>คำสั่งของ socket อยู่ใน client.ts ที่เดียว</>} visual={<Flow steps={['page', 'store', 'socket']} />} />
      <Code
        id="2-028"
        section={T4}
        phase="know"
        title={<>action connect เปิดสายใหม่ แล้วฝาก event ไว้</>}
        body={<><C>client.ts:32–39</C> · ปิดสายเดิม สร้างใหม่ แล้วจด <C>readyState</C> ตาม event · ข้อ 1 เติม <C>message</C></>}
        snippet="store"
        lines={[[32, 39]]}
      />
      <Anatomy
        id="2-029"
        section={T4}
        phase="parts"
        title={<><C>readyState</C> กับค่าคงที่ <C>WebSocket.OPEN</C></>}
        body={<><C>client.ts:29,36–39</C> · <C>page.tsx:12,49,55</C> แปลงเลขเป็นชื่อและเช็ค open</>}
        pieces={[
          { text: 'socket' },
          { text: '.readyState', n: 1 },
          { text: ' === ' },
          { text: 'WebSocket.OPEN', n: 2 },
        ]}
        items={[
          <>เลข 0–3 บอกขั้นของสาย</>,
          <>ชื่อคงที่ของแต่ละเลข อ่านง่ายกว่า</>,
        ]}
      />
      <Anatomy
        id="2-030"
        section={T4}
        phase="parts"
        title={<><C>set</C>: เขียน state ใหม่ทั้งก้อน</>}
        body={<>ฟังก์ชันได้ state ล่าสุด · ใช้ในข้อ 1 ที่ <C>client.ts:44</C></>}
        pieces={[
          { text: 'set' },
          { text: '((state) => ({ ' },
          { text: 'messages', n: 1 },
          { text: ': [...state.messages, ' },
          { text: 'item', n: 2 },
          { text: '] }))' },
        ]}
        items={[
          <>ค่าที่จะเก็บใน <C>messages</C></>,
          <>ของใหม่ที่ต่อท้าย array เดิม</>,
        ]}
      />
      <Anatomy
        id="2-031"
        section={T4}
        phase="parts"
        title={<><C>new Promise</C>: ห่อสิ่งที่ยังไม่เกิด</>}
        body={<><C>client.ts:50,63</C> · <C>send</C> รอ echo · <C>disconnect</C> รอ event close</>}
        pieces={[
          { text: 'new Promise<string>', n: 1 },
          { text: '((' },
          { text: 'resolve', n: 2 },
          { text: ') => { … })' },
        ]}
        items={[
          <>คืน Promise ที่ยังรออยู่</>,
          <>เรียก <C>resolve(value)</C> เมื่อได้ค่า</>,
        ]}
      />
      <Anatomy
        id="2-032"
        section={T4}
        phase="parts"
        title={<><C>get()</C>: อ่าน state ล่าสุด</>}
        body={<><C>client.ts:51,64</C> · ใช้ก่อน <C>send</C> และก่อน <C>close</C></>}
        pieces={[
          { text: 'get', n: 1 },
          { text: '()' },
          { text: '.socket', n: 2 },
        ]}
        items={[
          <>อ่าน state ปัจจุบันของ store</>,
          <>socket ที่ action connect เก็บไว้</>,
        ]}
      />
      <Error
        id="2-033"
        section={T4}
        phase="watchout"
        title={<>push ใส่ messages แล้วหน้าเว็บไม่เปลี่ยน</>}
        symptom={<>log ขึ้นแค่ welcome ไม่มี tick</>}
        cause={<>push แก้ array เดิม zustand ไม่เห็นการเปลี่ยน</>}
        fix={<>สร้าง array ใหม่แล้วเรียก set</>}
      />

      <Topic id="2-034" section={T5} title={<>{T5}</>} body={<>ไฟล์นี้เขียนไว้ให้แล้ว อ่านอย่างเดียว</>} visual={<Handshake focus="pipe" />} />
      <Code
        id="2-035"
        section={T5}
        phase="know"
        title={<>new WebSocketServer({'{ port }'}) เปิดพอร์ตของตัวเอง</>}
        body={<><C>server.ts:29</C> · สร้าง server ของ <C>ws</C> · พอร์ต 3002 หรือ <C>LESSON02_WS_PORT</C> · ไม่ได้ผูกกับ Nest HTTP</>}
        snippet="server"
        lines={[[28, 30]]}
      />
      <Anatomy
        id="2-036"
        section={T5}
        phase="parts"
        title={<><C>wss.on('connection')</C>: ทุกสายที่ต่อเข้ามา</>}
        body={<><C>server.ts:37</C> · ข้างในตั้ง tick และฟัง <C>message</C>/<C>close</C></>}
        pieces={[
          { text: 'wss' },
          { text: '.on(' },
          { text: "'connection'", n: 1 },
          { text: ', (' },
          { text: 'client', n: 2 },
          { text: ') => { … })' },
        ]}
        items={[
          <>event ของ server ตอนมีสายใหม่</>,
          <>socket ของแท็บนั้น ใช้ส่งและฟังได้</>,
        ]}
      />
      <Anatomy
        id="2-037"
        section={T5}
        phase="parts"
        title={<><C>client.send</C>: server ส่งเองได้</>}
        body={<><C>server.ts:38,40,41</C> · ส่ง welcome, tick และ echo กลับ</>}
        pieces={[
          { text: 'client' },
          { text: '.send(' },
          { text: 'data', n: 1 },
          { text: ')' },
        ]}
        items={[
          <>socket ฝั่ง server ของแท็บนั้น</>,
          <>ข้อความที่จะส่ง เป็น string หรือ Buffer</>,
        ]}
      />
      <Code
        id="2-038"
        section={T5}
        phase="parts"
        title={<><C>client.on('message')</C>: รับข้อความแล้วตอบ echo</>}
        body={<><C>server.ts:41</C> · <C>data</C> เป็น Buffer จึงใช้ <C>data.toString()</C> · ตอบกลับด้วย <C>client.send</C></>}
        snippet="server"
        lines={[[41, 41]]}
      />
      <Code
        id="2-039"
        section={T5}
        phase="parts"
        title={<><C>client.on('close')</C>: เก็บ code กับ reason</>}
        body={<><C>server.ts:42–45</C> · <C>clearInterval</C> หยุด tick · <C>lastClose</C> เก็บ code/reason ไว้ให้ check อ่าน</>}
        snippet="server"
        lines={[[42, 45]]}
      />
      <Anatomy
        id="2-040"
        section={T5}
        phase="parts"
        title={<><C>wss.on('headers')</C>: ดักดู handshake</>}
        body={<><C>server.ts:33–35</C> · <C>headers[0]</C> คือบรรทัด 101 · <C>request.headers.upgrade</C></>}
        pieces={[
          { text: 'wss' },
          { text: '.on(' },
          { text: "'headers'", n: 1 },
          { text: ', (' },
          { text: 'headers, request', n: 2 },
          { text: ') => { … })' },
        ]}
        items={[
          <>ก่อนตอบ handshake</>,
          <>headers ใบตอบ</>,
        ]}
      />
      <Error
        id="2-041"
        section={T5}
        phase="watchout"
        title={<>ไม่หยุด timer ตอนสายปิด</>}
        symptom={<>ส่ง tick ไปหาสายที่ปิดแล้ว</>}
        cause={<>setInterval ยังวิ่ง แม้ client.on('close') มาแล้ว</>}
        fix={<>clearInterval(timer) ใน client.on('close')</>}
      />

      <Topic id="2-042" section={T6} title={<>{T6}</>} body={<>Nest เรียกให้เอง ไม่มีใครเรียก onModuleInit ตรงๆ</>} visual={<Flow steps={['Nest', 'onModuleInit', 'wss']} />} />
      <Anatomy
        id="2-043"
        section={T6}
        phase="know"
        title={<><C>@Injectable</C> กับ <C>OnModuleInit</C>: Nest เรียกให้</>}
        body={<><C>server.ts:15–16</C> · Nest สร้าง class นี้ให้</>}
        pieces={[
          { text: '@Injectable()', n: 1 },
          { text: ' ' },
          { text: 'class EchoServer', n: 2 },
          { text: ' implements ' },
          { text: 'OnModuleInit', n: 3 },
        ]}
        items={[
          <>Nest สร้างให้</>,
          <>class echo server</>,
          <>method onModuleInit</>,
        ]}
      />
      <Code
        id="2-044"
        section={T6}
        phase="parts"
        title={<>onModuleInit: เปิด server แล้วรอ listening</>}
        body={<><C>server.ts:28,48–51</C> · สร้าง <C>wss</C> ใน onModuleInit · รอ event listening ก่อนไปต่อ</>}
        snippet="server"
        lines={[[48, 51]]}
      />
      <Anatomy
        id="2-045"
        section={T6}
        phase="parts"
        title={<><C>port 0</C>: ให้ระบบเลือกพอร์ตว่าง</>}
        body={<><C>check.test.ts:7</C> ตั้ง <C>LESSON02_WS_PORT=0</C> · <C>server.ts:29</C> อ่านจาก env</>}
        pieces={[
          { text: 'new WebSocketServer({ ' },
          { text: 'port', n: 1 },
          { text: ': ' },
          { text: '0', n: 2 },
          { text: ' })' },
        ]}
        items={[
          <>พอร์ตที่จะฟัง</>,
          <>0 = เลือกพอร์ตว่างให้เอง</>,
        ]}
      />
      <Anatomy
        id="2-046"
        section={T6}
        phase="parts"
        title={<><C>wss.address()</C>: อ่านพอร์ตจริง</>}
        body={<><C>server.ts:52–53</C> · check อ่าน <C>server.app.get(EchoServer).port</C></>}
        pieces={[
          { text: 'wss' },
          { text: '.address()', n: 1 },
          { text: ' → { ' },
          { text: 'port', n: 2 },
          { text: ' }' },
        ]}
        items={[
          <>คืน object ของ address</>,
          <>พอร์ตที่เปิดจริง ใช้สร้าง url</>,
        ]}
      />
      <Code
        id="2-047"
        section={T6}
        phase="parts"
        title={<><C>OnModuleDestroy</C>: ปิดทุกสายแล้วปิด server</>}
        body={<><C>server.ts:56–61</C> · Nest เรียกตอนแอปดับ · <C>wss.clients</C> = สายที่เปิด · <C>terminate()</C> ตัด · <C>close()</C> รอปิด</>}
        snippet="server"
        lines={[[56, 61]]}
      />
      <Error
        id="2-048"
        section={T6}
        phase="watchout"
        title={<>ลืมตั้งพอร์ต 0 ก่อน startLesson</>}
        symptom={<>รัน check ตอน pnpm dev เปิดอยู่ ขึ้น EADDRINUSE</>}
        cause={<>server ไปเปิดพอร์ต 3002 ที่ dev ใช้อยู่</>}
        fix={<>ตั้ง LESSON02_WS_PORT=0 ก่อน startLesson</>}
      />

      <Topic id="2-049" section={T7} title={<>{T7}</>} body={<>page.tsx ไม่เก็บ socket เอง</>} visual={<Flow steps={['store', 'page', 'log']} />} />
      <Code
        id="2-050"
        section={T7}
        phase="know"
        title={<>page เรียก store ผ่าน useLesson()</>}
        body={<><C>page.tsx:11,15–16</C> · <C>WS_URL</C> = env หรือ <C>ws://localhost:3002</C> · <C>useLog()</C> เก็บ log · <C>EventLog</C> แสดง</>}
        snippet="page"
        lines={[[14, 16]]}
      />
      <Code
        id="2-051"
        section={T7}
        phase="parts"
        title={<>useState เก็บข้อความที่พิมพ์</>}
        body={<><C>page.tsx:17,66</C> · <C>text</C> อยู่ใน state · input เรียก <C>setText</C> ทุกครั้งที่พิมพ์</>}
        snippet="page"
        lines={[[17, 17]]}
      />
      <Code
        id="2-052"
        section={T7}
        phase="parts"
        title={<>useEffect ตาม messages: เขียน log ทีละข้อความ</>}
        body={<><C>page.tsx:22–26</C> · effect ทำงานเมื่อ <C>messages</C> เปลี่ยน · ต่อใหม่แล้ว messages สั้นลง เริ่มนับใหม่</>}
        snippet="page"
        lines={[[22, 22], [24, 26]]}
      />
      <Code
        id="2-053"
        section={T7}
        phase="parts"
        title={<>useEffect ตาม readyState: จดบรรทัดระบบ</>}
        body={<><C>page.tsx:29–35</C> · <C>before.current</C> เก็บค่าเก่า · แล้วเทียบกับ <C>WebSocket.OPEN</C> / <C>CLOSED</C> เพื่อ add log</>}
        snippet="page"
        lines={[[29, 32]]}
      />
      <Code
        id="2-054"
        section={T7}
        phase="parts"
        title={<>cleanup: ออกจากหน้าแล้วปิดสาย</>}
        body={<><C>page.tsx:38</C> · effect คืนฟังก์ชันปิด socket · กันสายค้างเมื่อเปลี่ยนหน้า</>}
        snippet="page"
        lines={[[37, 38]]}
      />
      <Code
        id="2-055"
        section={T7}
        phase="parts"
        title={<>onSend: จับเวลาแล้วรอ send</>}
        body={<><C>page.tsx:40–47</C> · <C>add('sent')</C> ก่อนส่ง · <C>performance.now()</C> จับเวลา · await send แล้ว log ms</>}
        snippet="page"
        lines={[[40, 47]]}
      />
      <Error
        id="2-056"
        section={T7}
        phase="watchout"
        title={<>สร้าง socket ใน page แทน store</>}
        symptom={<>ปุ่มกับ readyState ไม่ตรงกับสาย</>}
        cause={<>page สร้าง WebSocket เอง store ไม่รู้</>}
        fix={<>เรียก action connect แล้วอ่าน state จาก store</>}
      />

      <Topic id="2-057" section={T8} title={<>{T8}</>} body={<>รันของจริง แล้วอ่านทั้ง store และ server</>} visual={<Pipeline stages={[{ label: 'startLesson', note: 'port 0' }, { label: 'exercise' }, { label: 'expect' }]} />} />
      <Code
        id="2-058"
        section={T8}
        phase="know"
        title={<>startLesson เปิด server จริงบนพอร์ต 0</>}
        body={<><C>check.test.ts:7,14–15</C> · ตั้ง env ก่อน · <C>startLesson</C> คืน app · <C>afterAll</C> ปิด server</>}
        snippet="check"
        lines={[[7, 7], [13, 16]]}
      />
      <Code
        id="2-059"
        section={T8}
        phase="parts"
        title={<>exercises(): บอกว่าไฟล์ไหนมีข้อ</>}
        body={<><C>check.test.ts:8,44</C> · <C>exercise(1, 'ชื่อ', fn)</C> · ข้อที่มี <C>todo(N)</C> ขึ้น skipped</>}
        snippet="check"
        lines={[[8, 8], [44, 44]]}
      />
      <Anatomy
        id="2-060"
        section={T8}
        phase="parts"
        title={<><C>vi.waitFor</C>: รอจนค่าที่ตรวจเป็นจริง</>}
        body={<><C>check.test.ts:38</C> · รอ <C>readyState</C> เป็น OPEN สูงสุด 2 วินาที · ไม่ผ่านก็ fail</>}
        pieces={[
          { text: 'await' },
          { text: 'vi.waitFor(', n: 1 },
          { text: 'fn' },
          { text: ', { ' },
          { text: 'timeout', n: 2 },
          { text: ': 2000 })' },
        ]}
        items={[
          <>ฟังก์ชันที่จะลองซ้ำจนไม่ throw</>,
          <>เวลารอสูงสุด (ms)</>,
        ]}
      />
      <Code
        id="2-061"
        section={T8}
        phase="parts"
        title={<>until กับ within: รอแบบเขียนเอง</>}
        body={<><C>check.test.ts:27–34</C> · <C>until</C> วนเช็คทุก 20ms · <C>within</C> แข่ง promise กับ sleep แล้ว reject</>}
        snippet="check"
        lines={[[28, 28], [33, 33]]}
      />
      <Code
        id="2-062"
        section={T8}
        phase="parts"
        title={<>beforeEach: ตั้ง tick ให้ช้า</>}
        body={<><C>check.test.ts:19</C> · <C>tickMs = 5000</C> · tick ไม่มารบกวน test · ข้อ 1 ตั้ง 60ms เอง</>}
        snippet="check"
        lines={[[18, 20]]}
      />
      <Anatomy
        id="2-063"
        section={T8}
        phase="parts"
        title={<>afterEach: คืน store และปิดสาย</>}
        body={<><C>check.test.ts:22–23</C> · ปิด socket ก่อน · แล้วคืน store เป็นค่าเริ่มต้น</>}
        pieces={[
          { text: 'useLesson' },
          { text: '.setState(', n: 1 },
          { text: 'initialState', n: 2 },
          { text: ', ' },
          { text: 'true', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>เขียน state กลับ</>,
          <>ค่าเริ่มต้นก่อน test</>,
          <>true = แทนที่ทั้งก้อน</>,
        ]}
      />
      <Code
        id="2-064"
        section={T8}
        phase="parts"
        title={<>check อ่านค่าจาก server โดยตรง</>}
        body={<><C>check.test.ts:69,72</C> · <C>clients</C> นับสายที่ยังเปิด · <C>expect</C> ตรวจ <C>readyState</C> 3 กับ <C>lastClose</C></>}
        snippet="check"
        lines={[[69, 69], [72, 72]]}
      />
      <Error
        id="2-065"
        section={T8}
        phase="watchout"
        title={<>1 passed ไม่ได้แปลว่าทำครบ</>}
        symptom={<>เห็น passed แล้วนึกว่าจบ</>}
        cause={<>ข้อที่ยังมี todo ขึ้น ↓ skipped ไม่นับ</>}
        fix={<>ดู Tests ให้ passed ครบ 4 ข้อ</>}
      />

      <Steps
        id="2-066"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1: <C>addEventListener</C> (16), <C>set</C> (30)</>,
          <>ข้อ 2: <C>once</C> + <C>send</C> (16, 17), <C>Promise</C> (31)</>,
          <>ข้อ 3: <C>close</C> (25), <C>Promise</C> + <C>get</C> (31, 32)</>,
        ]}
      />
      <Steps
        id="2-067"
        section="Closing"
        title={<>ลงมือทำบท 02</>}
        items={[
          <>เปิด <C>lessons/02-raw-websocket/</C></>,
          <>อ่าน <C>server.ts</C>, <C>page.tsx</C>, <C>check.test.ts</C></>,
          <>แก้ข้อ 1–3 ใต้ 👉 ใน <C>client.ts</C></>,
          <><C>pnpm chapter 02</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 02 + DevTools</>,
        ]}
      />
      <Output id="2-068" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="2-069" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="2-070"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>Upgrade ได้ 101 สายเปิดค้าง</>,
          <>send ออก message เข้า</>,
          <>server ส่งเองได้ ปิดแล้วรอ close</>,
          <>store: set/get/Promise</>,
          <>บท 03: ส่ง JSON แล้วแยกชนิดเอง</>,
        ]}
        visual={<Pipe mode="mixed" />}
      />
      <Sources
        id="2-071"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket">MDN: WebSocket</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close">MDN: WebSocket.close()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent/code">MDN: CloseEvent</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_servers">MDN: WebSocket servers</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6455">RFC 6455</A>,
          <A href="https://developer.chrome.com/docs/devtools/network/reference#frames">Chrome DevTools: Network</A>,
          <A href="https://github.com/websockets/ws">ws (npm)</A>,
          <A href="https://docs.nestjs.com/fundamentals/lifecycle-events">NestJS: Lifecycle events</A>,
        ]}
      />
    </Deck>
  );
}
