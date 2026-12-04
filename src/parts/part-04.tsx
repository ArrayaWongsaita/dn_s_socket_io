import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { Wire } from '../visuals/part-04';
import { listings, meta, outputs } from './part-04.data';

const T1 = 'send / onmessage: ข้อความวิ่งไปกลับในสาย';

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="4-001"
        section="Opening"
        title={<>WebSocket: ส่งและรับข้อความ</>}
        body={<>จบบทนี้: วางข้อความลงในสายที่เปิดไว้ด้วย <C>send</C> และรับข้อความที่กลับมาด้วย <C>onmessage</C></>}
      />

      <Explain
        id="4-002"
        section="Opening"
        title={<>สิ่งที่บท 03 ทิ้งไว้</>}
        body={<>สายเปิดค้างอยู่ สองฝั่งต่อถึงกันแล้ว ฝั่งไหนจะพูดเมื่อไหร่ก็ได้ แต่ยังไม่มีข้อความสักตัว</>}
        visual={<Wire step="open" />}
      />

      <Explain
        id="4-003"
        section={T1}
        phase="know"
        title={<>วางข้อความลงในสาย ได้ตัวเดิมกลับมา</>}
        body={<><C>send</C> วาง "สวัสดี" ลงในสาย server ตัวที่ให้มาเป็น echo: ได้อะไรก็ส่งตัวเดิมกลับมา browser จึงได้ผ่าน <C>onmessage</C></>}
        visual={<Wire step="round" />}
      />

      <Explain
        id="4-004"
        section={T1}
        phase="know"
        title={<>send ไม่รอคำตอบ คำตอบมาทีหลัง</>}
        body={<><C>send</C> คืน <C>undefined</C> แล้วโค้ดไปต่อทันที คำตอบมาถึง <C>onmessage</C> ในอีกจังหวะหนึ่ง</>}
        visual={<Wire step="later" />}
      />

      <Explain
        id="4-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของข้อความหนึ่งรอบ</>}
        body={<>3 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: <C>send</C> วางข้อความ, <C>onmessage</C> รับ, <C>event.data</C> คือตัวข้อความ</>}
        visual={<Wire step="numbered" />}
      />

      <Anatomy
        id="4-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 send(text): วางข้อความลงในสาย</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.send', n: 2 },
          { text: '(' },
          { text: 'text', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>สายที่เปิดอยู่ ตัวเดิมจากบท 03</>,
          <>ส่ง string ไป ไม่รอคำตอบ</>,
          <>OPEN เท่านั้น: CONNECTING โยน error · <C>close()</C> แล้วส่งถูกทิ้ง</>,
        ]}
      />

      <Anatomy
        id="4-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 onmessage: ช่องที่ browser เรียก</>}
        body={<>ทุกครั้งที่ข้อความมาถึง browser เรียกให้ เราไม่เรียก</>}
        pieces={[
          { text: 'socket', n: 1 },
          { text: '.onmessage', n: 2 },
          { text: ' = ' },
          { text: '(event) =>', n: 3 },
          { text: ' { … }' },
        ]}
        items={[
          <>สายที่เปิดอยู่</>,
          <>หนึ่งข้อความ หนึ่งครั้ง</>,
          <><C>event</C> คือก้อนเหตุการณ์</>,
        ]}
      />

      <Explain
        id="4-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 event.data: ตัวข้อความอยู่ในนั้น</>}
        body={<><C>event</C> คือ <C>MessageEvent</C> ทั้งก้อน ตัวข้อความอยู่ที่ <C>event.data</C> และเป็น string</>}
        visual={<Wire step="round" highlight="data" />}
      />

      <Example
        id="4-009"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: send</>}
        body={<>บรรทัดที่ไฮไลต์คือทางออกของข้อความ: หยิบ socket ที่เก็บไว้แล้วส่ง ผลรันจริงได้ echo กลับมา</>}
        snippet="example"
        lines={[[43, 44]]}
        highlight={[[44, 44]]}
      />

      <Explain
        id="4-010"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่ข้อความหายเงียบ ๆ</>}
        body={<>สองข้อต่อไปไม่ throw: แค่ได้ค่าที่อ่านไม่ออกหรือไม่มีข้อความมา อ่านตามนี้ทีละช่อง</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="4-011"
        section={T1}
        phase="watchout"
        title={<>เก็บ event แทน event.data</>}
        symptom={<><C>messages</C> ได้ <C>[object MessageEvent]</C> แทนข้อความ</>}
        cause={<><C>event</C> คือทั้งก้อน ตัวข้อความอยู่ใน <C>event.data</C></>}
        fix={<>ใส่ <C>event.data</C> ลงใน messages</>}
        visual={<Wire step="round" wrong="event" />}
      />

      <Error
        id="4-012"
        section={T1}
        phase="watchout"
        title={<>ตั้ง onmessage ช้าไป ข้อความนั้นหาย</>}
        symptom={<>ส่งแล้ว <C>messages</C> ว่าง เหมือน server ไม่ตอบ</>}
        cause={<>ข้อความมาถึงตอนยังไม่มี <C>onmessage</C> จึงหายไป</>}
        fix={<>ตั้ง <C>onmessage</C> ตั้งแต่ต่อสาย ก่อนส่ง</>}
        visual={<Wire step="later" wrong="nobody" />}
      />

      <Summary
        id="4-013"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ส่งด้วย <C>send</C> รับด้วย <C>onmessage</C> อ่านที่ <C>event.data</C></>,
          <>บท 05: WebSocket ฝั่ง server: echo</>,
          <>แบบฝึก: <C>lessons/04-ws-send</C></>,
        ]}
        visual={<Wire step="round" />}
      />

      <Sources
        id="4-014"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send">MDN Web Docs: WebSocket: send() method</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/message_event">MDN Web Docs: WebSocket: message event</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/MessageEvent/data">MDN Web Docs: MessageEvent: data</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications">MDN Web Docs: Writing WebSocket client applications</A>,
          <A href="https://websockets.spec.whatwg.org/">WHATWG: WebSockets, Living Standard</A>,
        ]}
      />
    </Deck>
  );
}
