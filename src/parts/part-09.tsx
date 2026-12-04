import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary, Topic } from '../components';
import { Handshake, Stack } from '../visuals/part-09';
import { listings, meta, outputs } from './part-09.data';

const T1 = 'Socket.IO ซ้อนอยู่บน Engine.IO';
const T2 = 'คำถามแรก: polling ก่อน';

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="9-001"
        section="Opening"
        title={<>Socket.IO คืออะไร</>}
        body={<>จบบทนี้: บอกได้ว่า Socket.IO ต่างจาก WebSocket ตรงไหน และอ่านคำตอบแรกของมันที่ได้จาก <C>fetch</C> เองออก</>}
      />

      <Explain
        id="9-002"
        section="Opening"
        title={<>ที่ผ่านมาคุณทำเองทุกอย่าง</>}
        body={<>สาย WebSocket ส่งได้แค่ string ที่เหลือคุณเขียนเองหมด: ฟิลด์ <C>type</C>, วนส่งหาทุกคน และต่อใหม่เมื่อสายหลุด</>}
        visual={<Stack step="raw" />}
      />

      <Topic id="9-003" section={T1} title={<>{T1}</>} body={<>3 ชั้นที่ทำงานแทนคุณ</>} visual={<Stack step="layers" />} />

      <Explain
        id="9-004"
        section={T1}
        phase="know"
        title={<>ข้อความหนึ่งเดินผ่าน 3 ชั้น</>}
        body={<><B>Socket.IO</B> คือ library ที่ติดตั้งทั้ง browser และ server ข้อความ <C>"hello"</C> ลง 3 ชั้นฝั่ง browser ออกทางสาย แล้วขึ้น 3 ชั้นฝั่ง server</>}
        visual={<Stack step="trace" />}
      />

      <Explain
        id="9-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ชั้น ทีละชั้น</>}
        body={<>3 สไลด์ต่อไปดูทีละชั้นตามเลขในภาพ จากบนลงล่าง</>}
        visual={<Stack step="numbered" />}
      />

      <Explain
        id="9-006"
        section={T1}
        phase="parts"
        title={<>ชั้นที่ 1 Socket.IO: ของที่คุณเคยทำเอง</>}
        body={<>ข้อความมีชื่อเรียกว่า <B>event</B> แทนฟิลด์ <C>type</C> ส่งหาหลายคนได้ และต่อใหม่เองเมื่อสายหลุด บทต่อๆ ไปจะใช้ทีละอย่าง</>}
        visual={<Stack step="layers" highlight="socketio" />}
      />

      <Explain
        id="9-007"
        section={T1}
        phase="parts"
        title={<>ชั้นที่ 2 Engine.IO: ดูแล session</>}
        body={<>การคุยหนึ่งชุดของ browser หนึ่งตัวคือ session มีเลขชื่อ <B>sid</B> ชั้นนี้ส่ง <B>ping</B> ถามเป็นระยะว่ายังอยู่ไหม และเลือกทางส่ง</>}
        visual={<Stack step="layers" highlight="engine" />}
      />

      <Explain
        id="9-008"
        section={T1}
        phase="parts"
        title={<>ชั้นที่ 3 ทางส่ง: polling หรือ WebSocket</>}
        body={<>ชั้นล่างสุดคือทางที่ข้อมูลวิ่งจริง: HTTP polling แบบบท 02 หรือสาย WebSocket แบบบท 03 อย่างใดอย่างหนึ่ง</>}
        visual={<Stack step="layers" highlight="transport" />}
      />

      <Explain
        id="9-009"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: ความเข้าใจผิดที่เจอบ่อย</>}
        body={<>สไลด์ข้อผิดพลาดในบทนี้อ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="9-010"
        section={T1}
        phase="watchout"
        title={<>Socket.IO ไม่ใช่ WebSocket ธรรมดา</>}
        symptom={<><C>new WebSocket</C> ต่อไม่ติด</>}
        cause={<>browser พูด WebSocket ดิบ server รอแบบ Engine.IO จึงไม่รับ</>}
        fix={<>ใช้ library ของ Socket.IO (บท 12)</>}
        visual={<Stack step="layers" wrong="plain" />}
      />

      <Topic id="9-011" section={T2} title={<>{T2}</>} body={<>ก่อนมีสาย ต้องถามที่เคาน์เตอร์ก่อน</>} visual={<Handshake step="full" />} />

      <Explain
        id="9-012"
        section={T2}
        phase="know"
        title={<>เริ่มด้วย HTTP ธรรมดา</>}
        body={<>client ถาม <C>/socket.io/</C> แบบ HTTP ครั้งแรก เหมือนถามเคาน์เตอร์แล้วได้เลขคิว เลขนั้นคือ <B>sid</B></>}
        visual={<Handshake step="ask" />}
      />

      <Explain
        id="9-013"
        section={T2}
        phase="know"
        title={<>แล้วจึงย้ายไปสาย WebSocket</>}
        body={<>บาง proxy หรือ firewall ปิด WebSocket แต่ HTTP ผ่านได้แทบทุกที่ จึงเริ่มก่อน ถ้าเปิดสาย WebSocket ได้ก็ย้ายไป ถือ sid เดิม</>}
        visual={<Handshake step="upgrade" />}
      />

      <Explain
        id="9-014"
        section={T2}
        phase="parts"
        title={<>ต่อไป: ที่อยู่ของคำถาม และคำตอบ</>}
        body={<>สไลด์ถัดไปแกะที่อยู่ (เลข 1) แล้วอีก 2 สไลด์แกะคำตอบ (เลข 2)</>}
        visual={<Handshake step="numbered" />}
      />

      <Anatomy
        id="9-015"
        section={T2}
        phase="parts"
        title={<>เลข 1 ที่อยู่ของคำถามแรก</>}
        pieces={[
          { text: '/socket.io/', n: 1 },
          { text: '?EIO=4', n: 2 },
          { text: '&transport=polling', n: 3 },
        ]}
        items={[
          <>path ที่ Socket.IO รอฟัง มี <C>/</C> ปิดท้าย</>,
          <>รุ่นของ Engine.IO ที่ client ใช้</>,
          <>คำถามนี้ส่งแบบ HTTP polling</>,
        ]}
      />

      <Anatomy
        id="9-016"
        section={T2}
        phase="parts"
        title={<>เลข 2 คำตอบ (1/2): 0 และ sid</>}
        pieces={[
          { text: '0', n: 1 },
          { text: '{"sid":"HxDl…"', n: 2 },
          { text: ', …}' },
        ]}
        items={[
          <>ตัวแรกบอกชนิดข้อความ (packet): <C>0</C> = เปิด session แล้ว</>,
          <>เลขคิวที่คำถามต่อๆ ไปต้องแนบไปด้วย</>,
        ]}
      />

      <Anatomy
        id="9-017"
        section={T2}
        phase="parts"
        title={<>เลข 2 คำตอบ (2/2): upgrades และ ping</>}
        pieces={[
          { text: '"upgrades":["websocket"]', n: 1 },
          { text: ',' },
          { text: '"pingInterval":25000', n: 2 },
          { text: ',' },
          { text: '"pingTimeout":20000', n: 3 },
        ]}
        items={[
          <>ย้ายไปสาย WebSocket ได้</>,
          <>server เช็กสายทุก 25 วินาที</>,
          <>ไม่มีเสียงตอบใน 20 วินาที ถือว่าสายหลุด</>,
        ]}
      />

      <Example
        id="9-018"
        section={T2}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: sid ที่ไม่มีจริง</>}
        body={<><C>peekUnknown</C> แนบ <C>sid=nope</C> ไปด้วย server ไม่รู้จักเลขคิวนี้ จึงตอบว่า Session ID unknown</>}
        snippet="example"
        lines={[[22, 26]]}
      />

      <Error
        id="9-019"
        section={T2}
        phase="watchout"
        title={<>ลืม EIO=4</>}
        symptom={<>ได้ 400 และ <C>Unsupported protocol version</C></>}
        cause={<>ไม่บอกรุ่นของ Engine.IO server จึงไม่รู้จะคุยแบบไหน</>}
        fix={<>ใส่ <C>EIO=4</C> ในที่อยู่ทุกครั้ง</>}
        visual={<Handshake step="ask" wrong="noeio" />}
      />

      <Summary
        id="9-020"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>Socket.IO อยู่บน Engine.IO</>,
          <>เริ่มที่ polling ได้ sid แล้วย้ายไป WebSocket ถ้าได้</>,
          <>บท 10: gateway ฝั่ง server</>,
          <>แบบฝึก: <C>lessons/09-what-is-socketio</C></>,
        ]}
        visual={<Handshake step="upgrade" />}
      />

      <Sources
        id="9-021"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://socket.io/docs/v4/">Socket.IO Documentation: Introduction</A>,
          <A href="https://socket.io/docs/v4/how-it-works/">Socket.IO Documentation: How it works</A>,
          <A href="https://socket.io/docs/v4/engine-io-protocol/">Socket.IO Documentation: The Engine.IO protocol</A>,
        ]}
      />
    </Deck>
  );
}
