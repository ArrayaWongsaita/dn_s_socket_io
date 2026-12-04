import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary, Topic } from '../components';
import { PollClock } from '../visuals/part-02';
import { listings, meta, outputs } from './part-02.data';

const T1 = 'ถามซ้ำทุก N ms';
const T2 = 'ราคาของ polling';

export default function Part02() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="2-001"
        section="Opening"
        title={<>Polling: ถามซ้ำทุก N วินาที</>}
        body={<>จบบทนี้: ให้ browser ถามประกาศซ้ำเองทุก N วินาที และหยุดได้เมื่อไม่ต้องการ</>}
      />

      <Explain
        id="2-002"
        section="Opening"
        title={<>บทที่แล้ว: ถามแล้ว server ก็เงียบ</>}
        body={<>ประกาศเปลี่ยนหลังเราถาม ก็ไม่มีใครบอก ต้องกลับไปถามเองอีกครั้ง</>}
        visual={<PollClock step="known" />}
      />

      <Topic id="2-003" section={T1} title={<>ถามซ้ำทุก N ms</>} body={<>ms คือมิลลิวินาที: browser ถามเองทุกช่วง ไม่ต้องรอใครกด</>} visual={<PollClock step="every" />} />

      <Explain
        id="2-004"
        section={T1}
        phase="know"
        title={<>ถึงรอบก็ถามอีกครั้ง</>}
        body={<>browser ส่ง <C>GET /lesson02/notice</C> ซ้ำทุก N ms; server ตอบประกาศล่าสุดทุกครั้ง เรียกว่า <B>polling</B></>}
        visual={<PollClock step="trace" />}
      />

      <Explain
        id="2-005"
        section={T1}
        phase="know"
        title={<>ตั้งรอบครั้งเดียว มันเรียกให้เอง</>}
        body={<><C>setInterval</C> ตั้งรอบเดียวแล้วเรียกฟังก์ชันซ้ำทุก N ms; ครั้งแรกมาหลัง N ms ไม่ใช่ทันที</>}
        visual={<PollClock step="timer" />}
      />

      <Explain
        id="2-006"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 5 ส่วนของการถามซ้ำ</>}
        body={<>5 สไลด์ต่อไป: คำสั่ง, ฟังก์ชัน, ระยะเวลา, ค่าที่ได้คืน และตัวที่หยุดมัน</>}
        visual={<PollClock step="numbered" />}
      />

      <Anatomy
        id="2-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 คำสั่ง: setInterval(fn, ms)</>}
        pieces={[
          { text: 'setInterval(', n: 1 },
          { text: 'fn', n: 2 },
          { text: ', ' },
          { text: 'ms)', n: 3 },
        ]}
        items={[
          <>ตั้งรอบ เรียกฟังก์ชันซ้ำจนกว่าจะหยุด</>,
          <>ฟังก์ชันที่จะถูกเรียกทุก ms</>,
          <>ระยะห่างระหว่างรอบ เป็น ms</>,
        ]}
      />

      <Explain
        id="2-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 fn: ฟังก์ชันที่ถูกเรียกทุกครั้ง</>}
        body={<><C>setInterval</C> ไม่รู้จัก url หรือ fetch มันแค่เรียกฟังก์ชันที่เราให้ งานถามจึงอยู่ในฟังก์ชันนั้น</>}
        visual={<PollClock step="timer" highlight="fn" />}
      />

      <Explain
        id="2-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 ms: 1 แปลว่า 1 มิลลิวินาที</>}
        body={<>ตัวเลขนี้คือมิลลิวินาที ไม่ใช่วินาที: 1000 = 1 วินาที, 10000 = 10 วินาที</>}
        visual={<PollClock step="timer" highlight="ms" />}
      />

      <Explain
        id="2-010"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 id ของ timer: เก็บไว้หยุด</>}
        body={<><C>setInterval</C> คืน id มา เก็บลง state ช่อง <C>timer</C> ไว้หยุดภายหลัง</>}
        visual={<PollClock step="timer" highlight="id" />}
      />

      <Explain
        id="2-011"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 5 clearInterval: สั่งหยุด</>}
        body={<><C>clearInterval(timer)</C> ใน <C>stopPolling</C> ที่ให้มา ยกเลิก timer; หลังหยุดแล้วไม่มีรอบใหม่มาถามอีก</>}
        visual={<PollClock step="stopped" />}
      />

      <Example
        id="2-012"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: loadNotice</>}
        body={<>loadNotice ใน client.ts ขอประกาศหนึ่งครั้งด้วย fetch; setInterval จะเรียกฟังก์ชันนี้ซ้ำให้</>}
        snippet="example"
        lines={[[21, 24]]}
      />

      <Explain
        id="2-013"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดตอนเริ่ม polling</>}
        body={<>2 สไลด์ต่อไป: ข้อแรกถามครั้งเดียว ข้อสองถามไม่หยุด อ่านตามลำดับ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="2-014"
        section={T1}
        phase="watchout"
        title={<>ใส่ () ท้ายฟังก์ชัน</>}
        symptom={<>ถามครั้งเดียว ไม่มีรอบถัดไป</>}
        cause={<><C>loadNotice(url)</C> ถูกเรียกทันที ได้ <C>Promise</C> แทนฟังก์ชัน</>}
        fix={<>ส่งตัวฟังก์ชันเข้าไป ไม่ใช่ผลของการเรียก: ห่อด้วย <C>{'() => …'}</C></>}
        visual={<PollClock step="trace" wrong="call" />}
      />

      <Error
        id="2-015"
        section={T1}
        phase="watchout"
        title={<>ไม่เก็บ id จึงหยุดไม่ได้</>}
        symptom={<>หยุดแล้ว server ยังถูกถามทุก N ms</>}
        cause={<>ไม่มี id ให้ <C>clearInterval</C> เรียก</>}
        fix={<>เก็บ id ที่ <C>setInterval</C> คืนมา</>}
        visual={<PollClock step="stopped" wrong="forever" />}
      />

      <Topic id="2-016" section={T2} title={<>ราคาของ polling</>} body={<>ทุกครั้งที่ถามคือหนึ่ง request แม้คำตอบจะเหมือนเดิม</>} visual={<PollClock step="price" />} />

      <Explain
        id="2-017"
        section={T2}
        phase="know"
        title={<>ถาม 6 ครั้ง ได้ประกาศเดิม 6 ครั้ง</>}
        body={<>หนึ่งนาทีที่ถามทุก 10 วินาที = 6 request; requests ใน server เพิ่มทุกครั้ง แม้ประกาศไม่เปลี่ยน</>}
        visual={<PollClock step="price" highlight="old" />}
      />

      <Explain
        id="2-018"
        section={T2}
        phase="know"
        title={<>ของใหม่ช้าได้ถึง N ms</>}
        body={<>ประกาศเปลี่ยนหลังรอบล่าสุด เราเห็นตอนรอบถัดไป ช้าได้เกือบ N ms</>}
        visual={<PollClock step="late" />}
      />

      <Compare
        id="2-019"
        section={T2}
        phase="parts"
        title={<>ถามถี่ หรือ ถามห่าง</>}
        left={<>ถี่ <B>ทุก 1 วินาที</B> = 60 request ต่อนาที</>}
        right={<>ห่าง <B>ทุก 10 วินาที</B> = 6 request ต่อนาที</>}
        takeaway={<>ถี่ = ใหม่เร็วแต่เปลือง, ห่าง = ประหยัดแต่ช้า</>}
        visual={<PollClock step="spacing" />}
      />

      <Error
        id="2-020"
        section={T2}
        phase="watchout"
        title={<>ตั้ง N เล็กเกินไป</>}
        symptom={<>N = 10 ms = 100 request/วินาที แต่ประกาศเดิม</>}
        cause={<>ช้าได้ถึง N ms; ลด N = จ่ายเพิ่ม</>}
        fix={<>เลือก N ตามความสดที่ต้องการ</>}
        visual={<PollClock step="spacing" wrong="tooFast" />}
      />

      <Summary
        id="2-021"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ถามซ้ำด้วย <C>setInterval</C>, หยุดด้วย <C>clearInterval</C></>,
          <>ถี่เปลือง ห่างช้า ไม่มี N ที่ดี</>,
          <>บท 03: WebSocket: ต่อและรอให้สายเปิด</>,
          <>แบบฝึก: <C>lessons/02-polling</C></>,
        ]}
        visual={<PollClock step="late" />}
      />

      <Sources
        id="2-022"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval">MDN Web Docs: Window.setInterval()</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval">MDN Web Docs: Window.clearInterval()</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6202">RFC Editor: RFC 6202 §2.1 — Known Issues and Best Practices for the Use of Long Polling and Streaming in Bidirectional HTTP</A>,
        ]}
      />
    </Deck>
  );
}
