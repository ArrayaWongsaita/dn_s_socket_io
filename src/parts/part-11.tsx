import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { EventRoute, NameMiss } from '../visuals/part-11';
import { listings, meta, outputs } from './part-11.data';

const T1 = '@SubscribeMessage: รับ event ตามชื่อ';

export default function Part11() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="11-001"
        section="Opening"
        title={<>@Subscribe<wbr />Message: รับ event ตามชื่อ</>}
        body={<>client ส่งชื่อ event มา · server เรียก method ที่ติดชื่อนั้น</>}
      />

      <Objectives
        id="11-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>อธิบายได้ว่า <C>@SubscribeMessage</C> จับคู่ชื่อ event กับ method</>,
          <>เขียน method ที่ <C>return</C> คำตอบกลับไปได้</>,
          <>ระวังชื่อ event สะกดไม่ตรง แล้วไม่มีใครตอบ</>,
        ]}
      />

      <Topic id="11-003" section={T1} title={<>@Subscribe<wbr />Message: รับ event ตามชื่อ</>} body={<>ชื่อ event คือที่อยู่ของ method ที่จะรับมัน</>} visual={<EventRoute />} />

      <Explain
        id="11-004"
        section={T1}
        phase="know"
        title={<>ชื่อ event ไปเรียก method ที่ชื่อตรงกัน</>}
        body={<>client ส่ง event ชื่อ <C>hello</C> มา server หา method ที่ประกาศรับชื่อนี้ไว้ แล้วเรียก method นั้นให้</>}
        visual={<EventRoute focus="name" />}
      />

      <Anatomy
        id="11-005"
        section={T1}
        phase="parts"
        title={<>สองส่วนของ @SubscribeMessage</>}
        body={<>เปลี่ยน <C>eventName</C> เป็นชื่อที่จะรับ</>}
        pieces={[
          { text: '@SubscribeMessage', n: 1 },
          { text: '(' },
          { text: "'eventName'", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>decorator บอก Nest ว่า method นี้รับ event</>,
          <>ชื่อ event ต้องตรงกับที่ client ส่งทุกตัวอักษร</>,
        ]}
      />

      <Explain
        id="11-006"
        section={T1}
        phase="parts"
        title={<>return: ค่าที่คืนคือคำตอบ</>}
        body={<>method แค่ <C>return</C> ค่า Nest ส่งค่านั้นกลับเป็นคำตอบ (ack) ให้ client — บท 27 อธิบาย ack ลึกกว่านี้</>}
        visual={<EventRoute focus="reply" />}
      />

      <Example
        id="11-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: hello</>}
        body={<>client ส่ง <C>hello</C> มา method ที่ติดชื่อนี้ทำงาน ค่าที่ <C>return</C> คือคำตอบ</>}
        snippet="example"
        lines={[[14, 17]]}
        highlight={[[14, 14]]}
        notice={<>check ส่ง event ให้เองด้วย <C>emitWithAck</C> — บท 28 อธิบาย</>}
      />

      <Error
        id="11-008"
        section={T1}
        phase="watchout"
        title={<>สะกดชื่อ event ไม่ตรง ไม่มีใครรับ</>}
        symptom={<>ส่งแล้วไม่มีอะไรตอบกลับ รอจนหมดเวลา</>}
        cause={<>ชื่อที่ client ส่ง ไม่ตรงกับ decorator</>}
        fix={<>แก้ให้ตรงกันทุกตัวอักษร</>}
        visual={<NameMiss />}
      />

      <Steps
        id="11-009"
        section="Closing"
        title={<>ลงมือทำบท 11</>}
        items={[
          <>เปิด <C>lessons/11-subscribe-message/server.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วทำข้อ 1</>,
          <><C>@WebSocketGateway</C> กับ namespace ให้มาแล้ว</>,
          <>รัน <C>pnpm chapter 11</C></>,
        ]}
      />

      <Output id="11-010" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="11-011" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="11-012"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <><C>@SubscribeMessage</C> รับ event ตามชื่อ</>,
          <>ค่าที่ <C>return</C> คือคำตอบ (ack)</>,
          <>ชื่อต้องตรงทุกตัวอักษร</>,
          <>บท 12: ต่อเข้า namespace ด้วย <C>io()</C></>,
        ]}
        visual={<EventRoute />}
      />

      <Sources
        id="11-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS: Gateways</A>,
          <A href="https://socket.io/docs/v4/emitting-events/#acknowledgements">Socket.IO: Acknowledgements</A>,
        ]}
      />
    </Deck>
  );
}
