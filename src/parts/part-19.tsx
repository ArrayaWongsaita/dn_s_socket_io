import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Retry } from '../visuals/part-19';
import { listings, meta, outputs } from './part-19.data';

const T1 = 'reconnect: ต่อใหม่ให้เอง';

export default function Part19() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="19-001"
        section="Opening"
        title={<>reconnect: ต่อใหม่ให้เอง</>}
        body={<>จบบทนี้: ปล่อยให้ Socket.IO ต่อสายเอง และฟัง <C>reconnect_attempt</C> บอกได้ว่าลองครั้งที่เท่าไร</>}
      />

      <Explain
        id="19-002"
        section="Opening"
        title={<>บท 18: สายที่ถูกตัดแล้วเงียบ</>}
        body={<>server ตัดด้วย <C>client.disconnect()</C> แล้ว client ได้ reason <C>io server disconnect</C> และไม่มีการต่อใหม่</>}
        visual={<Retry step="cut" />}
      />

      <Explain
        id="19-003"
        section={T1}
        phase="know"
        title={<>หลุดแล้ว Socket.IO ต่อให้เอง</>}
        body={<>ถ้าสายหลุดเอง (server ไม่ได้สั่ง) Socket.IO จะลองใหม่ไปเรื่อย ๆ เหมือนมีคนหมุนเบอร์ให้ใหม่ เราไม่ต้องเขียน <C>onclose</C></>}
        visual={<Retry step="redial" />}
      />

      <Explain
        id="19-004"
        section={T1}
        phase="know"
        title={<>ต่อติดแล้วได้ id ใหม่</>}
        body={<>พอต่อติด <C>connect</C> ทำงานอีกครั้ง และ <C>socket.id</C> เป็นค่าใหม่ เพราะเป็นการเข้า session ใหม่ ไม่ใช่สายเดิม</>}
        visual={<Retry step="connected" highlight="id" />}
      />

      <Explain
        id="19-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของ reconnect</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>socket.io</C>, event, เลขครั้งที่ลอง, เวลารอ</>}
        visual={<Retry step="numbered" />}
      />

      <Explain
        id="19-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 socket.io คือ manager</>}
        body={<><C>socket</C> เกาะ manager ที่ถือสายและต่อใหม่; <C>reconnection</C> (ตัวเลือกของ <C>io()</C>) เปิดไว้ให้แล้ว event จึงมาจาก manager ไม่ใช่ <C>socket</C></>}
        visual={<Retry step="redial" highlight="manager" />}
      />

      <Anatomy
        id="19-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ฟัง event ที่ manager</>}
        body={<><C>reconnect_attempt</C> คือ event ของ manager; <C>.on</C> คือการฟัง event นั้น</>}
        pieces={[
          { text: 'socket.io' },
          { text: '.on(', n: 1 },
          { text: "'reconnect_attempt'", n: 2 },
          { text: ', (attempt) => …' },
          { text: ')' },
        ]}
        items={[<>ฟัง event บน manager</>, <>event ตอนกำลังจะลองต่อ</>]}
      />

      <Explain
        id="19-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 attempt: ครั้งที่ลอง เริ่มที่ 1</>}
        body={<>ตัวเลขในวงเล็บคือครั้งที่กำลังลอง ไม่ใช่จำนวนครั้งที่ต่อสำเร็จ ครั้งแรกจึงเป็น <B>1</B></>}
        visual={<Retry step="redial" highlight="attempt" />}
      />

      <Explain
        id="19-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 เวลารอ ก่อนลองใหม่</>}
        body={<><C>reconnectionDelay</C> เป็นตัวเลือกที่สองของ <C>io()</C>: เริ่ม 1 วินาที แล้วเพิ่มเป็น 2, 4, สูงสุด 5 เพื่อไม่ให้กระหน่ำ server; บทนี้ใส่ <C>50ms</C></>}
        visual={<Retry step="redial" highlight="delay" />}
      />

      <Example
        id="19-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: พิมพ์ครั้งที่ลอง</>}
        body={<>ตัวอย่างในไฟล์ฟัง event นี้ที่ manager แล้วพิมพ์เลขครั้งที่ลอง ผลรันจริงอยู่ด้านล่าง</>}
        snippet="example"
        lines={[[37, 38]]}
        highlight={[[38, 38]]}
      />

      <Explain
        id="19-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 3 กับดักของ reconnect</>}
        body={<>3 สไลด์ต่อไป อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="19-012"
        section={T1}
        phase="watchout"
        title={<>ฟัง <C>reconnect_attempt</C> ที่ socket</>}
        symptom={<>ตัวอย่างไม่พิมพ์อะไรเลย ไม่มี error</>}
        cause={<>event มาจาก manager ไม่ใช่ socket</>}
        fix={<>ฟัง event ของ manager ไม่ใช่ socket</>}
        visual={<Retry step="redial" wrong="emitter" />}
      />

      <Error
        id="19-013"
        section={T1}
        phase="watchout"
        title={<>ใช้ <C>socket.id</C> เดิมหลังต่อใหม่</>}
        symptom={<>หาเจ้าของ id เดิมไม่เจอ; server มองเป็นคนใหม่</>}
        cause={<>ต่อใหม่ = session ใหม่ = id ใหม่</>}
        fix={<>อ่าน <C>socket.id</C> ใน <C>on('connect')</C> ทุกครั้ง</>}
        visual={<Retry step="connected" highlight="id" wrong="id" />}
      />

      <Error
        id="19-014"
        section={T1}
        phase="watchout"
        title={<><C>disconnect()</C> แล้วรอให้ต่อเอง</>}
        symptom={<>server ตัดแล้วไม่มี <C>reconnect_attempt</C></>}
        cause={<>server สั่งไม่ให้กลับมา</>}
        fix={<>server ปิด transport (<C>client.conn.close()</C>) แล้ว client ต่อเอง</>}
        visual={<Retry step="cut" wrong="disconnect" />}
      />

      <Summary
        id="19-015"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>manager</C> ต่อใหม่ให้เอง; <C>reconnect_attempt</C> อยู่ที่ <C>socket.io</C></>,
          <>บท 20: เก็บ socket ไว้ข้าม render</>,
          <>แบบฝึก: <C>lessons/19-reconnect</C></>,
        ]}
        visual={<Retry step="redial" highlight="manager" />}
      />

      <Sources
        id="19-016"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-options/#reconnection">Socket.IO Documentation: Client options — reconnection</A>,
          <A href="https://socket.io/docs/v4/client-api/#manager">Socket.IO Documentation: Client API — Manager events (reconnect_attempt)</A>,
          <A href="https://socket.io/docs/v4/client-api/#event-disconnect">Socket.IO Documentation: Client API — Socket disconnect reasons</A>,
          <A href="https://socket.io/docs/v4/server-api/#socketdisconnectclose">Socket.IO Documentation: Server API — socket.disconnect(close)</A>,
        ]}
      />
    </Deck>
  );
}
