import { A, Anatomy, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Manager, OldKey, RetryLine } from '../visuals/part-19';
import { listings, meta, outputs } from './part-19.data';

const T1 = 'reconnect: ต่อใหม่ให้เอง';

export default function Part19() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="19-001"
        section="Opening"
        title={<>{T1}</>}
        body={<>สายหลุดแล้ว Socket.IO ต่อคืนให้เอง — เราแค่ฟังว่ากำลังลองครั้งที่เท่าไร</>}
      />

      <Objectives
        id="19-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่าหลุดแล้ว Socket.IO รอแล้วลองต่อเอง</>,
          <>ฟัง event ของ manager: <C>socket.io.on('reconnect_attempt')</C></>,
          <>รู้ว่าต่อใหม่แล้วได้ <C>socket.id</C> ใหม่</>,
        ]}
      />

      <Topic id="19-003" section={T1} title={<>{T1}</>} body={<>หลุดแล้วรอ ลองใหม่จนติด — ไม่ต้องเขียนสักบรรทัด</>} visual={<RetryLine />} />

      <Explain
        id="19-004"
        section={T1}
        phase="know"
        title={<>หลุดแล้วรอ แล้วลองต่อเอง</>}
        body={<>สายขาดแล้ว client ไม่ยอมแพ้: รอนานขึ้นทุกครั้งแล้วลองใหม่จนติด — บท 08 เราเขียน <C>onclose</C> ต่อเอง บทนี้ได้ฟรี</>}
        visual={<RetryLine focus="wait" />}
      />

      <Explain
        id="19-005"
        section={T1}
        phase="know"
        title={<>ต่อใหม่ได้ id ใหม่ทุกครั้ง</>}
        body={<>พอต่อติด <C>socket.id</C> เป็นค่าใหม่ ไม่ใช่ค่าเดิม — server เห็นเป็นการเข้าครั้งใหม่ ไม่ใช่คนเดิม</>}
        visual={<RetryLine focus="id" />}
      />

      <Explain
        id="19-006"
        section={T1}
        phase="parts"
        title={<><C>socket.io</C> คือ manager: ชั้นที่ถือสาย</>}
        body={<>socket เกาะอยู่บน manager · manager เป็นตัวถือสายและคอยต่อใหม่ event ของการต่อใหม่จึงมาที่ <C>socket.io</C></>}
        visual={<Manager highlight />}
      />

      <Anatomy
        id="19-007"
        section={T1}
        phase="parts"
        title={<><C>reconnect_attempt</C>: กำลังจะลองต่อ</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.io', n: 2 },
          { text: '.on(', n: 3 },
          { text: "'reconnect_attempt'", n: 4 },
          { text: ', ' },
          { text: '(attempt) => …', n: 5 },
          { text: ')' },
        ]}
        items={[
          <>socket ที่ <C>io()</C> คืนมา</>,
          <>manager ตัวถือสาย</>,
          <><C>on</C>: ฟังทุกครั้งที่เกิด</>,
          <>event: กำลังจะลองต่อ</>,
          <>เลขครั้งที่ลอง เริ่ม 1</>,
        ]}
      />

      <Example
        id="19-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: หลุดครั้งแรก ลองครั้งที่ 1</>}
        body={<>ตัวอย่างในไฟล์ฟัง event นี้แล้วพิมพ์เลขครั้งที่ลอง · ผลรันจริงอยู่ด้านล่าง</>}
        snippet="example"
        lines={[[37, 38]]}
        highlight={[[38, 38]]}
      />

      <Error
        id="19-009"
        section={T1}
        phase="watchout"
        title={<>id เปลี่ยน ลิสต์ที่เก็บด้วย id ก็เก่า</>}
        symptom={<>หยิบของด้วย id เดิมไม่เจอ</>}
        cause={<>ต่อใหม่ = สายใหม่ = id ใหม่ ไม่ใช่คนเดิม</>}
        fix={<>อ่าน id ใหม่ทุกครั้งที่ <C>connect</C> แล้วเก็บของใต้ id นั้น</>}
        visual={<OldKey />}
      />

      <Steps
        id="19-010"
        section="Closing"
        title={<>ลงมือทำบท 19</>}
        items={[
          <>เปิด <C>lessons/19-reconnect/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียนข้อ 1</>,
          <>ตัวอย่างกับ <C>server.ts</C> ให้มาแล้ว</>,
          <><C>pnpm chapter 19</C> · <C>pnpm dev</C> เปิดหน้าบท 19</>,
        ]}
      />

      <Output id="19-011" section="Closing" title={<>ก่อนทำ: ข้อ 1 ยังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="19-012" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="19-013"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>หลุดแล้วรอ แล้วลองต่อเอง</>,
          <><C>reconnect_attempt</C> มาจาก <C>socket.io</C></>,
          <>ต่อใหม่ได้ id ใหม่ ลิสต์ต้องทำใหม่</>,
          <>บท 20: เก็บ socket ไว้ข้าม render</>,
        ]}
        visual={<RetryLine />}
      />

      <Sources
        id="19-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/client-api/">Socket.IO: Client API — Manager และ reconnect_attempt</A>,
          <A href="https://socket.io/docs/v4/client-options/#reconnection">Socket.IO: client options — reconnection</A>,
          <A href="https://socket.io/docs/v4/client-socket-instance/">Socket.IO: the Socket instance (socket.id)</A>,
        ]}
      />
    </Deck>
  );
}
