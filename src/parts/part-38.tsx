import { A, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Direct } from '../visuals/part-38';
import { listings, meta, outputs } from './part-38.data';

const T1 = 'to(socketId): ส่งหาคนเดียว';

export default function Part38() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="38-001"
        section="Opening"
        title={<>ส่งหาคนเดียวด้วย socket id</>}
        body={<>จบบทนี้: ส่ง event ถึง socket ตัวเดียวด้วย <C>to(id)</C> และบอกได้ว่าทำไมถึงได้คนเดียว</>}
      />

      <Explain
        id="38-002"
        section="Opening"
        title={<>บท 37: เลือกห้องก่อนส่ง</>}
        body={<>บท 37 ใช้ <C>to(room)</C> ส่งถึงทุกคนในห้อง บทนี้ใช้ <C>to</C> ตัวเดิม แต่ใส่ id ของ socket ตัวเดียว</>}
        visual={<Direct step="room" />}
      />

      <Explain
        id="38-003"
        section={T1}
        phase="know"
        title={<>ทุก socket มีห้องของตัวเอง ชื่อเท่ากับ id</>}
        body={<>Socket.IO ให้ทุก socket อยู่ในห้องที่ชื่อเท่ากับ id ของมันตั้งแต่ต่อติด (บท 13 อ่าน id จาก <C>socket.id</C>)</>}
        visual={<Direct step="own" />}
      />

      <Explain
        id="38-004"
        section={T1}
        phase="know"
        title={<>to(id) จึงถึงคนเดียว</>}
        body={<>ใส่ id ลงใน <C>to</C> เหมือนใส่ชื่อห้อง ต่างกันแค่ห้องนั้นมีสมาชิกคนเดียว ข้อความจึงไม่กระจายไปทั้งห้อง</>}
        visual={<Direct step="trace" />}
      />

      <Explain
        id="38-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ to(id)</>}
        body={<>4 สไลด์ต่อไป: 3 ส่วนของ <C>to(id)</C> แล้วผลที่ตามมา</>}
        visual={<Direct step="numbered" />}
      />

      <Compare
        id="38-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 to ตัวเดิม ต่างแค่ห้อง</>}
        left={<>to(room) — ห้องที่เราตั้งชื่อ</>}
        right={<>to(id) — ห้องที่ Socket.IO ตั้งให้ มีสมาชิกได้คนเดียว</>}
        takeaway={<>to ตัวเดียวกัน ต่างแค่ห้อง</>}
        visual={<Direct step="trace" highlight="target" />}
      />

      <Explain
        id="38-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 id ของผู้รับ ไม่ใช่ของผู้ส่ง</>}
        body={<><C>client.id</C> คือ id ของคนส่ง (บท 18) · id ของผู้รับ client หาเองจากที่อื่น (REST หรือเพื่อนบอก) แล้วส่งมากับข้อความ</>}
        visual={<Direct step="who" />}
      />

      <Explain
        id="38-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ข้อมูล: ผู้รับเห็นแค่ที่ส่งไป</>}
        body={<>ผู้รับได้แค่ข้อมูลใน <C>emit</C> ไม่มีใครบอกว่าใครส่ง ถ้าอยากให้รู้ ต้องใส่ id ผู้ส่งไปในข้อมูล</>}
        visual={<Direct step="payload" />}
      />

      <Explain
        id="38-009"
        section={T1}
        phase="parts"
        title={<>ผลที่ตามมา: คนส่งไม่ได้รับเอง</>}
        body={<><C>to(room)</C> ให้คนส่งที่อยู่ในห้องด้วย แต่ <C>to(id)</C> ของคนอื่น ถึงคนเดียว คนส่งจึงไม่ได้รับ</>}
        visual={<Direct step="payload" highlight="sender" />}
      />

      <Example
        id="38-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: hello ถึงตัวเอง</>}
        body={<>ส่ง hello กลับหาคนที่ถาม (ยังไม่ได้ส่งหาเพื่อน) — ผลรันจริงบน main</>}
        snippet="example"
        lines={[[17, 20]]}
        highlight={[[19, 19]]}
      />

      <Explain
        id="38-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 3 ข้อผิดพลาดที่เงียบ</>}
        body={<>3 สไลด์ต่อไป อ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="38-012"
        section={T1}
        phase="watchout"
        title={<>ส่งไปที่ id ของตัวเอง</>}
        symptom={<>ตัวเราได้ hello เอง เพื่อนไม่ได้รับ</>}
        cause={<>หยิบ <C>client.id</C> ของคนส่งมาใส่ <C>to</C></>}
        fix={<>ใส่ id ของผู้รับ</>}
        visual={<Direct step="trace" wrong="self" />}
      />

      <Error
        id="38-013"
        section={T1}
        phase="watchout"
        title={<>id เปลี่ยนทุกครั้งที่ต่อใหม่</>}
        symptom={<>ส่งหา id เดิมหลังต่อใหม่ ไม่ถึงใคร</>}
        cause={<>สายใหม่ได้ id ใหม่</>}
        fix={<>ใช้ id ที่ client ส่งมาล่าสุด ไม่ใช่ id เก่า</>}
        visual={<Direct step="trace" wrong="stale" />}
      />

      <Error
        id="38-014"
        section={T1}
        phase="watchout"
        title={<>ส่งแล้วเงียบ ไม่มี error</>}
        symptom={<>ส่งหาคนที่หลุดไปแล้ว เงียบ</>}
        cause={<>ไม่มีคิวรอ id ที่ไม่มีคนอยู่</>}
        fix={<>เก็บข้อความที่ server ถ้าอยากให้ไม่หาย (บท 46)</>}
        visual={<Direct step="trace" wrong="gone" />}
      />

      <Summary
        id="38-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>to(id)</C> ถึงคนเดียว ไม่กระจายทั้งห้อง</>,
          <>id เปลี่ยนทุกครั้งที่ต่อใหม่</>,
          <>บท 39: แยกช่องด้วย namespace</>,
          <>แบบฝึก: <C>lessons/38-emit-to-socket</C></>,
        ]}
        visual={<Direct step="trace" />}
      />

      <Sources
        id="38-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/rooms/">Socket.IO Documentation: Rooms</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#socketid">Socket.IO Documentation: The Socket instance (socket.id)</A>,
          <A href="https://socket.io/docs/v4/server-api/#namespacetoroom">Socket.IO Documentation: Server API (namespace.to)</A>,
        ]}
      />
    </Deck>
  );
}
