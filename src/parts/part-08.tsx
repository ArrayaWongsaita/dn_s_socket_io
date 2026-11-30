import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Deadline, Ear, Moments, OneTab } from '../visuals/part-08';
import { listings, meta, outputs } from './part-08.data';

const T1 = 'client.emit: ส่งหาแท็บเดียว';
const T2 = 'ส่งได้สองจังหวะ';
const T3 = 'socket.on: ฟังไว้ก่อน';
const T4 = 'sayHello: รอคำตอบ';

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="8-001" section="Opening" title={<>Server ส่งหา Client</>} body={<>server ทักแท็บที่เพิ่งต่อ และตอบแท็บที่ถาม</>} />
      <Objectives
        id="8-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ส่งหาแท็บเดียวด้วย <C>client.emit</C></>,
          <>ส่งทันทีที่ต่อติดใน <C>handleConnection</C></>,
          <>ตอบ event ด้วย event อีกชื่อ</>,
          <><B>ฟังก่อน</B>ด้วย <C>on</C> แล้วเลิกฟังด้วย <C>off</C> / <C>once</C></>,
        ]}
      />

      <Topic id="8-003" section={T1} title={<>{T1}</>} body={<>socket ของแท็บไหน ส่งถึงแท็บนั้น</>} visual={<OneTab />} />
      <Explain
        id="8-004"
        section={T1}
        phase="know"
        title={<>แท็บ A ถาม whoami แล้วได้คำตอบคนเดียว</>}
        body={<>แท็บ A ส่ง <C>whoami</C> gateway ได้ <C>client</C> คือ socket A แล้ว <B>client.emit</B> ส่ง <C>whoami:reply</C> กลับในสาย A</>}
        visual={<OneTab mode="trace" />}
      />
      <Code
        id="8-005"
        section={T1}
        phase="know"
        title={<>ตัวอย่าง whoami ใน gateway</>}
        body={<><C>@ConnectedSocket</C> ให้ client มา แล้ว <C>client.emit(ชื่อ, ข้อมูล)</C> แบบเดียวกับ <C>socket.emit</C> บท 07</>}
        snippet="server"
        lines={[[39, 42]]}
        highlight={[[41, 41]]}
      />
      <Anatomy
        id="8-006"
        section={T1}
        phase="parts"
        title={<>client.emit ส่งถึงแท็บเดียว</>}
        body={<>ใช้ที่ <C>server.ts:41</C> (whoami) และข้อ 1-2</>}
        pieces={[{ text: 'client' }, { text: '.emit(', n: 1 }, { text: 'event', n: 2 }, { text: ', ' }, { text: 'payload', n: 3 }, { text: ')' }]}
        items={[
          <>socket ฝั่ง server ของแท็บนั้น</>,
          <>ชื่อ event ที่แท็บฟัง</>,
          <>ข้อมูลที่จะส่ง</>,
        ]}
      />
      <Explain
        id="8-007"
        section={T1}
        phase="parts"
        title={<>client คือ socket ของแท็บนั้น</>}
        body={<>Nest ส่ง socket ของแท็บที่ส่งมาให้ server ถือ <B>socket หนึ่งตัวต่อหนึ่งแท็บ</B></>}
        visual={<OneTab mode="client" />}
      />
      <Explain
        id="8-008"
        section={T1}
        phase="parts"
        title={<>แท็บอื่นไม่ได้อะไรเลย</>}
        body={<><C>client.emit</C> ไม่แตะสาย B และ C ส่วนการส่งหาทุกคนเป็นเรื่องของบท 11</>}
        visual={<OneTab mode="others" />}
      />
      <Example
        id="8-009"
        section={T1}
        phase="example"
        title={<>ผลรันจริง: alice ได้ bob ไม่ได้</>}
        body={<>check ตัวอย่าง: alice ส่ง <C>whoami</C> ได้ id ของตัวเอง bob ไม่ได้ส่งจึงได้ <C>[]</C></>}
        snippet="whoamiRun"
        lines={[[57, 60]]}
      />
      <Error
        id="8-010"
        section={T1}
        phase="watchout"
        title={<>return ค่าแทน emit: ไม่มี event มา</>}
        symptom={<>แท็บรอแล้วไม่มีอะไรมา</>}
        cause={<>ค่าที่ return คือ ack (บท 09) ไม่ใช่ event</>}
        fix={<>ส่งด้วย <C>client.emit</C></>}
        visual={<OneTab mode="return" />}
      />

      <Topic id="8-011" section={T2} title={<>{T2}</>} body={<>ตอนต่อติด และตอนตอบ</>} visual={<Moments />} />
      <Explain
        id="8-012"
        section={T2}
        phase="know"
        title={<>แท็บเปิดแล้วได้สองซองจาก server</>}
        body={<>ต่อติดปุ๊บได้ <C>welcome</C> ทั้งที่ไม่ได้ถาม ต่อมากดทักทาย ส่ง <C>hello</C> แล้วได้ <C>hello:reply</C></>}
        visual={<Moments trace />}
      />
      <Explain
        id="8-013"
        section={T2}
        phase="parts"
        title={<>จังหวะ 1: handleConnection</>}
        body={<>Nest เรียกให้ทุกครั้งที่ socket ต่อเข้ามา (บท 05) มี client อยู่ในมือ จึง <B>emit ได้ทันที</B></>}
        visual={<Moments highlight="connect" />}
      />
      <Explain
        id="8-014"
        section={T2}
        phase="parts"
        title={<>จังหวะ 2: ตอบด้วย event อีกชื่อ</>}
        body={<>handler ของ <C>hello</C> ได้ client ของคนส่ง แล้ว emit <B>ชื่อใหม่</B>กลับ เช่น <C>hello:reply</C></>}
        visual={<Moments highlight="reply" />}
      />
      <Output
        id="8-015"
        section={T2}
        phase="example"
        title={<>ผลรันจริง: welcome ของใครของมัน</>}
        body={<>check ข้อ 1: alice กับ bob ได้ <C>welcome</C> คนละครั้ง พร้อม id ของตัวเอง</>}
        snippet="welcomeRun"
      />
      <Error
        id="8-016"
        section={T2}
        phase="watchout"
        title={<>ชื่อสองฝั่งไม่ตรง: เงียบ</>}
        symptom={<>ไม่มีคำตอบ และไม่มี error</>}
        cause={<>server ส่ง <C>hello-reply</C> แท็บฟัง <C>hello:reply</C></>}
        fix={<>เทียบชื่อสองฝั่งทุกตัวอักษร</>}
        visual={<Moments typo />}
      />

      <Topic id="8-017" section={T3} title={<>{T3}</>} body={<>ฝากฟังก่อน event มาถึง</>} visual={<Ear />} />
      <Code
        id="8-018"
        section={T3}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<><C>useLesson</C> เก็บ <C>socket</C> <C>welcome</C> <C>myId</C> <C>name</C> <C>reply</C> · ข้อ 3 อยู่ใน action <C>sayHello</C> บรรทัด 64</>}
        snippet="store"
        lines={[[19, 30]]}
      />
      <Explain
        id="8-019"
        section={T3}
        phase="know"
        title={<>welcome มาถึงแล้วมีคนรอรับ</>}
        body={<>ฝาก <C>on('welcome')</C> ไว้ก่อนต่อ พอ <C>welcome</C> มาถึง ฟังก์ชันที่ฝากไว้ถูกเรียกพร้อมข้อมูล</>}
        visual={<Ear mode="trace" />}
      />
      <Explain
        id="8-020"
        section={T3}
        phase="parts"
        title={<>on: ฝากฟังก์ชันไว้กับชื่อ event</>}
        body={<><C>socket.on(ชื่อ, ฟังก์ชัน)</C> เรียกฟังก์ชันทุกครั้งที่ event ชื่อนั้นมา · <C>start</C> ติดที่ <C>client.ts:41-42</C></>}
        visual={<Ear mode="on" />}
      />
      <Explain
        id="8-021"
        section={T3}
        phase="parts"
        title={<>off: เลิกฟังด้วยฟังก์ชันตัวเดิม</>}
        body={<>ต้องส่ง<B>ฟังก์ชันตัวเดียวกับที่ฝาก</B> · <C>start</C> ถอดที่ <C>client.ts:46-47</C> ตอน cleanup</>}
        visual={<Ear mode="off" />}
      />
      <Explain
        id="8-022"
        section={T3}
        phase="parts"
        title={<>once: ฟังครั้งเดียวแล้วถอดเอง</>}
        body={<>ได้ event แรกแล้ว listener หลุดเอง เหมาะกับรอคำตอบ<B>ครั้งเดียว</B> เป็นทางเลือกแทน <C>on</C>+<C>off</C></>}
        visual={<Ear mode="once" />}
      />
      <Example
        id="8-023"
        section={T3}
        phase="example"
        title={<>start: ติดตัวฟังก่อนต่อ แล้วคืน stop</>}
        body={<><C>start</C> ติด <C>welcome</C> กับ <C>whoami:reply</C> ก่อนหน้าเว็บเรียก <C>connect</C> · <C>stop()</C> ถอดตัวฟังตัวเดิมและตัดสาย</>}
        snippet="startRun"
        lines={[[38, 43]]}
      />
      <Error
        id="8-024"
        section={T3}
        phase="watchout"
        title={<>ฟังหลัง event มาแล้ว: พลาด</>}
        symptom={<>welcome ไม่ขึ้นเลย</>}
        cause={<><C>on</C> หลังต่อติด welcome มาก่อนและหายไป</>}
        fix={<><C>on</C> ก่อน <C>connect()</C></>}
        visual={<Ear mode="late" />}
      />
      <Output
        id="8-025"
        section={T3}
        phase="watchout"
        title={<>ผลรันจริง: ฟังช้าไป 200 ms</>}
        body={<>check ข้อ 1 ต่อติดแล้วรอ 200 ms ค่อยฟัง: ไม่มีใครเก็บ welcome ไว้ให้</>}
        snippet="lateRun"
      />

      <Topic id="8-026" section={T4} title={<>sayHello: รอคำตอบไม่เกิน 2 วินาที</>} body={<>ฟังก่อนส่ง และปิดตัวฟังทั้งสองทาง</>} visual={<Deadline />} />
      <Explain
        id="8-027"
        section={T4}
        phase="know"
        title={<>ทักทายหนึ่งครั้ง: ฟังก่อน รอไม่เกิน 2 วินาที</>}
        body={<><C>sayHello</C> ฟัง <C>hello:reply</C> ก่อนส่ง <C>hello</C> · ได้คำตอบ resolve · ไม่มาใน 2 วินาที reject</>}
        visual={<Deadline focus="timeout" />}
      />
      <Anatomy
        id="8-028"
        section={T4}
        phase="parts"
        title={<>on ก่อน emit: ฟังคำตอบให้พร้อม</>}
        body={<>ใช้ใน action <C>sayHello</C> ข้อ 3 ใต้ 👉 <C>client.ts:72</C></>}
        pieces={[
          { text: 'socket.on(' },
          { text: 'reply', n: 1 },
          { text: ', ' },
          { text: 'handler', n: 2 },
          { text: ') → socket.emit(' },
          { text: 'ask', n: 3 },
          { text: ', ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event คำตอบที่รอ</>,
          <>ฟังก์ชันรับคำตอบ</>,
          <>ชื่อ event คำถาม</>,
          <>ข้อมูลของคำถาม</>,
        ]}
      />
      <Anatomy
        id="8-029"
        section={T4}
        phase="parts"
        title={<>Promise: ห่อคำตอบให้ await ได้</>}
        body={<>ใช้ใน <C>sayHello</C> ข้อ 3 ที่ <C>client.ts:69</C></>}
        pieces={[{ text: 'new Promise<' }, { text: 'T', n: 1 }, { text: '>((', }, { text: 'resolve', n: 2 }, { text: ', ' }, { text: 'reject', n: 3 }, { text: ') => …)' }]}
        items={[
          <>ชนิดของค่าที่จะได้</>,
          <>เรียกเมื่อได้คำตอบ</>,
          <>เรียกเมื่อหมดเวลาหรือพลาด</>,
        ]}
      />
      <Anatomy
        id="8-030"
        section={T4}
        phase="parts"
        title={<>setTimeout: ตั้งเส้นตาย 2 วินาที</>}
        body={<>ใช้ใน <C>sayHello</C> ข้อ 3 ใต้ 👉 <C>client.ts:72</C></>}
        pieces={[{ text: 'setTimeout(' }, { text: 'callback', n: 1 }, { text: ', ' }, { text: '2000', n: 2 }, { text: ')' }]}
        items={[
          <>ฟังก์ชันที่เรียกเมื่อครบเวลา</>,
          <>เวลารอ หน่วยมิลลิวินาที</>,
        ]}
      />
      <Anatomy
        id="8-031"
        section={T4}
        phase="parts"
        title={<>clearTimeout: ยกเลิกเส้นตาย</>}
        body={<>ใช้ใน <C>sayHello</C> ข้อ 3 ทั้งตอนได้คำตอบและตอนหมดเวลา</>}
        pieces={[{ text: 'clearTimeout(' }, { text: 'timer', n: 1 }, { text: ')' }]}
        items={[
          <>ตัวจับเวลาที่ <C>setTimeout</C> คืนมา</>,
          <>เรียกก่อน <C>resolve</C> หรือ <C>reject</C></>,
        ]}
      />
      <Example
        id="8-032"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: sayHello ได้คำตอบ</>}
        body={<>check เรียก <C>sayHello('บ๊อบ')</C> แล้ว server จิ๋วได้ <C>hello</C> หนึ่งครั้ง</>}
        snippet="sayHelloRun"
        lines={[[171, 173]]}
      />
      <Error
        id="8-033"
        section={T4}
        phase="watchout"
        title={<>ลืม off ตัวฟัง: listener ค้าง</>}
        symptom={<>ทักทายซ้ำ listener เพิ่มขึ้น</>}
        cause={<>ได้คำตอบแล้วไม่ <C>off</C> ตัวเดิม</>}
        fix={<><C>off</C> และ <C>clearTimeout</C> ทั้งสองทาง</>}
        visual={<Ear mode="off" />}
      />
      <Output
        id="8-034"
        section={T4}
        phase="watchout"
        title={<>ผลรันจริง: ตัดสายระหว่างรอ</>}
        body={<>check ตัด socket ระหว่างรอ <C>sayHello</C> — promise ไม่ค้าง timer 2 วินาทีพาไป reject</>}
        snippet="dropRun"
      />

      <Steps
        id="8-035"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1: <C>client.emit</C> (06, 13)</>,
          <>ข้อ 2: <C>@SubscribeMessage</C> + <C>client.emit</C> (06, 14)</>,
          <>ข้อ 3: <C>on</C>+<C>emit</C>, Promise, timer (28-31, 33)</>,
        ]}
      />
      <Steps
        id="8-036"
        section="Closing"
        title={<>ลงมือทำบท 08</>}
        items={[
          <>เปิด <C>lessons/08-server-to-client/</C></>,
          <><C>server.ts</C> ข้อ 1-2, <C>client.ts</C> ข้อ 3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <><C>pnpm chapter 08</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ</>,
        ]}
      />
      <Output id="8-037" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="8-038" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="8-039"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>client.emit</C> ส่งหาแท็บเดียว</>,
          <>ส่งตอนต่อติด หรือตอบด้วย event อีกชื่อ</>,
          <><C>on</C> ก่อน <C>emit</C> · <C>off</C> ตัวเดิม · timer 2 วินาที</>,
          <>บท 09: ขอคำตอบของคำถามนั้น (ack)</>,
        ]}
        visual={<OneTab mode="next" />}
      />
      <Sources
        id="8-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/">Socket.IO: Emit cheatsheet</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/setTimeout">MDN: setTimeout</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise">MDN: Promise</A>,
        ]}
      />
    </Deck>
  );
}
