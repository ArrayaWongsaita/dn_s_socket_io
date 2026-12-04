import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Hangup } from '../visuals/part-18';
import { listings, meta, outputs } from './part-18.data';

const T1 = 'client.disconnect(): server ตัดสาย';

export default function Part18() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="18-001"
        section="Opening"
        title={<>ให้ server ตัดสาย</>}
        body={<>จบบทนี้: สั่งให้ server ตัดสายของแท็บเดียว และบอกได้ว่าแท็บที่ถูกตัดได้ <C>reason</C> อะไร</>}
      />

      <Explain
        id="18-002"
        section="Opening"
        title={<>ที่คุณมีอยู่แล้ว: แท็บวางสายเองได้</>}
        body={<>บท 17: แท็บเรียก <C>disconnect()</C> ของตัวเองได้ reason ที่ client อ่านได้คือ <C>io client disconnect</C></>}
        visual={<Hangup step="known" />}
      />

      <Explain
        id="18-003"
        section={T1}
        phase="know"
        title={<>server ตัดสายของแท็บที่ส่ง event มา</>}
        body={<>แท็บ A ส่ง event ขึ้นไป server รับแล้วตัดสายของ socket A สายขาดจากฝั่ง server แท็บ A จึงหลุด</>}
        visual={<Hangup step="trace" />}
      />

      <Explain
        id="18-004"
        section={T1}
        phase="know"
        title={<>แท็บเดียวหลุด แท็บอื่นไม่รู้เรื่อง</>}
        body={<>server มี socket แยกกันของแต่ละแท็บ ตัด socket ของแท็บ A แล้วแท็บ B ยังต่ออยู่ สายของมันไม่ถูกแตะ</>}
        visual={<Hangup step="scope" />}
      />

      <Explain
        id="18-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของ server ตัดสาย</>}
        body={<>3 สไลด์ต่อไป: socket ของแท็บมาจากไหน, คำสั่งที่ใช้ตัด และ reason ที่แท็บนั้นได้</>}
        visual={<Hangup step="numbered" />}
      />

      <Anatomy
        id="18-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 @ConnectedSocket(): ขอ socket ของแท็บนั้น</>}
        pieces={[{ text: '@ConnectedSocket()', n: 1 }, { text: ' ' }, { text: 'client: Socket', n: 2 }]}
        items={[<>ติดหน้าพารามิเตอร์ของ method ที่รับ event</>, <>Nest ใส่ socket ของแท็บที่ส่ง event มาให้</>]}
        notice={<>ให้มาแล้ว</>}
      />

      <Anatomy
        id="18-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 client.disconnect(): สั่งตัดสายนั้น</>}
        pieces={[{ text: 'client', n: 1 }, { text: '.' }, { text: 'disconnect()', n: 2 }]}
        items={[<>client คือ socket ฝั่ง server ของแท็บนั้น</>, <><C>disconnect()</C> ตัดสายของ socket นั้นทันที ไม่ใช่ทุกแท็บ</>]}
      />

      <Explain
        id="18-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 แท็บนั้นได้ reason อะไร</>}
        body={<>แท็บ A ได้ <C>disconnect</C>, <C>connected</C> (ธงว่ายังต่ออยู่) เป็น false, reason <C>io server disconnect</C> — ตัดเองได้ <C>io client disconnect</C></>}
        visual={<Hangup step="trace" highlight="reason" />}
      />

      <Example
        id="18-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: example:disconnect</>}
        body={<>handler รับ event แล้วเรียก <C>disconnect()</C> บน socket ที่ได้มา ผลรันจริงพิมพ์ reason ที่ client ได้</>}
        snippet="example"
        lines={[[19, 23]]}
        highlight={[[22, 22]]}
      />

      <Explain
        id="18-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่เข้าใจผิดง่าย</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="18-011"
        section={T1}
        phase="watchout"
        title={<>คิดว่าแท็บที่ถูกตัดจะต่อใหม่เอง</>}
        symptom={<>ปกติ Socket.IO ต่อให้ใหม่เอง แต่แท็บนี้ค้างที่ "ไม่ได้ต่อ"</>}
        cause={<><C>io server disconnect</C> เป็นข้อยกเว้น ไม่ต่อให้</>}
        fix={<>ต่อเองด้วยมือ (บท 19)</>}
        visual={<Hangup step="trace" wrong="noretry" />}
      />

      <Error
        id="18-012"
        section={T1}
        phase="watchout"
        title={<>อยากส่งเหตุผลไปกับการตัดสาย</>}
        symptom={<>reason ที่ได้เป็น <C>io server disconnect</C> เสมอ</>}
        cause={<><C>disconnect()</C> ไม่มีช่องใส่ข้อความ</>}
        fix={<>ส่งเหตุผลเป็น event แยกก่อนตัด</>}
        visual={<Hangup step="trace" wrong="message" />}
      />

      <Summary
        id="18-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>client.disconnect()</C> ตัดสายแท็บเดียว</>,
          <><C>reason</C> คือ <C>io server disconnect</C></>,
          <>บท 19: reconnect: ต่อใหม่ให้เอง</>,
          <>แบบฝึก: <C>lessons/18-server-disconnect</C></>,
        ]}
        visual={<Hangup step="summary" />}
      />

      <Sources
        id="18-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/server-api/#socketdisconnectclose">Socket.IO — Server API: socket.disconnect(close)</A>,
          <A href="https://socket.io/docs/v4/client-api/#event-disconnect">Socket.IO — Client API: Event "disconnect" (reason และการต่อใหม่)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS — Gateways: @ConnectedSocket()</A>,
        ]}
      />
    </Deck>
  );
}
