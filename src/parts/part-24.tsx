import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { EventBody } from '../visuals/part-24';
import { listings, meta, outputs } from './part-24.data';

const T1 = '@MessageBody: ข้อมูลที่ client ส่งมา';

export default function Part24() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="24-001"
        section="Opening"
        title={<>server แกะข้อมูลด้วย <C>@MessageBody</C></>}
        body={<>จบบทนี้: บอกว่าข้อมูลที่ client ส่งมาลง parameter ตัวไหน และเขียน <C>@MessageBody()</C> ใน method ได้</>}
      />

      <Explain
        id="24-002"
        section="Opening"
        title={<>บท 23: ส่ง event พร้อมข้อมูลมาแล้ว</>}
        body={<><C>socket.emit('note:send', text)</C> ส่งทั้งชื่อ event และข้อความ; ข้อมูลถึง gateway แต่ยังไม่รู้ว่า method รับ parameter ไหน</>}
        visual={<EventBody step="known" />}
      />

      <Explain
        id="24-003"
        section={T1}
        phase="know"
        title={<>ข้อมูลที่มากับ event ลง parameter ไหน</>}
        body={<>ชื่อ event เลือก method (บท 11); ข้อมูลที่แนบมาคือสิ่งที่ method อยากได้ <C>@MessageBody()</C> บอกว่าลง parameter ตัวนี้</>}
        visual={<EventBody step="trace" />}
      />

      <Explain
        id="24-004"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 2 ส่วนของ <C>@MessageBody()</C></>}
        body={<>2 สไลด์ต่อไป: รูปแบบที่เขียน แล้วค่าที่ parameter ได้รับ</>}
        visual={<EventBody step="numbered" />}
      />

      <Anatomy
        id="24-005"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 รูปแบบ: <C>@MessageBody()</C> หน้า parameter</>}
        pieces={[
          { text: '@MessageBody()', n: 1 },
          { text: ' ' },
          { text: '<name>', n: 2 },
          { text: ': <type>', n: 3 },
        ]}
        items={[
          <>จาก <C>@nestjs/websockets</C>; รับข้อมูล</>,
          <>ชื่อตั้งเองได้ ไม่ต้องตรงกับ client</>,
          <><C>{'<type>'}</C> บอกชนิดของข้อมูล เช่น <C>string</C></>,
        ]}
      />

      <Explain
        id="24-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ค่าที่ได้: ข้อมูลที่ส่งมาตรงๆ</>}
        body={<>เมื่อติด <C>@MessageBody()</C> ค่าใน parameter คือข้อมูลที่ client ส่งมา; ชนิดที่ประกาศไม่ได้แปลงค่าให้</>}
        visual={<EventBody step="trace" highlight="param" />}
      />

      <Example
        id="24-007"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: preview</>}
        body={<>client ส่ง <C>note:preview</C> มา; <C>preview</C> อ่านข้อมูลด้วย <C>@MessageBody()</C> แล้ว <C>return</C> กลับ; ผลรันจริงพิมพ์ข้อความที่ได้</>}
        snippet="example"
        lines={[[14, 18]]}
        highlight={[[16, 16]]}
      />

      <Explain
        id="24-008"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: ข้อผิดพลาดที่เงียบ</>}
        body={<>1 สไลด์ถัดไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้; โค้ดไม่พัง แต่ค่าที่ได้ไม่ใช่ข้อความ</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="24-009"
        section={T1}
        phase="watchout"
        title={<>ไม่ติด <C>@MessageBody()</C>: parameter ได้ socket</>}
        symptom={<><C>text</C> ใน <C>preview</C> เป็น socket</>}
        cause={<>Nest ใส่ socket เป็น parameter แรก</>}
        fix={<><C>@MessageBody() {'<name>'}: {'<type>'}</C> หน้า parameter</>}
        visual={<EventBody step="trace" wrong="noBody" />}
      />

      <Summary
        id="24-010"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>@MessageBody()</C> พาข้อมูลเข้า parameter</>,
          <>ไม่ติด = ได้ socket</>,
          <>บท 25: server ส่ง event หา client</>,
          <>แบบฝึก: <C>lessons/24-message-body</C></>,
        ]}
        visual={<EventBody step="trace" />}
      />

      <Sources
        id="24-011"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
          <A href="https://socket.io/docs/v4/emitting-events/">Socket.IO Documentation: Emitting events</A>,
        ]}
      />
    </Deck>
  );
}
