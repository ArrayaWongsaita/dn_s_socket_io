import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Ears, HandlerMismatch } from '../visuals/part-21';
import { listings, meta, outputs } from './part-21.data';

const T1 = 'on / off: ติดและถอด listener';

export default function Part21() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="21-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>socket มีหูไว้ฟัง event หลายข้าง — บทนี้คือการถอดข้างที่ไม่ต้องฟังแล้ว</>}
      />

      <Objectives
        id="21-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ติด listener ด้วย <C>socket.on(event, handler)</C></>,
          <>ถอดตัวที่ให้ไปด้วย <C>socket.off(event, handler)</C></>,
          <>รู้ว่า <C>off(event)</C> เดี่ยว ๆ ถอดทุก listener ของ event นั้น</>,
        ]}
      />

      <Topic id="21-003" section={T1} title={<>{T1}</>} body={<>ติดหูไว้ได้หลายข้าง ถอดต้องบอกว่าเอาข้างไหน</>} visual={<Ears />} />

      <Explain
        id="21-004"
        section={T1}
        phase="know"
        title={<>on: หนึ่งครั้ง ได้หูเพิ่มหนึ่งข้าง</>}
        body={<>ผูก function หนึ่งตัวเข้ากับชื่อ event — เรียกซ้ำอีกครั้งก็ได้อีกหู หนึ่ง event จึงมี listener ได้หลายตัว</>}
        visual={<Ears mode="on" />}
      />

      <Explain
        id="21-005"
        section={T1}
        phase="know"
        title={<>off: ถอดหูข้างที่บอก ไม่ใช่ทั้งฝูง</>}
        body={<><C>socket.off(event, handler)</C> ถอด listener ตัวที่ให้ไป — ตัวอื่นที่ฟัง event เดียวกันยังอยู่ ให้แค่ชื่อ event จึงถอดหมดทุกตัว</>}
        visual={<Ears mode="off" />}
      />

      <Anatomy
        id="21-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ socket.on</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.on(', n: 2 },
          { text: 'event', n: 3 },
          { text: ', ' },
          { text: 'handler', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>ตัว socket ที่ <C>io()</C> คืนมา</>,
          <>วิธีติด listener</>,
          <>ชื่อ event ที่จะฟัง</>,
          <>function ที่จะถูกเรียกเมื่อ event นั้นมา</>,
        ]}
      />

      <Anatomy
        id="21-007"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ socket.off</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.off(', n: 2 },
          { text: 'event', n: 3 },
          { text: ', ' },
          { text: 'handler', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>socket ตัวที่ <C>on</C> ไว้</>,
          <>วิธีถอด listener</>,
          <>ชื่อ event ที่เคยฟัง</>,
          <>function ตัวเดิมที่ <C>on</C> รับไว้</>,
        ]}
        body={<>ไม่ส่ง handler = ถอดทุกตัวของ event นั้น</>}
      />

      <Example
        id="21-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: listen เก็บ function ไว้</>}
        body={<>สร้าง onAnnounce เก็บลงตัวแปร handler แล้ว <C>on</C> — check ส่ง shout แล้วพิมพ์ข่าวที่ได้</>}
        snippet="exampleListen"
        lines={[[43, 49]]}
        highlight={[[47, 47]]}
      />

      <Example
        id="21-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ถอด listener ของ connect</>}
        body={<>onConnect ถอดตัวมันเองออกหลังต่อสำเร็จ check นับ listener ของ connect ที่เหลือ</>}
        snippet="exampleOff"
        lines={[[30, 38]]}
        highlight={[[34, 34]]}
      />

      <Error
        id="21-010"
        section={T1}
        phase="watchout"
        title={<>off ด้วย function ตัวใหม่</>}
        symptom={<>กดหยุดฟังแล้ว แต่ listener ยังทำงาน</>}
        cause={<>off ต้องได้ตัวเดียวกับที่ on เก็บไว้</>}
        fix={<>เก็บ function ที่ on รับไว้ แล้วส่งตัวนั้นให้ off</>}
        visual={<HandlerMismatch />}
      />

      <Steps
        id="21-011"
        section="Closing"
        title={<>ลงมือทำบท 21</>}
        items={[
          <>เปิด <C>lessons/21-on-off/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <>ตัวอย่างกับ <C>server.ts</C> ให้มาแล้ว</>,
          <><C>pnpm chapter 21</C> · <C>pnpm dev</C> เปิดหน้าบท 21</>,
        ]}
      />

      <Output id="21-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="21-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="21-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>หนึ่ง <C>on</C> = หนึ่ง listener</>,
          <><C>off(event, handler)</C> ถอดเฉพาะตัวนั้น</>,
          <><C>off(event)</C> ถอดทุกตัวของ event นั้น</>,
          <>บท 22: <C>useEffect</C> กับ cleanup</>,
        ]}
        visual={<Ears mode="offAll" />}
      />

      <Sources
        id="21-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO: Listening to events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API — socket.on / socket.off</A>,
        ]}
      />
    </Deck>
  );
}
