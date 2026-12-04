import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { SocketList } from '../visuals/part-16';
import { listings, meta, outputs } from './part-16.data';

const T1 = 'handleDisconnect: server รู้ว่าใครออก';

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="16-001"
        section="Opening"
        title={<>server รู้ว่าใครออก</>}
        body={<>จบบทนี้: เอาสายที่หลุดออกจากรายชื่อของ server และบอกจำนวนสายที่ยังต่ออยู่ได้ถูกต้อง</>}
      />

      <Explain
        id="16-002"
        section="Opening"
        title={<>บท 15 จบที่รายชื่อสองสาย</>}
        body={<>สองแท็บต่ออยู่ gateway เก็บ <C>client.id</C> ทั้งสองไว้ และ <C>who</C> (ตัวนับ) ตอบ 2 บทนี้เริ่มจากภาพนี้</>}
        visual={<SocketList step="known" />}
      />

      <Explain
        id="16-003"
        section={T1}
        phase="know"
        title={<>ปิดแท็บ สายก็จบ</>}
        body={<>ปิดแท็บหรือเน็ตหลุด สายก็ขาดเหมือนวางสายโทรศัพท์ ไม่มีข้อความบอกลา Nest จึงเรียก <C>handleDisconnect</C> พร้อม socket ของสายนั้น</>}
        visual={<SocketList step="leave" />}
      />

      <Explain
        id="16-004"
        section={T1}
        phase="know"
        title={<>รายชื่อไม่ลบเอง</>}
        body={<>ถ้า <C>handleDisconnect</C> ไม่ทำอะไร รหัสของสายที่ออกจะค้าง <C>who</C> จึงยังได้ 2 ทั้งที่เหลือสายเดียว</>}
        visual={<SocketList step="stale" />}
      />

      <Explain
        id="16-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ handleDisconnect</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วน: ชื่อเมธอด, สายที่เพิ่งออก และ interface ที่ประกาศ</>}
        visual={<SocketList step="numbered" />}
      />

      <Anatomy
        id="16-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 handleDisconnect: ชื่อที่ Nest เรียก</>}
        pieces={[
          { text: 'handleDisconnect', n: 1 },
          { text: '(' },
          { text: 'client', n: 2 },
          { text: ': Socket' },
          { text: '): void' },
        ]}
        items={[
          <>ชื่อเมธอดที่ Nest เรียกเองตอนสายหลุด</>,
          <>socket ของสายที่เพิ่งออก</>,
        ]}
        notice={<>Nest ดูชื่อเมธอด ไม่ได้ดู interface</>}
      />

      <Explain
        id="16-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 client: สายที่เพิ่งออก</>}
        body={<><C>client</C> คือ socket เดียวกับตอนต่อ จึงมี id เดิมที่เก็บไว้ ใช้ id นี้บอกว่าสายไหนออก</>}
        visual={<SocketList step="id" highlight="id" />}
      />

      <Anatomy
        id="16-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 OnGatewayDisconnect: คู่กับ handleDisconnect</>}
        body={<>คลาสเดียวประกาศได้ทั้งสอง</>}
        pieces={[
          { text: 'implements ' },
          { text: 'OnGatewayConnection', n: 1 },
          { text: ', ' },
          { text: 'OnGatewayDisconnect', n: 2 },
        ]}
        items={[
          <>interface ของตอนต่อ (บท 15)</>,
          <>interface ของตอนออก — TypeScript ตรวจเมธอด</>,
        ]}
      />

      <Example
        id="16-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: พิมพ์ id ของสายที่ออก</>}
        body={<>gateway ตัวอย่างใน <C>server.ts</C> พอสายหลุดพิมพ์ <C>client.id</C> ออกมา เทสต์มีสองสาย จึงได้สองบรรทัด</>}
        snippet="example"
        lines={[[19, 22]]}
        highlight={[[21, 21]]}
      />

      <Explain
        id="16-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนสายหลุด</>}
        body={<>สองสไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="16-011"
        section={T1}
        phase="watchout"
        title={<>ลบทั้งรายชื่อ</>}
        symptom={<>who เหลือ 0 ทั้งที่แท็บ A ยังต่อ</>}
        cause={<>ต่างจากโทรศัพท์แค่จำนวนสาย: เบราว์เซอร์เดียวมีหลายสาย ลบทั้งชุดจึงผิด</>}
        fix={<>เอาออกเฉพาะ id ของสายที่หลุด</>}
        visual={<SocketList step="leave" wrong="all" />}
      />

      <Error
        id="16-012"
        section={T1}
        phase="watchout"
        title={<>รอข้อความบอกลา</>}
        symptom={<>ปิดแท็บแล้ว who ยังได้ 2</>}
        cause={<>แท็บที่ปิดไม่ส่งข้อความมา การหลุดจึงไม่ใช่ข้อความที่รอรับ</>}
        fix={<>ทำใน handleDisconnect ตอนสายจบ</>}
        visual={<SocketList step="leave" wrong="bye" />}
      />

      <Summary
        id="16-013"
        section="Closing"
        title={<>ทำได้แล้ว</>}
        items={[
          <><C>handleDisconnect</C> ถูกเรียกเมื่อสายหลุด และได้ <C>client.id</C> ของสายนั้น</>,
          <>รายชื่อต้องเอาสายที่ออกออก ไม่งั้น <C>who</C> นับเกิน</>,
        ]}
        visual={<SocketList step="fixed" />}
      />

      <Summary
        id="16-014"
        section="Closing"
        title={<>บทถัดไป</>}
        items={[
          <>บท 17: client เห็นว่าสายหลุดเพราะอะไร</>,
          <>แบบฝึก: <C>lessons/16-handle-disconnect</C></>,
        ]}
        visual={<SocketList step="fixed" highlight="client" />}
      />

      <Sources
        id="16-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways — Lifecycle hooks</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO Documentation: The Socket instance (server-side)</A>,
        ]}
      />
    </Deck>
  );
}
