import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Gate } from '../visuals/part-42';
import { listings, meta, outputs } from './part-42.data';

const T1 = 'ด่านตรวจตอนต่อ: server.use';

export default function Part42() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="42-001"
        section="Opening"
        title={<>ด่านตรวจตอนต่อ: <C>server.use</C></>}
        body={<>จบบทนี้: วางด่านตรวจ token (ข้อความแทนตัว) ก่อนสายจะต่อเสร็จ และบอกได้ว่าสายที่ไม่ผ่านเห็นอะไร</>}
      />

      <Explain
        id="42-002"
        section="Opening"
        title={<>บท 41 จบที่ auth ใน handshake</>}
        body={<>บท 41 แนบชื่อมากับ <C>auth</C>; บทนี้แนบ token มาช่องเดียวกัน — server อ่านใน <C>handleConnection</C> ตอนที่สายต่อเข้าไปแล้ว</>}
        visual={<Gate step="known" />}
      />

      <Explain
        id="42-003"
        section={T1}
        phase="know"
        title={<>ด่านอยู่ก่อนสายจะต่อเสร็จ</>}
        body={<>ทุกสายของ lesson42 ผ่าน<B>ด่าน</B> <C>server.use</C> ก่อนต่อเสร็จ; ผ่านแล้วได้ <C>connect</C>; ด่านรันครั้งเดียวต่อสาย ไม่ใช่ทุกข้อความ (<C>pipe</C> บท 31)</>}
        visual={<Gate step="pass" />}
      />

      <Explain
        id="42-004"
        section={T1}
        phase="know"
        title={<>ไม่ผ่านด่าน ได้ connect_error</>}
        body={<>ถ้าด่านไม่ให้ผ่าน client ได้ event <C>connect_error</C> พร้อมข้อความ ไม่ได้ <C>connect</C>; gateway ไม่เห็นสายนี้</>}
        visual={<Gate step="reject" />}
      />

      <Explain
        id="42-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของด่าน</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>server.use</C>, <C>socket</C>, <C>next()</C> และ <C>next(new Error(...))</C></>}
        visual={<Gate step="numbered" />}
      />

      <Anatomy
        id="42-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 <C>server.use</C></>}
        pieces={[
          { text: 'server.use', n: 1 },
          { text: '(' },
          { text: '(socket, next)', n: 2 },
          { text: ' => ' },
          { text: '{ … }', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ลงทะเบียนด่านให้ <C>server</C> ของ namespace นี้ (<C>afterInit</C> ให้มา)</>,
          <><C>socket</C> = สายที่ต่อ · <C>next</C> = ตัวตัดสิน</>,
          <><C>{'{ … }'}</C> = ที่เขียนการตรวจ, จบด้วย <C>next</C></>,
        ]}
      />

      <Explain
        id="42-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 <C>socket</C>: สายที่กำลังต่อ</>}
        body={<><C>socket</C> คือสายที่กำลังจะเข้า — ยังไม่ <C>connect</C>; token ที่ client แนบมากับ <C>auth</C> อยู่ที่ <C>socket.handshake.auth</C> (ตำแหน่งจากบท 41)</>}
        visual={<Gate step="gate" highlight="socket" />}
      />

      <Explain
        id="42-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 <C>next()</C>: ให้ผ่าน</>}
        body={<>เรียก <C>next()</C> = ปล่อยผ่าน; สายได้ <C>connect</C> และเข้า gateway; ทุกทางออกของด่านต้องเรียก <C>next()</C> หรือ <C>next(new Error(...))</C></>}
        visual={<Gate step="pass" highlight="next" />}
      />

      <Anatomy
        id="42-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 <C>next(new Error(...))</C></>}
        pieces={[
          { text: 'next', n: 1 },
          { text: '(' },
          { text: 'new Error', n: 2 },
          { text: '(' },
          { text: "'ข้อความ'", n: 3 },
          { text: '))' },
        ]}
        items={[
          <>เรียก <C>next</C> ด้วย <C>Error</C> = ไม่ให้ผ่าน</>,
          <>ข้อความใน <C>Error</C> ไปถึง client เป็น <C>connect_error</C></>,
          <>gateway ไม่เห็นสายนี้</>,
        ]}
      />

      <Example
        id="42-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: ด่านที่ผ่านเสมอ</>}
        body={<>ด่านนี้อยู่ใน <C>afterInit</C> — พิมพ์ว่า id ของสายมีค่า แล้วเรียก <C>next()</C> ให้ผ่าน; ผลรันจริง: ด่านแรกผ่าน: true</>}
        snippet="example"
        lines={[[15, 20]]}
        highlight={[[19, 19]]}
      />

      <Explain
        id="42-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่ทำให้ด่านพลาด</>}
        body={<>2 สไลด์ต่อไปอ่านตามลำดับ: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="42-012"
        section={T1}
        phase="watchout"
        title={<>ลืมเรียก <C>next()</C>: สายค้างรอ</>}
        symptom={<>ไม่ได้ <C>connect</C> และไม่ได้ <C>connect_error</C> (ค้างจน timeout)</>}
        cause={<>ทางออกของด่านไม่มี <C>next()</C></>}
        fix={<>ทุกทางออกต้องลงท้ายด้วย <C>next(...)</C></>}
        visual={<Gate step="stuck" />}
      />

      <Error
        id="42-013"
        section={T1}
        phase="watchout"
        title={<>ตรวจใน <C>handleConnection</C>: สายเข้าแล้ว</>}
        symptom={<>ต่อติดแล้ว; ข้อความแรกถึง handler</>}
        cause={<><C>handleConnection</C> รันหลังสายเข้า, Nest ไม่รอให้เสร็จ</>}
        fix={<>ย้ายไป <C>server.use</C></>}
        visual={<Gate step="gate" wrong="late" />}
      />

      <Summary
        id="42-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>server.use</C> วางด่านก่อนต่อ</>,
          <><C>next()</C> ผ่าน · <C>next(error)</C> = <C>connect_error</C></>,
          <>บท 43: <C>socket.data</C> และ <C>connect_error</C></>,
          <>แบบฝึก: <C>lessons/42-server-use</C></>,
        ]}
        visual={<Gate step="all" />}
      />

      <Sources
        id="42-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/middlewares/">Socket.IO Documentation: Middlewares</A>,
          <A href="https://socket.io/docs/v4/server-api/#serveruse-fn">Socket.IO Documentation: Server API (server.use)</A>,
          <A href="https://docs.nestjs.com/websockets/gateways">NestJS Documentation: Gateways</A>,
          <A href="https://socket.io/docs/v4/server-socket-instance/#sockethandshake">Socket.IO Documentation: The Socket instance (server-side)</A>,
        ]}
      />
    </Deck>
  );
}
