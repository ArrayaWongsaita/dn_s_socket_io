import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { ShoutNotice } from '../visuals/part-35';
import { listings, meta, outputs } from './part-35.data';

const TOPIC = 'broadcast: ทุกคนยกเว้นฉัน';

export default function Part35() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="35-001"
        section="Opening"
        title={<>ทุกคนยกเว้นฉัน</>}
        body={<>จบบทนี้: ส่ง event ให้ทุกแท็บใน namespace ยกเว้นแท็บที่ส่งเข้ามา</>}
      />

      <Explain
        id="35-002"
        section="Opening"
        title={<>บทที่แล้ว: ส่งถึงทุกแท็บ</>}
        body={<><C>this.server.emit</C> ในบท 34 ส่ง event ให้ทุก socket ใน namespace รวมแท็บที่ส่งด้วย</>}
        visual={<ShoutNotice step="known" />}
      />

      <Explain
        id="35-003"
        section={TOPIC}
        phase="know"
        title={<>แท็บ B ได้แจ้งเตือน แท็บ A ไม่ได้</>}
        body={<>server ส่ง <C>shout:notice</C> ให้ทุกแท็บใน namespace ยกเว้นแท็บของคนส่ง ที่รู้อยู่แล้วว่าตัวเองส่ง เรียกว่า <B>broadcast</B></>}
        visual={<ShoutNotice step="trace" />}
      />

      <Explain
        id="35-004"
        section={TOPIC}
        phase="know"
        title={<>ยกเว้นสาย ไม่ใช่ยกเว้นคน</>}
        body={<>แท็บ A2 ของคนเดียวกันเป็นอีก socket จึงได้แจ้งเตือนด้วย เปิดแท็บเดียวจึงไม่เห็นอะไรเกิดขึ้น</>}
        visual={<ShoutNotice step="other" />}
      />

      <Explain
        id="35-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 4 สไลด์ของ <C>client.broadcast.emit</C></>}
        body={<>สไลด์แรกดูรูปร่างทั้งคำสั่ง 3 สไลด์ที่เหลือดูทีละส่วนตามเลขในภาพ: socket, การยกเว้น, การส่ง</>}
        visual={<ShoutNotice step="other" numbered />}
      />

      <Anatomy
        id="35-006"
        section={TOPIC}
        phase="parts"
        title={<>รูปร่างของคำสั่ง</>}
        pieces={[{ text: 'client', n: 1 }, { text: '.broadcast', n: 2 }, { text: ".emit('<event>', data)", n: 3 }]}
        items={[
          <>socket ฝั่ง server ของแท็บที่ส่ง event เข้ามา</>,
          <>ทุก socket ใน namespace ยกเว้นแท็บนั้น</>,
          <>ชื่อ event กับข้อมูลที่ส่งไป</>,
        ]}
      />

      <Explain
        id="35-007"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 1 client: socket ของแท็บที่ส่งมา</>}
        body={<>Nest ใส่ socket ของคนที่ส่ง event เข้ามาให้ทาง <C>@ConnectedSocket()</C> ที่บท 18 สอนแล้ว</>}
        visual={<ShoutNotice step="other" highlight="client" />}
      />

      <Explain
        id="35-008"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 2 .broadcast: ทุกสายยกเว้นสายนี้</>}
        body={<>เติม <C>.broadcast</C> เพื่อเลือกทุก socket ใน namespace เดียวกัน ยกเว้น socket ที่คำสั่งนี้เกาะอยู่</>}
        visual={<ShoutNotice step="other" highlight="broadcast" />}
      />

      <Explain
        id="35-009"
        section={TOPIC}
        phase="parts"
        title={<>ส่วนที่ 3 .emit: ชื่อ event และข้อมูล</>}
        body={<>เหมือน <C>emit</C> ที่ใช้มาแล้ว: ชื่อ event ที่ปลายทางฟัง กับข้อมูลที่จะแนบไป ตัวอย่างส่งแต่ชื่อ</>}
        visual={<ShoutNotice step="other" highlight="emit" />}
      />

      <Example
        id="35-010"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: แจ้งคนอื่นว่ามีคนส่ง <C>shout</C></>}
        body={<>A ส่ง <C>shout</C> เข้ามา แล้ว <C>server.emit</C> ส่งต่อให้ทั้งสองแท็บ <C>client.broadcast.emit</C> แจ้งเตือนแท็บเดียว</>}
        snippet="example"
        lines={[[21, 25]]}
        highlight={[[25, 25]]}
      />

      <Explain
        id="35-011"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่มักพลาดกับ <C>broadcast</C></>}
        body={<>2 สไลด์ต่อไป อ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="35-012"
        section={TOPIC}
        phase="watchout"
        title={<>หา broadcast บน <C>this.server</C></>}
        symptom={<>TypeScript ฟ้องว่า <C>Namespace</C> ไม่มี <C>broadcast</C></>}
        cause={<>namespace ทั้งช่องไม่รู้ว่าใครเป็นคนส่ง</>}
        fix={<>เกาะ socket ของคนส่งแล้วเติม <C>.broadcast</C></>}
        visual={<ShoutNotice step="other" wrong="namespace" />}
      />

      <Error
        id="35-013"
        section={TOPIC}
        phase="watchout"
        title={<>ใช้ server.emit แล้วคนส่งได้แจ้งเตือนของตัวเอง</>}
        symptom={<>แท็บ A ได้ <C>shout:notice</C> ของตัวเองด้วย</>}
        cause={<><C>server.emit</C> ถึงทุกสายรวมคนส่ง</>}
        fix={<>ส่งจาก socket ของคนส่ง คือใช้ <C>broadcast</C></>}
        visual={<ShoutNotice step="other" wrong="server" />}
      />

      <Summary
        id="35-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>client.broadcast.emit</C>: ทุกแท็บยกเว้นแท็บที่ส่ง</>,
          <>ยกเว้นเป็นราย socket ไม่ใช่รายคน</>,
          <>บท 36: เข้าห้องออกจากห้อง</>,
          <>แบบฝึก: <C>lessons/35-broadcast</C></>,
        ]}
        visual={<ShoutNotice step="known" />}
      />

      <Sources
        id="35-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/broadcasting-events/">Socket.IO Documentation: Broadcasting events</A>,
          <A href="https://socket.io/docs/v4/emit-cheatsheet/">Socket.IO Documentation: Emit cheatsheet</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/">Socket.IO Documentation: The Socket instance</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
        ]}
      />
    </Deck>
  );
}
