import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { ConnectLine } from '../visuals/part-13';
import { listings, meta, outputs } from './part-13.data';

const T1 = 'connect: รู้ว่าสายต่อติดแล้ว';

export default function Part13() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="13-001"
        section="Opening"
        title={<>รอ connect แล้วอ่าน socket.id</>}
        body={<>จบบทนี้: รอให้สายต่อติดด้วย <C>once('connect')</C> แล้วอ่าน <C>socket.id</C> ของสายนี้ได้ และรู้ว่ารหัสนี้ไม่ใช่ของคน</>}
      />

      <Explain
        id="13-002"
        section="Opening"
        title={<>สิ่งที่คุณทำอยู่แล้ว</>}
        body={<>เรียก <C>io(address)</C> แล้วได้ socket กลับมาทันที (บท 12) และมันเริ่มต่อให้เอง บทนี้ดูช่วงเวลาหลังจากนั้น</>}
        visual={<ConnectLine step="call" />}
      />

      <Explain
        id="13-003"
        section={T1}
        phase="know"
        title={<>socket.id มีค่าตอนต่อติด</>}
        body={<>เรียก <C>io()</C> แล้วได้ socket มา แต่กว่าสายจะติดต้องรอ ระหว่างนั้นรหัสของสายนี้ (<C>socket.id</C>) ยังไม่มีค่า เป็น <C>undefined</C></>}
        visual={<ConnectLine step="late" />}
      />

      <Explain
        id="13-004"
        section={T1}
        phase="know"
        title={<>event connect: สายเปิดแล้ว</>}
        body={<>พอสายเปิด socket ส่ง event ชื่อ <C>connect</C> ออกมาเอง ตั้งแต่ตอนนั้น <C>socket.id</C> มีค่า</>}
        visual={<ConnectLine step="connect" />}
      />

      <Explain
        id="13-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วน</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามภาพ: <C>once('connect')</C> ที่ติดกับ socket, ฟังก์ชันที่รอไว้ และ <C>socket.id</C></>}
        visual={<Flow steps={['once', 'ฟังก์ชัน', 'socket.id']} />}
      />

      <Anatomy
        id="13-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 once('connect'): ติดตัวฟังกับ socket</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.once(', n: 2 },
          { text: "'connect'", n: 3 },
          { text: ', () => { … }' },
          { text: ')' },
        ]}
        items={[
          <>socket ตัวที่ <C>io()</C> คืนมา</>,
          <><C>once</C> รอครั้งเดียวแล้วหลุดเอง · <C>on</C> ฟังทุกครั้ง (บท 21)</>,
          <><C>'connect'</C> ชื่อที่ socket ส่งเอง</>,
        ]}
      />

      <Explain
        id="13-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 ฟังก์ชันที่รอไว้: อ่านรหัสตรงนี้</>}
        body={<>ฟังก์ชันที่ให้ <C>once</C> ไว้จะรันตอนสายเปิด ตอนนั้น <C>socket.id</C> มีค่าแล้ว จึงอ่านรหัสในฟังก์ชันนั้น</>}
        visual={<ConnectLine step="connect" arrow="read" />}
      />

      <Explain
        id="13-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 socket.id: รหัสของสายนี้</>}
        body={<>server ออกให้ทุกสาย: สุ่ม 20 ตัวอักษร · สองฝั่งมีค่าเดียวกัน จึงส่งหาสายนี้ได้ · ไม่ใช่ <C>sid</C> ของ Engine.IO (บท 09)</>}
        visual={<ConnectLine step="id" />}
      />

      <Example
        id="13-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: openExample</>}
        body={<>รอ <C>connect</C> แล้วส่งรหัสให้ผู้เรียก ผลรันจริงบอกแค่ว่าได้รหัส 20 ตัวอักษร</>}
        notice={<><C>socket.id!</C> บอก TypeScript ว่าตอนนั้นมีค่าแน่แล้ว</>}
        snippet="example"
        lines={[[25, 28]]}
        highlight={[[27, 27]]}
      />

      <Explain
        id="13-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่พลาดง่าย</>}
        body={<>2 สไลด์ต่อไปมาทีละข้อ อ่านตามลำดับนี้: อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="13-011"
        section={T1}
        phase="watchout"
        title={<>อ่าน socket.id ทันทีหลัง io()</>}
        symptom={<>รหัสได้ <C>undefined</C> ไม่มี error ขึ้น</>}
        cause={<><C>io()</C> คืน socket ก่อนสายติด ตอนนั้นยังไม่มีรหัส</>}
        fix={<>อ่านในฟังก์ชันที่รันตอน event <C>connect</C></>}
        visual={<ConnectLine step="late" arrow="early" />}
      />

      <Error
        id="13-012"
        section={T1}
        phase="watchout"
        title={<>เอา socket.id เป็นรหัสของคน</>}
        symptom={<>คนเดียวเปิดสองแท็บได้สองรหัส ต่อใหม่ก็ได้รหัสใหม่</>}
        cause={<>รหัสออกให้สาย ไม่ใช่ให้คน</>}
        fix={<>ใช้ระบุสาย ไม่ใช่ระบุคน</>}
        visual={<ConnectLine step="id" mode="twoTabs" />}
      />

      <Summary
        id="13-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <><C>once('connect')</C> แล้วอ่าน <C>socket.id</C> ของสายที่รอ</>,
          <>รหัสของสาย ไม่ใช่ของคน</>,
          <>บท 14: สายที่ใช้: polling แล้ว upgrade</>,
          <>แบบฝึก: <C>lessons/13-connect-id</C></>,
        ]}
        visual={<ConnectLine step="id" />}
      />

      <Sources
        id="13-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-socket-instance/">Socket.IO Documentation: The Socket instance (client-side)</A>,
          <A href="https://socket.io/docs/v4/listening-to-events/">Socket.IO Documentation: Listening to events</A>,
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO Documentation: Client API</A>,
        ]}
      />
    </Deck>
  );
}
