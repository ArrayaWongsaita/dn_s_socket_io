import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AckTrip, Deadline, ReturnBox, TwoWays } from '../visuals/part-09';
import { listings, meta, outputs } from './part-09.data';

const T1 = 'ack: คำตอบของคำถามนั้น';
const T2 = 'Server ตอบด้วย return';
const T3 = 'Client ถามแล้วรอคำตอบ';
const T4 = 'รอได้ไม่เกินกี่ ms';

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="9-001" section="Opening" title={<>Acknowledgement</>} body={<>ถามแล้วได้คำตอบของคำถามนั้น</>} />
      <Objectives
        id="9-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>ตอบด้วย <C>return</C> ใน gateway</>,
          <>ข้อมูลผิดก็ตอบ <C>{'{ error }'}</C> ไม่เงียบ</>,
          <>ถามด้วย <C>emitWithAck</C> หรือ callback</>,
          <>ตั้งเวลารอด้วย <C>timeout</C> / <C>ackTimeout</C></>,
        ]}
      />

      <Topic id="9-003" section={T1} title={<>{T1}</>} body={<>คำตอบเดินกลับมาพร้อมเลขของคำถาม</>} visual={<AckTrip />} />
      <Explain
        id="9-004"
        section={T1}
        phase="know"
        title={<>2 + 3 ถามไป 5 ตอบกลับ</>}
        body={<>แท็บถาม <C>math:add</C> พร้อม <C>{'{ a: 2, b: 3 }'}</C> server ตอบ <C>{'{ sum: 5 }'}</C> กลับมาใน<B>คำถามเดิม</B> ไม่ต้องมี event ใหม่</>}
        visual={<AckTrip mode="trace" />}
      />
      <Compare
        id="9-005"
        section={T1}
        phase="know"
        title={<>บท 08 กับบทนี้</>}
        left={<><B>บท 08</B>: server emit event ใหม่กลับมา client ต้อง on รอชื่อนั้น</>}
        right={<><B>ack</B>: คำตอบติดมากับคำถาม ไม่ต้องตั้งชื่อ ไม่ต้อง on</>}
        takeaway={<>ถามแล้วอยากได้คำตอบ ใช้ ack</>}
        visual={<AckTrip mode="event" />}
      />
      <Explain
        id="9-006"
        section={T1}
        phase="parts"
        title={<>เลขของคำถาม: คำตอบไม่ปนกัน</>}
        body={<>Socket.IO ติด<B>เลข</B>ให้ทุกคำถามที่ขอ ack คำตอบกลับมาพร้อมเลขเดิม ไปหาคนถามคนเดียว</>}
        visual={<AckTrip mode="ids" />}
      />
      <Output
        id="9-007"
        section={T1}
        phase="example"
        title={<>ถามพร้อมกัน 3 ข้อ server ตอบสลับ</>}
        body={<>ผลจริงของ check ข้อ 2: server ตอบ 300 ก่อน แต่ add แต่ละตัวได้คำตอบของตัวเอง</>}
        snippet="concurrent"
      />

      <Topic id="9-008" section={T2} title={<>{T2}</>} body={<>return อะไร คนถามได้สิ่งนั้น</>} visual={<ReturnBox />} />
      <Explain
        id="9-009"
        section={T2}
        phase="know"
        title={<>Nest เอาค่าที่ return ไปตอบให้</>}
        body={<>handler ได้ 7 แล้ว return <C>{'{ result: 49 }'}</C> Nest ส่งค่านั้นกลับเป็น ack ให้คนถาม เหมือน return ของ controller REST</>}
        visual={<ReturnBox mode="trace" />}
      />
      <Explain
        id="9-010"
        section={T2}
        phase="parts"
        title={<>return object: ตอบเป็นก้อนข้อมูล</>}
        body={<>ตอบเป็น object ที่มีชื่อ field ชัด เช่น <C>{'{ result }'}</C> คนถามอ่านง่าย และเพิ่ม field ทีหลังได้</>}
        visual={<ReturnBox mode="value" />}
      />
      <Explain
        id="9-011"
        section={T2}
        phase="parts"
        title={<>ข้อมูลผิดก็ยังตอบ: {'{ error }'}</>}
        body={<>ได้ <C>'เจ็ด'</C> แทนตัวเลข อย่าเงียบ return <C>{'{ error }'}</C> บอกคนถามว่าผิดตรงไหน</>}
        visual={<ReturnBox mode="error" />}
      />
      <Anatomy
        id="9-012"
        section={T2}
        phase="parts"
        title={<>return reply: ค่าที่คืนคือ ack</>}
        body={<>ข้อ 1 อยู่ใน <C>add</C> (<C>server.ts:44–49</C>) — async ก็ return Promise ได้</>}
        pieces={[
          { text: 'return', n: 1 },
          { text: ' ' },
          { text: 'reply', n: 2 },
        ]}
        items={[
          <>ส่งค่ากลับเป็น ack</>,
          <>ค่าที่ส่งกลับ เช่น <C>{'{ sum }'}</C> หรือ <C>{'{ error }'}</C></>,
        ]}
      />
      <Anatomy
        id="9-013"
        section={T2}
        phase="parts"
        title={<>ฝั่ง server ดิบ: ack คือ callback</>}
        body={<>check ใช้ใน <C>tinyServer</C> (<C>check.test.ts:118–124</C>)</>}
        pieces={[
          { text: 'socket.on(' },
          { text: 'event', n: 1 },
          { text: ', (' },
          { text: 'data, ack', n: 2 },
          { text: ') => ' },
          { text: 'ack(reply)', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อ event ที่รับ</>,
          <>ข้อมูล กับ callback ของคำถามนั้น</>,
          <>เรียก callback = ส่ง ack กลับ</>,
        ]}
      />
      <Example
        id="9-014"
        section={T2}
        phase="example"
        title={<>math:square: ตัวอย่างใน server.ts</>}
        body={<>handler ตัวอย่างของบท กับคำตอบจริงที่ client ได้ทั้งสองแบบ</>}
        snippet="server"
        lines={[[35, 39]]}
        highlight={[[38, 38]]}
      />
      <Error
        id="9-015"
        section={T2}
        phase="watchout"
        title={<>ไม่ return: คนถามรอเก้อ</>}
        symptom={<>ถามแล้วไม่มีคำตอบกลับมา</>}
        cause={<>return <C>undefined</C> Nest ไม่ตอบอะไรเลย</>}
        fix={<>return ค่าทุกทาง รวม <C>{'{ error }'}</C></>}
        visual={<ReturnBox mode="nothing" />}
      />

      <Topic id="9-016" section={T3} title={<>{T3}</>} body={<>callback หรือ Promise</>} visual={<TwoWays />} />
      <Code
        id="9-017"
        section={T3}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>เก็บ <C>socket</C>, <C>a</C>, <C>b</C>, <C>answer</C> — ตัวอย่างใน <C>squareWithCallback</C>, ข้อ 2 ใน <C>add</C>, ข้อ 3 ใน <C>askWithTimeout</C></>}
        snippet="store"
        lines={[[21, 31]]}
      />
      <Explain
        id="9-018"
        section={T3}
        phase="know"
        title={<>รับคำตอบได้สองแบบ</>}
        body={<>ส่ง<B>ฟังก์ชัน</B>ไปให้เรียกตอนคำตอบมา หรือขอ <B>Promise</B> แล้ว <C>await</C> ได้คำตอบเดียวกัน</>}
        visual={<TwoWays mode="trace" />}
      />
      <Anatomy
        id="9-019"
        section={T3}
        phase="parts"
        title={<>callback: ฟังก์ชันตัวสุดท้ายของ emit</>}
        body={<>ใช้ใน action <C>squareWithCallback</C> บรรทัด 61</>}
        pieces={[
          { text: 'socket.emit(' },
          { text: 'event', n: 1 },
          { text: ', ' },
          { text: 'data', n: 2 },
          { text: ', ' },
          { text: 'onReply', n: 3 },
          { text: ')' },
        ]}
        items={[<>ชื่อ event เหมือนบท 07</>, <>ข้อมูลที่ส่งไป</>, <>ฟังก์ชันตัวสุดท้าย: ได้ ack แล้วถูกเรียก</>]}
      />
      <Anatomy
        id="9-020"
        section={T3}
        phase="parts"
        title={<>emitWithAck: ได้ Promise ของคำตอบ</>}
        body={<>ข้อ 2 อยู่ใน action <C>add</C> บรรทัด 74–76</>}
        pieces={[
          { text: 'await', n: 1 },
          { text: ' socket.' },
          { text: 'emitWithAck', n: 2 },
          { text: '(' },
          { text: 'event, data', n: 3 },
          { text: ')' },
        ]}
        items={[<>รอจนคำตอบมา (ใน async)</>, <>ส่งแล้วคืน Promise ของ ack</>, <>ชื่อ event และข้อมูล เหมือน emit</>]}
      />
      <Example
        id="9-021"
        section={T3}
        phase="example"
        title={<>squareWithCallback: ตัวอย่างใน client.ts</>}
        body={<>callback ตัวสุดท้ายได้ ack แล้ว set <C>answer</C>; Promise ที่ห่อไว้ให้หน้าเว็บ await ต่อ</>}
        snippet="squareWithCallback"
        lines={[[60, 65]]}
        highlight={[[61, 61]]}
      />
      <Error
        id="9-022"
        section={T3}
        phase="watchout"
        title={<>รอคำตอบด้วย socket.on</>}
        symptom={<>ถามแล้ว handler ของ on ไม่เคยทำงาน</>}
        cause={<>ack ไม่ใช่ event ใหม่ ไม่มีอะไรให้ on</>}
        fix={<>รับจาก callback หรือ <C>await</C></>}
        visual={<TwoWays mode="wrong" />}
      />

      <Topic id="9-023" section={T4} title={<>{T4}</>} body={<>ไม่ตอบในเวลา ก็เลิกรอ</>} visual={<Deadline />} />
      <Explain
        id="9-024"
        section={T4}
        phase="know"
        title={<>math:slow ตอบช้ากว่าที่รอได้</>}
        body={<>รอได้ 1 วินาที แต่ server ตอบหลัง 1.5 วินาที ถึงเส้นตาย Promise <B>reject</B> คำตอบที่มาทีหลังถูกทิ้ง</>}
        visual={<Deadline mode="trace" />}
      />
      <Code
        id="9-025"
        section={T4}
        phase="know"
        title={<>math:slow: async handler รอแล้วค่อย return</>}
        body={<>handler ที่ async ก็ได้ Nest รอ Promise ให้เสร็จก่อนส่ง ack — ใช้ใน <C>slowAdd</C> (<C>server.ts:52–57</C>)</>}
        snippet="server"
        lines={[[52, 57]]}
        highlight={[[55, 55]]}
      />
      <Anatomy
        id="9-026"
        section={T4}
        phase="parts"
        title={<>socket.timeout(ms): เวลารอของคำถามนี้</>}
        body={<>ข้อ 3 อยู่ใน action <C>askWithTimeout</C> บรรทัด 88–90</>}
        pieces={[
          { text: 'socket.timeout(' },
          { text: 'ms', n: 1 },
          { text: ').emitWithAck(' },
          { text: 'event, data', n: 2 },
          { text: ')' },
        ]}
        items={[<>เวลารอของ emit นี้ (ms)</>, <>event กับ data ที่จะส่ง</>]}
      />
      <Explain
        id="9-027"
        section={T4}
        phase="parts"
        title={<>หมดเวลา = reject: ต้อง catch</>}
        body={<>เกินเวลา Promise reject ด้วย <C>operation has timed out</C> จับด้วย try/catch แล้วทำต่อ เช่น บอกผู้ใช้</>}
        visual={<Deadline mode="catch" />}
      />
      <Anatomy
        id="9-028"
        section={T4}
        phase="parts"
        title={<>ackTimeout: เวลารอของทุก emit</>}
        body={<>check ใช้ใน ackTimeout (<C>check.test.ts:77–79</C>) กับ <C>math:slow</C></>}
        pieces={[
          { text: 'io(' },
          { text: 'url', n: 1 },
          { text: ', { ' },
          { text: 'ackTimeout: ms', n: 2 },
          { text: ' })' },
        ]}
        items={[<>ที่อยู่ server</>, <>เวลารอ ack ของทุก emit</>]}
      />
      <Example
        id="9-029"
        section={T4}
        phase="example"
        title={<>ackTimeout 300 ms: ตอบไม่ทันก็ reject</>}
        body={<>ตั้งตอนสร้าง socket แล้วถาม <C>math:slow</C> ที่ตอบหลัง 1500 ms</>}
        snippet="ackTimeout"
        lines={[[77, 79], [83, 83]]}
        highlight={[[78, 78]]}
      />
      <Output
        id="9-030"
        section={T4}
        phase="example"
        title={<>ผลรันจริง: รอ 200 ms ไม่ทัน รอ 3000 ms ทัน</>}
        body={<>check ข้อ 3 ใช้ server จิ๋วที่ตอบหลัง 600 ms</>}
        snippet="slowRun"
      />
      <Error
        id="9-031"
        section={T4}
        phase="watchout"
        title={<>ตั้งเวลาแต่ลืม catch</>}
        symptom={<>หมดเวลาแล้ว error หลุดออกไป หน้าไม่ทำต่อ</>}
        cause={<>reject ไม่มีใครจับ</>}
        fix={<>ครอบด้วย try/catch</>}
        visual={<Deadline mode="uncaught" />}
      />

      <Steps
        id="9-032"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · <C>@SubscribeMessage</C> + <C>return</C> (สไลด์ 12, 14)</>,
          <>ข้อ 2 · <C>emitWithAck</C> (สไลด์ 20)</>,
          <>ข้อ 3 · <C>socket.timeout</C> + catch (สไลด์ 26, 27)</>,
        ]}
      />
      <Steps
        id="9-033"
        section="Closing"
        title={<>ลงมือทำบท 09</>}
        items={[
          <>เปิด <C>lessons/09-acknowledgement/</C></>,
          <><C>server.ts</C> ข้อ 1 · <C>client.ts</C> ข้อ 2–3</>,
          <>ใต้ 👉 ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 09</C></>,
          <><C>pnpm dev</C> เปิดสองแท็บ</>,
        ]}
      />
      <Output id="9-034" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<>ผลรันจริงบน branch main ไม่นับว่าผิด</>} snippet="runMain" />
      <Output id="9-035" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />
      <Summary
        id="9-036"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>ack = คำตอบของคำถามนั้น</>,
          <>gateway return ค่า หรือ <C>{'{ error }'}</C></>,
          <>client ใช้ callback หรือ <C>emitWithAck</C></>,
          <>ตั้ง <C>timeout</C> แล้ว catch</>,
          <>บท 10: ตรวจข้อมูลด้วย DTO</>,
        ]}
        visual={<AckTrip mode="next" />}
      />
      <Sources
        id="9-037"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO: Acknowledgements</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#with-timeout">Socket.IO: With timeout</A>,
          <A href="https://socket.io/docs/v4/client-options/#acktimeout">Socket.IO: Client option ackTimeout</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
