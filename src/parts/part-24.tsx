import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { MessageInto } from '../visuals/part-24';
import { listings, meta, outputs } from './part-24.data';

const T1 = '@MessageBody: ข้อมูลที่ client ส่งมา';

export default function Part24() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="24-001"
        section="Opening"
        title={<>@MessageBody: ดึงข้อมูลที่ client ส่งมา</>}
        body={<>server แกะข้อความที่ client ส่งมา แล้วเอาไปใช้ต่อใน handler</>}
      />

      <Objectives
        id="24-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าข้อความที่มาถึงมีสองส่วน: ชื่อ event กับข้อมูล</>,
          <>ติด <C>@MessageBody()</C> หน้า parameter</>,
          <>ไม่ติดแล้วได้ socket ไม่ใช่ข้อมูล</>,
        ]}
      />

      <Topic id="24-003" section={T1} title={<>{T1}</>} body={<>ชื่อ event เลือก method · ข้อมูลเข้าพารามิเตอร์เมื่อมี decorator</>} visual={<MessageInto />} />

      <Explain
        id="24-004"
        section={T1}
        phase="know"
        title={<>ข้อความที่ client ส่งมามีสองส่วน</>}
        body={<>ส่วนแรกคือชื่อ event ที่ใช้เลือก method (บท 11) ส่วนที่สองคือข้อมูลที่แนบมา — handler อยากได้ตัวนี้</>}
        visual={<MessageInto focus="message" />}
      />

      <Explain
        id="24-005"
        section={T1}
        phase="know"
        title={<>Nest ไม่รู้ว่า parameter ควรได้อะไร</>}
        body={<><C>@MessageBody()</C> คือคำสั่งที่บอกว่า “เอาข้อมูลที่ client ส่งมาใส่ตัวนี้” ไม่ใช่ socket ของคนส่ง</>}
        visual={<MessageInto focus="param" />}
      />

      <Anatomy
        id="24-006"
        section={T1}
        phase="parts"
        title={<>ส่วนประกอบของ @MessageBody</>}
        pieces={[
          { text: '@MessageBody()', n: 1 },
          { text: ' ' },
          { text: 'text', n: 2 },
          { text: ': string', n: 3 },
        ]}
        items={[
          <>บอก Nest ว่า parameter นี้รับข้อมูลจาก client</>,
          <>ชื่อ parameter ที่ handler ใช้ต่อ ตั้งอะไรก็ได้</>,
          <>ชนิดของข้อมูล ให้ตรงกับที่ส่งมา</>,
        ]}
      />

      <Example
        id="24-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: preview</>}
        body={<>handler รับข้อมูลที่ client ส่งมาแล้วส่งกลับ ผลรันจริงบรรทัดล่างคือข้อความที่ได้</>}
        notice={<>check ส่ง event นี้ให้เอง (emitWithAck, บท 28)</>}
        snippet="example"
        lines={[[14, 18]]}
        highlight={[[16, 16]]}
      />

      <Error
        id="24-008"
        section={T1}
        phase="watchout"
        title={<>ไม่ติด decorator: parameter ได้ socket</>}
        symptom={<>note ที่เก็บได้กลายเป็น (ไม่ใช่ข้อความ)</>}
        cause={<>Nest ใส่ socket ของคนส่ง เป็นค่าแรก</>}
        fix={<>ติด <C>@MessageBody()</C> หน้า parameter</>}
        visual={<MessageInto mode="socket" />}
      />

      <Steps
        id="24-009"
        section="Closing"
        title={<>ลงมือทำบท 24</>}
        items={[
          <>เปิด <C>lessons/24-message-body/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <>ตัวอย่างกับ <C>client.ts</C> ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 24</C></>,
          <><C>pnpm dev</C> เปิดหน้าบท 24</>,
        ]}
      />

      <Output id="24-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="24-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="24-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>@MessageBody()</C> พาข้อมูลเข้าพารามิเตอร์ของ handler</>,
          <>ไม่ติด = ได้ socket ไม่ใช่ข้อมูล</>,
          <>บท 25: server ส่ง event หา client (<C>client.emit</C>)</>,
        ]}
        visual={<MessageInto />}
      />

      <Sources
        id="24-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO: Emitting events</A>,
        ]}
      />
    </Deck>
  );
}
