import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { EventLine } from '../visuals/part-11';
import { listings, meta, outputs } from './part-11.data';

const T1 = '@SubscribeMessage: รับ event ตามชื่อ';

export default function Part11() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="11-001"
        section="Opening"
        title={<span style={{ fontSize: '0.8em' }}>รับ event ด้วย <C>@SubscribeMessage</C></span>}
        body={<>จบบทนี้: เขียน method ใน gateway ที่รับ event ตามชื่อ และ <C>return</C> คำตอบกลับไปให้ client</>}
      />

      <Explain
        id="11-002"
        section="Opening"
        title={<>gateway ที่ต่อติดแล้วแต่ยังเงียบ</>}
        body={<>บท 10 ให้ gateway ที่มี <C>namespace</C> และอยู่ใน <C>providers</C> client ที่บทให้มาต่อเข้าได้แล้ว แต่ยังไม่มี method รับ event</>}
        visual={<EventLine step="empty" />}
      />

      <Explain
        id="11-003"
        section={T1}
        phase="know"
        title={<>สายเดียวมีหลายชื่อ แต่ละชื่อมี method ของมัน</>}
        body={<><C>@SubscribeMessage('hello')</C> บอกว่า method นี้รับ event ชื่อ <C>hello</C> พอ client ส่งมา Nest จึงเรียก method นั้นให้</>}
        visual={<EventLine step="trace" />}
      />

      <Explain
        id="11-004"
        section={T1}
        phase="know"
        title={<>event หนึ่งครั้ง ได้คำตอบกลับมา</>}
        body={<>พอ method ทำงานจบ Nest ส่งคำตอบกลับไปให้ client ที่ขอคำตอบไว้ ทางสายเดิม</>}
        visual={<EventLine step="trace" highlight="answer" />}
      />

      <Explain
        id="11-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของการรับ event และตอบกลับ</>}
        body={<>2 สไลด์ต่อไป: ชื่อ event ใน decorator แล้วค่าที่ <C>return</C> กลับไป</>}
        visual={<EventLine step="numbered" />}
      />

      <Anatomy
        id="11-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>@SubscribeMessage</C>: ประกาศชื่อ event</>}
        body={<>ชื่อ method ไม่สำคัญ</>}
        pieces={[
          { text: '@SubscribeMessage', n: 1 },
          { text: '(' },
          { text: "'eventName'", n: 2 },
          { text: ')' },
        ]}
        items={[
          <>บอก Nest ว่า method นี้รับ event ชื่อนี้</>,
          <>ต้องตรงกับที่ client ส่งทุกตัวอักษร</>,
        ]}
      />

      <Explain
        id="11-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 <C>return</C>: ค่าที่คืนคือคำตอบ</>}
        body={<>ค่าที่ method <C>return</C> คือคำตอบที่ Nest ส่งกลับไปให้ client ที่ขอคำตอบไว้ ทางสายเดิม</>}
        visual={<EventLine step="trace" highlight="return" />}
      />

      <Example
        id="11-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: hello ตอบคำทักทาย</>}
        body={<>client ส่ง <C>hello</C> มา method <C>hello()</C> ทำงาน แล้ว <C>return</C> คำทักทายกลับไป ผลรันจริงพิมพ์คำตอบที่ได้</>}
        snippet="example"
        lines={[[14, 17]]}
      />

      <Explain
        id="11-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ครั้งที่ส่งแล้วเงียบ</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้ ทั้งคู่ไม่มี error ขึ้น แค่ไม่มีคำตอบกลับมา</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="11-010"
        section={T1}
        phase="watchout"
        title={<>ชื่อ event ไม่ตรง ไม่มีใครรับ</>}
        symptom={<>ส่ง <C>'helo'</C> แล้วเงียบจนหมดเวลา</>}
        cause={<>ชื่อใน decorator คือ <C>'hello'</C> ไม่ตรงกันจึงไม่มี method รับ</>}
        fix={<>แก้ให้ตรงกันทุกตัวอักษร</>}
        visual={<EventLine step="trace" wrong="name" />}
      />

      <Error
        id="11-011"
        section={T1}
        phase="watchout"
        title={<>ไม่ได้ <C>return</C> จึงไม่มีคำตอบ</>}
        symptom={<>method ทำงานแล้ว แต่ client ยังเงียบ</>}
        cause={<>คิดว่าต้องส่งเอง ทั้งที่ Nest ส่งค่าที่ <C>return</C> ให้ client ที่รอคำตอบ</>}
        fix={<><C>return</C> ค่าที่ต้องการตอบ</>}
        visual={<EventLine step="trace" wrong="noReturn" />}
      />

      <Summary
        id="11-012"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>@SubscribeMessage</C> รับ event ตามชื่อ</>,
          <>ค่าที่ <C>return</C> คือคำตอบ</>,
          <>บท 12: <C>io()</C>: ต่อเข้า namespace</>,
          <>แบบฝึก: <C>lessons/11-subscribe-message</C></>,
        ]}
        visual={<EventLine step="trace" />}
      />

      <Sources
        id="11-013"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events (Acknowledgements)</A>,
        ]}
      />
    </Deck>
  );
}
