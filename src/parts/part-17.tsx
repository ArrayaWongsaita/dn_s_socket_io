import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Steps, Summary } from '../components';
import { ReasonAtEnd } from '../visuals/part-17';
import { listings, meta, outputs } from './part-17.data';

const T1 = "on('disconnect', reason): สายหลุดเพราะอะไร";

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="17-001"
        section="Opening"
        title={<>client เห็นว่าสายหลุดเพราะอะไร</>}
        body={<>จบบทนี้: ฟัง event <C>disconnect</C> ของ client แล้วอ่าน <C>reason</C> บอกได้ว่าสายหลุดเพราะอะไร</>}
      />

      <Explain
        id="17-002"
        section="Opening"
        title={<>ฝั่ง server รู้แล้ว ฝั่ง client ยังรู้แค่ว่าหลุด</>}
        body={<>บท 16: server รู้ว่าใครออก · client ของเราเก็บ <C>connected</C> = false ไว้ แต่ยังไม่ได้เก็บ <C>reason</C></>}
        visual={<ReasonAtEnd step="ends" />}
      />

      <Explain
        id="17-003"
        section={T1}
        phase="know"
        title={<>event <C>disconnect</C> ของ client มี <C>reason</C> มาด้วย</>}
        body={<><C>leave()</C> สั่ง <C>socket.disconnect()</C> · กดตัดสายแล้ว client ได้ event <C>disconnect</C> พร้อม <C>reason</C> เป็น argument แรก</>}
        visual={<ReasonAtEnd step="tag" highlight="reason" />}
      />

      <Explain
        id="17-004"
        section={T1}
        phase="know"
        title={<><C>reason</C> เปลี่ยนตามครั้งที่หลุด</>}
        body={<>หลุดคนละแบบได้ <C>reason</C> คนละค่า · ตอนฟังใช้ค่าที่ส่งมาของครั้งนั้น ไม่ใช่ค่าคงที่ของ socket</>}
        visual={<ReasonAtEnd step="twice" highlight="reason" />}
      />

      <Explain
        id="17-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของการอ่าน <C>reason</C></>}
        body={<>3 สไลด์ต่อไปดูทีละส่วน: ชื่อ event ที่ฟัง, argument แรกที่ได้ และค่าที่บอกว่าใครจบสาย</>}
        visual={<Flow steps={["'disconnect'", 'reason', 'ค่าที่ได้']} />}
      />

      <Anatomy
        id="17-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>'disconnect'</C>: ชื่อ event ที่ client ฟัง</>}
        body={<>event ของ client เอง ไม่ใช่ของ server (บท 16)</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.on(', n: 2 },
          { text: "'disconnect'", n: 3 },
          { text: ', …)' },
        ]}
        items={[
          <><C>socket</C> จาก <C>io()</C></>,
          <><C>on</C> = ฟัง event ซ้ำได้</>,
          <>ชื่อ event ที่ client ได้เอง</>,
        ]}
      />

      <Anatomy
        id="17-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 <C>reason</C>: argument แรกของ callback</>}
        body={<>ค่าแรกที่ฟังก์ชันได้รับ เป็น string ไม่ใช่ object</>}
        pieces={[
          { text: '(reason)', n: 1 },
          { text: ' => { … }' },
        ]}
        items={[
          <><C>reason</C> บอกว่าสายจบเพราะอะไร</>,
          <>เป็นของครั้งนั้น ไม่ใช่ค่าคงที่</>,
        ]}
      />

      <Steps
        id="17-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 <C>reason</C> บอกว่าใครจบสาย</>}
        items={[
          <><C>io client disconnect</C> — <C>leave()</C> สั่งตัดเอง</>,
          <><C>transport close</C> — สายหลุดเอง</>,
          <><C>io server disconnect</C> — server สั่งตัด (บท 18)</>,
        ]}
        visual={<ReasonAtEnd step="values" />}
      />

      <Explain
        id="17-009"
        section={T1}
        phase="parts"
        title={<>ขึ้นต้นด้วย <C>io</C> = มีฝั่งใดฝั่งหนึ่งสั่ง</>}
        body={<><C>io</C> ตรงนี้เป็นชื่อค่าของ <C>reason</C> ไม่ใช่ <C>io()</C> ที่ต่อสาย (บท 12) · ที่ไม่ขึ้นต้นด้วย <C>io</C> = สายหลุดเอง</>}
        visual={<ReasonAtEnd step="values" highlight="asked" />}
      />

      <Example
        id="17-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: <C>connected</C> เป็น false</>}
        body={<>ฟัง <C>disconnect</C> แล้วตั้ง <C>connected</C> เป็น false · ผลรันจริงพิมพ์ค่าหลัง <C>leave()</C></>}
        snippet="example"
        lines={[[28, 29]]}
      />

      <Explain
        id="17-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนอ่าน <C>reason</C></>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้ · ทั้งคู่ไม่ error แค่ <C>reason</C> ที่เห็นไม่ใช่ของจริง</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="17-012"
        section={T1}
        phase="watchout"
        title={<>ฟังแล้วแต่ไม่รับ <C>reason</C></>}
        symptom={<>หลังสายหลุด <C>reason</C> ยังเป็น <C>-</C></>}
        cause={<>ฟังก์ชันที่ฟังไม่ได้ใช้ argument แรกที่ event ส่งมา</>}
        fix={<>รับ argument แรกของ event แล้วเก็บค่าที่ได้</>}
        visual={<ReasonAtEnd step="values" wrong="unset" />}
      />

      <Error
        id="17-013"
        section={T1}
        phase="watchout"
        title={<>พิมพ์ <C>reason</C> เองแทนค่าที่ส่งมา</>}
        symptom={<>หลุดครั้งต่อไปยังเห็นค่าเดิม</>}
        cause={<>ค่า <C>reason</C> มาจาก socket.io-client ไม่ใช่ของที่เราแต่ง</>}
        fix={<>ใช้ค่าที่ callback ได้รับ ไม่ใช่ค่าที่พิมพ์ไว้</>}
        visual={<ReasonAtEnd step="values" wrong="ownText" />}
      />

      <Summary
        id="17-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>disconnect</C> ให้ <C>reason</C> มาด้วย</>,
          <><C>io</C> = มีคนสั่ง · ไม่มี <C>io</C> = สายหลุดเอง</>,
          <>บท 18: ให้ server ตัดสาย</>,
          <>แบบฝึก: <C>lessons/17-disconnect-reason</C></>,
        ]}
        visual={<ReasonAtEnd step="values" />}
      />

      <Sources
        id="17-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-api/#event-disconnect">Socket.IO Documentation: Client API — event "disconnect" (reason)</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/#disconnect">Socket.IO Documentation: The Socket instance (client-side) — disconnect</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/close_event">MDN Web Docs: WebSocket close event</A>,
        ]}
      />
    </Deck>
  );
}
