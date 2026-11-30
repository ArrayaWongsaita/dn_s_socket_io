import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { ChatRoom } from '../visuals/part-03';
import { Ears, Fanout } from '../visuals/part-11';
import { listings, meta, outputs } from './part-11.data';

const T1 = 'ทุกคน: this.server.emit';
const T2 = 'ทุกคนยกเว้นฉัน: client.broadcast.emit';
const T3 = 'ฝั่งแท็บ: ฟังแยกตามชื่อ';

export default function Part11() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="11-001" section="Opening" title={<>ทุกคน / ทุกคนยกเว้นฉัน</>} body={<>ตะโกนจากแท็บหนึ่ง แล้วเลือกว่าใครได้ยิน</>} visual={<Fanout />} />
      <Objectives
        id="11-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่งถึงทุกคนด้วย <C>this.server.emit</C></>,
          <>ยกเว้นคนส่งด้วย <C>client.broadcast.emit</C></>,
          <>รู้ว่า <C>@WebSocketServer()</C> ได้ <B>Namespace</B></>,
          <>เลิกฟังด้วยตัวฟังตัวเดิม</>,
        ]}
      />

      <Topic id="11-003" section={T1} title={<>{T1}</>} body={<>ส่งครั้งเดียว ถึงทุกแท็บ</>} visual={<Fanout mode="all" />} />
      <Explain
        id="11-004"
        section={T1}
        phase="know"
        title={<>A ตะโกน แล้วทุกแท็บได้ยิน</>}
        body={<>แท็บ A ส่ง <C>shout</C> มาครั้งเดียว server ส่ง <C>shout:all</C> ต่อถึง A B C <B>รวมคนส่งด้วย</B></>}
        visual={<Fanout mode="all" trace />}
      />
      <Code
        id="11-005"
        section={T1}
        phase="know"
        title={<>gateway บท 11: ส่งต่อสามแบบ</>}
        body={<><C>onShout</C> เรียก echo, toOthers, toEveryone ตัวอย่าง echo ใช้ <C>client.emit</C> จึงถึงคนส่งคนเดียว แบบบท 08</>}
        snippet="server"
        lines={[[38, 46], [48, 50]]}
        highlight={[[49, 49]]}
      />
      <Anatomy
        id="11-006"
        section={T1}
        phase="parts"
        title={<>@WebSocketServer(): ขอตัว server</>}
        body={<>ใช้ที่ <C>server.ts:34</C> ข้อ 1 — Nest ใส่ค่าให้ตอนเริ่ม</>}
        pieces={[
          { text: '@WebSocketServer', n: 1 },
          { text: '()' },
          { text: ' ' },
          { text: 'server!: Namespace', n: 2 },
        ]}
        items={[
          <>ติดที่ property ไม่ใช่ method</>,
          <>ได้ server ของ namespace</>,
        ]}
      />
      <Explain
        id="11-007"
        section={T1}
        phase="parts"
        title={<>ได้ Namespace ไม่ใช่ทั้ง server</>}
        body={<><C>server!: Namespace</C> บรรทัด 35 — type จาก import บรรทัด 3 คือ server ของ <C>/lesson11</C> ถึงแค่แท็บในบทนี้</>}
        visual={<Fanout mode="namespace" />}
      />
      <Anatomy
        id="11-008"
        section={T1}
        phase="parts"
        title={<>this.server.emit: ถึงทุกคนรวมคนส่ง</>}
        body={<>ใช้ข้อ 1 ใน <C>toEveryone</C> ที่ <C>server.ts:54</C></>}
        pieces={[
          { text: 'this.server', n: 1 },
          { text: '.emit(' },
          { text: 'eventName', n: 2 },
          { text: ', ' },
          { text: 'payload', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>server ของ namespace</>,
          <>ชื่อ event ที่ทุกแท็บฟัง</>,
          <>ข้อมูลที่ส่งไป</>,
        ]}
      />
      <Example
        id="11-009"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: A B C ได้ครบ</>}
        body={<>check ข้อ 1 เปิดสามแท็บ ให้ A ส่ง แล้วพิมพ์ว่าใครได้ <C>shout:all</C></>}
        snippet="everyone"
        lines={[[83, 83], [86, 86]]}
      />
      <Error
        id="11-010"
        section={T1}
        phase="watchout"
        title={<>ลืม @WebSocketServer(): this.server ว่าง</>}
        symptom={<>ไม่มีใครได้ <C>shout:all</C> และได้ event <C>exception</C></>}
        cause={<>ไม่มี decorator Nest จึงไม่ใส่ค่าให้</>}
        fix={<>ติด <C>@WebSocketServer()</C> ที่ property</>}
        visual={<Fanout mode="noserver" />}
      />

      <Topic id="11-011" section={T2} title={<>{T2}</>} body={<>ข้ามคนส่งให้เอง</>} visual={<Fanout mode="others" />} />
      <Explain
        id="11-012"
        section={T2}
        phase="know"
        title={<>A ตะโกน แต่ไม่ได้ยินตัวเอง</>}
        body={<>ส่งผ่าน socket ของคนส่ง แล้ว Socket.IO ส่งถึงทุกคนใน namespace <B>ยกเว้นมัน</B> B กับ C ได้ A ไม่ได้</>}
        visual={<Fanout mode="others" trace />}
      />
      <Compare
        id="11-013"
        section={T2}
        phase="know"
        title={<>บท 03 วนลูปเอง บทนี้บรรทัดเดียว</>}
        left={<>บท 03: วนลูป <C>wss.clients</C> ส่งทีละแท็บเอง</>}
        right={<>บทนี้: <C>broadcast</C> รู้ว่าใครส่ง ข้ามให้เอง</>}
        takeaway={<>ลูปยังมี แต่ Socket.IO ทำให้</>}
        visual={<ChatRoom mode="loop" />}
      />
      <Explain
        id="11-014"
        section={T2}
        phase="parts"
        title={<>broadcast เริ่มจาก socket ของคนส่ง</>}
        body={<>ใช้ <C>client</C> ที่ได้จาก <C>@ConnectedSocket()</C> เพราะมันรู้ว่าต้อง<B>ข้ามใคร</B> ตัว server ไม่รู้ว่าใครส่ง</>}
        visual={<Fanout mode="others" highlight="sender" />}
      />
      <Explain
        id="11-015"
        section={T2}
        phase="parts"
        title={<>"ยกเว้น" คือยกเว้นคนส่งครั้งนั้น</>}
        body={<>พอ B ส่งบ้าง A กับ C ได้ B ไม่ได้ ไม่ได้ผูกกับแท็บไหนตายตัว</>}
        visual={<Fanout mode="othersB" />}
      />
      <Anatomy
        id="11-016"
        section={T2}
        phase="parts"
        title={<>client.broadcast.emit: ข้ามคนส่ง</>}
        body={<>ใช้ข้อ 2 ใน <C>toOthers</C> ที่ <C>server.ts:60</C></>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.broadcast', n: 2 },
          { text: '.emit(' },
          { text: 'eventName', n: 3 },
          { text: ', ' },
          { text: 'payload', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>socket ของคนส่ง</>,
          <>ส่งถึงทุกคนยกเว้นตัวนี้</>,
          <>ชื่อ event ที่แท็บอื่นฟัง</>,
          <>ข้อมูลที่ส่งไป</>,
        ]}
      />
      <Output
        id="11-017"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: ใครได้ shout:others</>}
        body={<>check ข้อ 2: A ส่งแล้ว B กับ C ได้ จากนั้น B ส่งบ้าง นับรวมได้ A 1 B 1 C 2</>}
        snippet="others"
      />
      <Error
        id="11-018"
        section={T2}
        phase="watchout"
        title={<>ใช้ this.server.emit แทน broadcast</>}
        symptom={<>คนส่งเห็นข้อความตัวเองในช่อง "ทุกคนยกเว้นฉัน"</>}
        cause={<><C>this.server.emit</C> ถึงทุกคนรวมคนส่ง</>}
        fix={<>ใช้ <C>broadcast</C> ของ client</>}
        visual={<Fanout mode="oops" />}
      />

      <Topic id="11-019" section={T3} title={<>{T3}</>} body={<>ไม่รู้ว่าส่งหาใคร รู้แค่ชื่อ event</>} visual={<Ears />} />
      <Code
        id="11-020"
        section={T3}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state: <C>socket</C> <C>myId</C> <C>text</C> <C>inbox</C> · ข้อ 1-2 ที่ <C>server.ts</C> · ตัวอย่าง echo ที่ <C>start</C> · ข้อ 3 ที่ <C>listenShouts</C> บรรทัด 86</>}
        snippet="store"
        lines={[[26, 36]]}
      />
      <Explain
        id="11-021"
        section={T3}
        phase="know"
        title={<>shout เดียวของ A ถึง B สองชื่อ</>}
        body={<>B ไม่ใช่คนส่ง จึงได้ทั้ง <C>shout:all</C> และ <C>shout:others</C> ตัวฟังของแต่ละชื่อทำงานแยกกัน</>}
        visual={<Ears mode="trace" />}
      />
      <Explain
        id="11-022"
        section={T3}
        phase="parts"
        title={<>ตัวฟังที่มีชื่อ</>}
        body={<>ใช้ <C>socket.on(eventName, handler)</C> ที่ <C>start</C> บรรทัด 55 และข้อ 3 — เก็บตัวฟังไว้ในตัวแปรก่อน เพราะ <C>off</C> ต้องได้ตัวเดียวกัน</>}
        visual={<Ears mode="highlight" />}
      />
      <Explain
        id="11-023"
        section={T3}
        phase="parts"
        title={<>ฟังก์ชันที่คืนมา: off ตัวเดิม</>}
        body={<>ใช้ <C>socket.off(eventName, handler)</C> ใน cleanup ของ <C>start</C> บรรทัด 58–59 และข้อ 3 — ถอดเฉพาะตัวฟังของเรา ตัวอื่นยังอยู่</>}
        visual={<Ears mode="off" />}
      />
      <Example
        id="11-024"
        section={T3}
        phase="example"
        title={<>ตัวอย่าง: start ฟัง shout:echo ให้แล้ว</>}
        body={<>A ได้ echo คนเดียว B C ไม่ได้ · check เรียก <C>start</C> → <C>connect</C> → <C>write</C> → <C>shout</C> แล้วอ่าน <C>inbox.echo</C></>}
        snippet="storeEcho"
        lines={[[53, 55]]}
      />
      <Output
        id="11-025"
        section={T3}
        phase="example"
        title={<>ผลรันจริง: ก่อนและหลัง stop</>}
        body={<>check ข้อ 3: shout แรกได้สองครั้ง (all, others) หลัง stop ไม่ได้เพิ่ม แต่ตัวฟังอีกตัวยังได้ shout ที่สอง</>}
        snippet="stop"
      />
      <Error
        id="11-026"
        section={T3}
        phase="watchout"
        title={<>off('shout:all') เฉยๆ</>}
        symptom={<>ส่วนอื่นของหน้าที่ฟังชื่อนี้เงียบไปด้วย</>}
        cause={<><C>off</C> ที่ไม่มีตัวฟัง ถอดทุกตัวของชื่อนั้น</>}
        fix={<>ส่งตัวฟังตัวเดิมให้ <C>off</C></>}
        visual={<Ears mode="offAll" />}
      />

      <Steps
        id="11-027"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 <C>@WebSocketServer()</C> (สไลด์ 06) + <C>this.server.emit</C> (08)</>,
          <>ข้อ 2 <C>client.broadcast.emit</C> (16)</>,
          <>ข้อ 3 <C>socket.on</C> / <C>off</C> ใน <C>listenShouts</C> (22–23)</>,
        ]}
      />
      <Steps
        id="11-028"
        section="Closing"
        title={<>ลงมือทำบท 11</>}
        items={[
          <>เปิด <C>lessons/11-broadcast/</C></>,
          <><C>server.ts</C> ข้อ 1-2, <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 11</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 11 สามแท็บ</>,
        ]}
      />
      <Output id="11-029" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="11-030" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="11-031"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>client.emit</C> ถึงคนส่งคนเดียว</>,
          <><C>this.server.emit</C> ถึงทุกคนใน namespace</>,
          <><C>client.broadcast.emit</C> ยกเว้นคนส่ง</>,
          <>บท 12: ส่งเฉพาะคนในห้อง</>,
        ]}
        visual={<Fanout mode="next" />}
      />
      <Sources
        id="11-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/broadcasting-events/">Socket.IO: Broadcasting events</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/">Socket.IO: Emit cheatsheet</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
