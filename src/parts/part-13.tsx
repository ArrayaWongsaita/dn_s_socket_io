import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Channels, OneLine } from '../visuals/part-13';
import { listings, meta, outputs } from './part-13.data';

const T1 = 'ช่อง = namespace ของ gateway';
const T2 = 'gateway รู้ชื่อช่องของตัวเอง';
const T3 = 'ชื่อ event ซ้ำได้ คนละช่อง';
const T4 = 'ฝั่ง client: หลายช่อง สายเดียว';

export default function Part13() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="13-001" section="Opening" title={<>Namespaces</>} body={<>server เดียว หลายช่อง: ข่าวกับกีฬา</>} visual={<Channels />} />
      <Objectives
        id="13-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>เปิดช่องด้วย <C>namespace</C></>,
          <>gateway สองตัวใน module เดียว</>,
          <>ชื่อ event ซ้ำได้ คนละช่อง</>,
          <>ต่อหลายช่องบน<B>สายเดียว</B></>,
          <>แยก namespace กับห้องได้</>,
        ]}
      />

      <Topic id="13-003" section={T1} title={<>{T1}</>} body={<>server เดียว แยกเป็นหลายช่อง</>} visual={<Channels />} />
      <Explain
        id="13-004"
        section={T1}
        phase="know"
        title={<>แท็บเลือกช่องเองจาก url</>}
        body={<>แท็บ A ต่อ <C>/lesson13-news</C> จึงอยู่ช่องข่าว B กับ C ต่อ <C>/lesson13-sports</C> แต่ละช่องมี <B>gateway ของมันเอง</B></>}
        visual={<Channels mode="choose" />}
      />
      <Code
        id="13-005"
        section={T1}
        phase="know"
        title={<>NewsGateway: ช่องข่าว (ตัวอย่าง)</>}
        body={<>ชื่อช่องอยู่ใน decorator ส่วน <C>afterInit</C> ได้ namespace ของช่องนี้ตอนเริ่ม</>}
        snippet="server"
        lines={[[30, 31], [36, 39]]}
        highlight={[[30, 30]]}
      />
      <Explain
        id="13-006"
        section={T1}
        phase="parts"
        title={<>namespace ใน decorator คือชื่อช่อง</>}
        body={<>ชื่อนี้กลายเป็นที่อยู่ที่แท็บต่อ ถ้าไม่มี decorator Nest <B>ไม่นับ class นั้นเป็น gateway</B> ช่องก็ไม่เกิด</>}
        visual={<Channels mode="option" />}
      />
      <Code
        id="13-007"
        section={T1}
        phase="parts"
        title={<>สอง gateway ใน module เดียว</>}
        body={<>ใส่ทั้งสองใน <C>providers</C> แต่ละตัวเปิดช่องของมันเอง ไม่ต้องลงทะเบียนที่อื่น</>}
        snippet="server"
        lines={[[73, 75]]}
      />
      <Error
        id="13-008"
        section={T1}
        phase="watchout"
        title={<>ช่องที่ไม่มี gateway</>}
        symptom={<>ได้ connect_error "Invalid namespace"</>}
        cause={<>ไม่มี gateway ไหนเปิดช่องชื่อนี้</>}
        fix={<>ตรวจชื่อช่องให้ตรงกันทั้งสองฝั่ง</>}
        visual={<Channels mode="missing" />}
      />
      <Output
        id="13-009"
        section={T1}
        phase="watchout"
        title={<>ผลรันจริง: ต่อช่องที่ไม่มี</>}
        body={<>check ตัวอย่างต่อ <C>/lesson13-weather</C> ซึ่งไม่มี gateway แล้วพิมพ์ error ที่ได้</>}
        snippet="weather"
      />

      <Topic id="13-010" section={T2} title={<>{T2}</>} body={<>afterInit บอกว่าฉันอยู่ namespace ไหน</>} visual={<Channels mode="option" />} />
      <Explain
        id="13-011"
        section={T2}
        phase="know"
        title={<>afterInit: ตอน namespace พร้อม</>}
        body={<>Nest เรียก <C>afterInit</C> ครั้งเดียวหลัง namespace เกิด แล้วส่ง Namespace ของ gateway นี้มาให้ ไม่ใช่ทั้ง server</>}
        visual={<Channels mode="option" />}
      />
      <Anatomy
        id="13-012"
        section={T2}
        phase="parts"
        title={<>afterInit: hook ของ gateway</>}
        body={<><C>implements OnGatewayInit</C> · <C>server.ts:31, 36–39</C> · ข้อ 1 อยู่ที่ <C>SportsGateway</C></>}
        pieces={[
          { text: 'afterInit', n: 1 },
          { text: '(' },
          { text: 'server: Namespace', n: 2 },
          { text: '): void' },
        ]}
        items={[
          <>Nest เรียกครั้งเดียวหลังพร้อม</>,
          <>Namespace ของ gateway นี้</>,
        ]}
      />
      <Code
        id="13-013"
        section={T2}
        phase="parts"
        title={<>server.name: ชื่อ namespace</>}
        body={<><C>this.name = server.name</C> จดชื่อช่อง · NewsGateway บรรทัด 37 · ข้อ 1 ใช้ที่ <C>SportsGateway</C></>}
        snippet="server"
        lines={[[36, 39]]}
        highlight={[[37, 37]]}
      />
      <Output
        id="13-014"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: afterInit ได้ชื่อช่อง</>}
        body={<>check ตัวอย่างพิมพ์ชื่อ namespace ที่ NewsGateway จดไว้</>}
        snippet="afterInit"
      />

      <Topic id="13-015" section={T3} title={<>{T3}</>} body={<>'headline' ของช่องข่าว ไม่ใช่ตัวเดียวกับของช่องกีฬา</>} visual={<Channels mode="handler" />} />
      <Explain
        id="13-016"
        section={T3}
        phase="know"
        title={<>B ส่ง headline ในช่องกีฬา</>}
        body={<>ข่าวไปถึง B กับ C ที่อยู่ช่องกีฬา ส่วน A อยู่ช่องข่าว <B>ไม่ได้</B> แม้ชื่อ event จะเหมือนกัน</>}
        visual={<Channels mode="event" />}
      />
      <Explain
        id="13-017"
        section={T3}
        phase="parts"
        title={<>handler เป็นของช่องนั้น</>}
        body={<>'headline' ของแต่ละช่องมี handler ของตัวเอง และ <C>this.server</C> ถึงแค่คนในช่อง แบบบท 11</>}
        visual={<Channels mode="handler" />}
      />
      <Code
        id="13-018"
        section={T3}
        phase="parts"
        title={<>NewsGateway: handler ของช่องข่าว</>}
        body={<><C>@SubscribeMessage('headline')</C> ของช่องนี้ แล้ว <C>this.server.emit</C> ถึงทุกคนในช่อง (บท 11) · ข้อ 2 คือ <C>SportsGateway</C></>}
        snippet="server"
        lines={[[41, 46]]}
      />
      <Compare
        id="13-019"
        section={T3}
        phase="parts"
        title={<>namespace กับห้อง</>}
        left={<>namespace: <B>client เลือก</B>จาก url แต่ละช่องมี handler ของตัวเอง</>}
        right={<>ห้อง: กลุ่มข้างในช่องเดียว <B>server เลือก</B>ด้วย <C>join</C> (บท 12)</>}
        takeaway={<>ห้องอยู่ข้างใน namespace</>}
        visual={<Channels mode="room" />}
      />
      <Output
        id="13-020"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: ชื่อเดียวกัน ไม่ปนกัน</>}
        body={<>check ข้อ 2: fanA ส่งในช่องกีฬา news ไม่ได้ แล้ว news ส่งชื่อเดียวกัน ช่องกีฬาก็ไม่ได้</>}
        snippet="sameName"
      />
      <Error
        id="13-021"
        section={T3}
        phase="watchout"
        title={<>ก๊อป decorator แล้วลืมเปลี่ยนชื่อช่อง</>}
        symptom={<>ข่าวขึ้นซ้ำสองครั้ง ช่องกีฬาต่อไม่ได้</>}
        cause={<>สอง gateway อยู่ช่องเดียวกัน</>}
        fix={<>ให้แต่ละ gateway มีชื่อช่องของตัวเอง</>}
        visual={<Channels mode="dup" />}
      />

      <Topic id="13-022" section={T4} title={<>{T4}</>} body={<>socket สองช่อง ยืมสายเส้นเดียวกัน</>} visual={<OneLine />} />
      <Explain
        id="13-023"
        section={T4}
        phase="know"
        title={<>แท็บหนึ่งต่อสองช่อง</>}
        body={<>socket ข่าวกับกีฬา<B>ไม่เปิดสายใหม่</B> ของของทั้งสองช่องวิ่งในสายเดียว โดยติดชื่อช่องไปด้วย</>}
        visual={<OneLine mode="trace" />}
      />
      <Code
        id="13-024"
        section={T4}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state 5 ตัว: <C>news</C> <C>sports</C> <C>drafts</C> <C>status</C> <C>inbox</C> · action: <C>start</C> <C>connect</C> <C>setDraft</C> <C>send</C> · ข้อ 3 ใน <C>start</C> · ข้อ 1–2 ที่ <C>server.ts</C></>}
        snippet="store"
        lines={[[21, 31]]}
      />
      <Anatomy
        id="13-025"
        section={T4}
        phase="parts"
        title={<>สร้าง Manager เองหนึ่งตัว</>}
        body={<><C>{'import { Manager }'}</C> จาก socket.io-client · ข้อ 3 ใน <C>start</C> (<C>client.ts:47</C>)</>}
        pieces={[
          { text: 'new Manager', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ', { ' },
          { text: 'autoConnect: false', n: 3 },
          { text: ' }' },
          { text: ')' },
        ]}
        items={[
          <>ตัวถือสายของ server ที่ url</>,
          <>ยังไม่ต่อ รอ <C>connect()</C></>,
        ]}
      />
      <Anatomy
        id="13-026"
        section={T4}
        phase="parts"
        title={<>ขอ socket ของแต่ละช่อง</>}
        body={<>เรียกบน Manager ตัวเดิมสองครั้ง · ข้อ 3 ใน <C>start</C> (<C>client.ts:47</C>)</>}
        pieces={[
          { text: 'manager', n: 1 },
          { text: '.socket(' },
          { text: "'/namespace'", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>Manager ตัวเดียวที่ถือสาย</>,
          <>ชื่อ namespace ของช่อง</>,
        ]}
      />
      <Example
        id="13-027"
        section={T4}
        phase="example"
        title={<>send: ตัวอย่างที่เขียนเสร็จแล้ว</>}
        body={<>action <C>send</C> ส่ง <C>headline</C> แล้วล้างข้อความ check เรียกแล้วอีกแท็บได้ข่าว</>}
        snippet="send"
        lines={[[107, 113]]}
      />
      <Output
        id="13-028"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: สายเดียว สอง socket</>}
        body={<>check ข้อ 3: <C>news.io === sports.io</C> ได้ true server เห็น 1 สาย 2 socket</>}
        snippet="oneLine"
      />
      <Error
        id="13-029"
        section={T4}
        phase="watchout"
        title={<>forceNew หรือสร้างช่องเดิมซ้ำ</>}
        symptom={<><C>news.io === sports.io</C> ได้ false</>}
        cause={<>forceNew หรือ <C>io()</C> ช่องเดิมซ้ำ (Strict Mode) ได้ Manager ใหม่</>}
        fix={<>คู่ละ Manager ใหม่หนึ่งตัว</>}
        visual={<OneLine mode="two" />}
      />

      <Steps
        id="13-030"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1: <C>@WebSocketGateway</C> (05), <C>afterInit</C> (12–13)</>,
          <>ข้อ 2: <C>@SubscribeMessage</C> + <C>emit</C> (18)</>,
          <>ข้อ 3: <C>new Manager</C> + <C>manager.socket</C> (25–26)</>,
        ]}
      />
      <Steps
        id="13-031"
        section="Closing"
        title={<>ลงมือทำบท 13</>}
        items={[
          <>เปิด <C>lessons/13-namespaces/</C></>,
          <>เปิด <C>server.ts</C> ข้อ 1-2, <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 13</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 13 สองแท็บ</>,
        ]}
      />
      <Output id="13-032" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="13-033" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="13-034"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>namespace = ช่องของ gateway</>,
          <>client เลือกช่องจาก url</>,
          <>ชื่อ event ซ้ำได้ คนละช่อง</>,
          <>หลายช่องใช้สายเดียว (Manager)</>,
          <>บท 14: ตรวจตัวตนตอน handshake</>,
        ]}
        visual={<OneLine mode="next" />}
      />
      <Sources
        id="13-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/namespaces/">Socket.IO: Namespaces</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API (Manager)</A>,
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO: Rooms</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
