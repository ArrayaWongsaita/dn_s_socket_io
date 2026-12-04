import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { GatewayDoor } from '../visuals/part-15';
import { listings, meta, outputs } from './part-15.data';

const T1 = 'handleConnection: server รู้ว่าใครเข้า';

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="15-001"
        section="Opening"
        title={<>server รู้ว่าใครเข้า</>}
        body={<>จบบทนี้: บอกได้ว่า Nest เรียก <C>handleConnection</C> เมื่อมีสายต่อเข้า และเก็บ id ของแต่ละสายไว้ให้ gateway นับได้</>}
      />

      <Explain
        id="15-002"
        section="Opening"
        title={<>browser รู้แล้ว gateway ยังไม่ทำอะไร</>}
        body={<>browser มี <C>socket.id</C> (บท 13) เห็นสายเป็น <C>polling</C> → <C>websocket</C> (บท 14) แต่ <C>gateway</C> ยังไม่ได้ทำอะไรตอนสายเข้า</>}
        visual={<GatewayDoor step="known" />}
      />

      <Explain
        id="15-003"
        section={T1}
        phase="know"
        title={<>ทุกสายที่ต่อเข้ามา ผ่าน handleConnection</>}
        body={<>พอ <C>socket</C> ต่อเข้า <C>gateway</C> ที่มี <C>handleConnection</C> Nest เรียก method นี้ให้ทุกครั้ง พร้อมส่ง socket ของสายนั้นมา</>}
        visual={<GatewayDoor step="arrive" />}
      />

      <Explain
        id="15-004"
        section={T1}
        phase="know"
        title={<>แต่ละสายได้ id ของตัวเอง</>}
        body={<>เปิดแท็บที่สองก็เป็นสายใหม่ ผ่าน <C>handleConnection</C> เดิม แต่ได้ id อีกตัว <C>gateway</C> จึงแยกสองสายออกจากกันได้</>}
        visual={<GatewayDoor step="all" />}
      />

      <Explain
        id="15-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ handleConnection</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>class</C>, <C>method</C>, <C>client.id</C> และ <C>ids</C> กับ <C>who</C></>}
        visual={<GatewayDoor step="numbered" />}
      />

      <Anatomy
        id="15-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 class ประกาศว่ามี handleConnection</>}
        pieces={[
          { text: 'class ' },
          { text: 'Lesson15Gateway', n: 1 },
          { text: ' implements ' },
          { text: 'OnGatewayConnection', n: 2 },
          { text: ' {' },
        ]}
        items={[
          <>class ของ gateway บทนี้</>,
          <>interface ที่บอก TypeScript ว่ามี method นี้</>,
        ]}
        notice={<>ไม่ใส่ก็ได้; Nest เรียกตามชื่อ method</>}
      />

      <Anatomy
        id="15-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 handleConnection: method ที่ Nest เรียก</>}
        pieces={[
          { text: 'handleConnection', n: 1 },
          { text: '(' },
          { text: 'client', n: 2 },
          { text: ': Socket', n: 3 },
          { text: '): void {' },
        ]}
        items={[
          <>method ที่ Nest เรียกทุกครั้ง (ไม่ใช่ event)</>,
          <>socket ของสายนั้น (ฝั่ง server)</>,
          <>ชนิด <C>Socket</C> จาก <C>socket.io</C></>,
        ]}
      />

      <Explain
        id="15-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 client.id: รหัสของสาย</>}
        body={<><C>client</C> คือ socket ฝั่ง server ของสายที่เพิ่งเข้า; <C>client.id</C> คือ id ของสายนั้น ค่าเดียวกับ <C>socket.id</C> ในบท 13</>}
        visual={<GatewayDoor step="all" highlight="id" />}
      />

      <Explain
        id="15-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 ids กับ who: gateway จำและนับ</>}
        body={<><C>gateway</C> ตัวเดียว: <C>ids</C> เป็น <C>{'Set<string>'}</C> เก็บ id; <C>who</C> เป็น <C>@SubscribeMessage</C> คืน <C>ids.size</C> (ให้มาแล้ว)</>}
        visual={<GatewayDoor step="all" highlight="list" />}
      />

      <Example
        id="15-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: พิมพ์ client.id</>}
        body={<>ทุกครั้งที่มีสายต่อ ตัวอย่างนี้พิมพ์ id ของสายนั้น · ถาม event <C>who</C> ในผลรันเดียวกันได้ 0 เพราะ <C>ids</C> ยังว่าง (ข้อ 1 ยังไม่ทำ)</>}
        snippet="example"
        lines={[[17, 19]]}
        highlight={[[18, 18]]}
      />

      <Explain
        id="15-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่โค้ดไม่พัง</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="15-012"
        section={T1}
        phase="watchout"
        title={<>handleConnection ถูกเรียกครั้งเดียว</>}
        symptom={<>เปิดแท็บที่สองแล้วพิมพ์ id แค่ตัวเดียว</>}
        cause={<>คิดว่า method นี้ทำงานครั้งเดียว</>}
        fix={<>Nest เรียกทุกครั้งที่มีสายเข้า</>}
        visual={<GatewayDoor step="all" wrong="once" />}
      />

      <Error
        id="15-013"
        section={T1}
        phase="watchout"
        title={<>client.id คือ id ของคน</>}
        symptom={<>เก็บ id ไว้แทนชื่อผู้ใช้ พอต่อใหม่ id เปลี่ยน</>}
        cause={<>id เป็นของสาย ไม่ใช่ของคน</>}
        fix={<>ใช้ id กับสายนี้เท่านั้น</>}
        visual={<GatewayDoor step="reconnect" wrong="user" />}
      />

      <Summary
        id="15-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>handleConnection รับทุกสาย</>,
          <><C>client.id</C> เป็นของสาย</>,
          <><C>ids</C> + <C>who</C> นับสายที่เข้ามา</>,
          <>บท 16: server รู้ว่าใครออก</>,
          <>แบบฝึก: <C>lessons/15-handle-connection</C></>,
        ]}
        visual={<GatewayDoor step="all" />}
      />

      <Sources
        id="15-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways (Lifecycle hooks)</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO Documentation: The Socket instance (server-side)</A>,
        ]}
      />
    </Deck>
  );
}
