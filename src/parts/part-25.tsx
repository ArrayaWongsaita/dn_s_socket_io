import { A, Anatomy, C, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { OneLine } from '../visuals/part-25';
import { listings, meta, outputs } from './part-25.data';

const T1 = 'client.emit: server ส่ง event หา client';

export default function Part25() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="25-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>server เริ่มคุยเองได้: ส่ง event ลงสายของแท็บหนึ่งโดยไม่ต้องรอให้ใครถาม</>}
      />

      <Objectives
        id="25-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า <C>client.emit</C> ส่ง event ลงสายของแท็บเดียว</>,
          <>ใช้ <C>client.emit(event, data)</C> ฝั่ง server</>,
          <>เทียบกับ <C>socket.emit</C> ได้: ท่าเดียวกัน กลับทิศ</>,
        ]}
      />

      <Topic id="25-003" section={T1} title={<>{T1}</>} body={<>server ส่ง event ลงสายของแท็บหนึ่งได้เอง ไม่ต้องรอให้ใครถาม</>} visual={<OneLine />} />

      <Explain
        id="25-004"
        section={T1}
        phase="know"
        title={<>server ส่งเองได้ ไม่ต้องรอใครถาม</>}
        body={<>ปกติ server ตอบเมื่อถูกถาม · <C>client.emit</C> ให้ server ส่ง event ลงสายของแท็บนั้นเองได้เลย</>}
        visual={<OneLine focus="push" />}
      />

      <Anatomy
        id="25-005"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ client.emit</>}
        pieces={[
          { text: 'client', n: 1 },
          { text: '.emit(', n: 2 },
          { text: "'event',", n: 3 },
          { text: ' ' },
          { text: 'data', n: 4 },
          { text: ')' },
        ]}
        items={[
          <>socket ของแท็บนั้น</>,
          <>ส่ง event ออกไปทางสายนั้น</>,
          <>ชื่อ event ที่ client จะได้รับ</>,
          <>ข้อมูลที่แนบไปกับ event</>,
        ]}
      />

      <Explain
        id="25-006"
        section={T1}
        phase="parts"
        title={<>client คือ socket ของแท็บนั้น</>}
        body={<><C>client</C> ที่ <C>handleConnection</C> ได้มา คือ socket ของแท็บที่เพิ่งต่อ — emit บนมันจึงถึงแท็บเดียว</>}
        visual={<OneLine focus="socket" />}
      />

      <Compare
        id="25-007"
        section={T1}
        phase="parts"
        title={<>socket.emit กับ client.emit</>}
        left={<>client ส่งขึ้นไป server (บท 23)</>}
        right={<>server ส่งลงมาแท็บ (บทนี้)</>}
        takeaway={<>รูปร่างเหมือนกัน: <C>.emit(ชื่อ event, data)</C> — กลับทิศ</>}
      />

      <Example
        id="25-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: echo ตอบกลับ</>}
        body={<>handler ของ <C>echo</C> ได้ client ของคนส่ง แล้วส่ง <C>echo:reply</C> กลับทางสายเดิม · ผลรันจริงบรรทัดล่าง</>}
        snippet="example"
        lines={[[14, 18]]}
        highlight={[[17, 17]]}
      />

      <Error
        id="25-009"
        section={T1}
        phase="watchout"
        title={<>ยังไม่มีสาย ก็ยังส่งไม่ได้</>}
        symptom={<>แท็บที่ยังไม่ต่อ ไม่มีอะไรมาถึง</>}
        cause={<>ยังไม่มีสาย — จึงยังไม่มี <C>client</C> ให้ส่ง</>}
        fix={<>ส่งใน <C>handleConnection</C> ตอนสายเปิด</>}
        visual={<OneLine mode="noLine" />}
      />

      <Steps
        id="25-010"
        section="Closing"
        title={<>ลงมือทำบท 25</>}
        items={[
          <>เปิด <C>lessons/25-client-emit/server.ts</C></>,
          <>ใต้ 👉 ใน <C>handleConnection</C> ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>client.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 25</C></>,
        ]}
      />

      <Output id="25-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="25-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="25-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>client.emit</C> ส่ง event ลงสายของแท็บเดียว ไม่ต้องรอให้ถาม</>,
          <>ท่าเดียวกันกับ <C>socket.emit</C> แต่กลับทิศ</>,
          <>บท 26: client ฟัง event ด้วย <C>socket.on</C></>,
        ]}
        visual={<OneLine />}
      />

      <Sources
        id="25-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO: Emitting events</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketemiteventname-args">Socket.IO: Server API — socket.emit</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
