import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AskAnswer } from '../visuals/part-01';
import { listings, meta, outputs } from './part-01.data';

const T1 = 'fetch: ถามหนึ่งครั้ง ตอบหนึ่งครั้ง';

export default function Part01() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="1-001" section="Opening" title={<>HTTP: ถามหนึ่งครั้ง ตอบหนึ่งครั้ง</>} body={<>จุดเริ่มของทุกอย่าง: เห็นก่อนว่า HTTP ทำอะไรไม่ได้</>} />

      <Objectives
        id="1-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>บอกได้ว่า HTTP คือ <B>ถามหนึ่งครั้ง ตอบหนึ่งครั้ง</B></>,
          <>ใช้ <C>fetch</C> ขอข้อมูลจาก server แล้วเก็บไว้ใน state</>,
        ]}
      />

      <Topic id="1-003" section={T1} title={<>{T1}</>} body={<>server ตอบได้ แต่เริ่มคุยเองไม่ได้</>} visual={<AskAnswer focus="done" />} />

      <Explain
        id="1-004"
        section={T1}
        phase="know"
        title={<>browser ถาม server ตอบ แล้วจบ</>}
        body={<>browser ส่ง <B>request</B> ไปหา server แล้วรอ <B>response</B> กลับมา ตอบเสร็จก็จบ ถ้าอยากรู้อะไรใหม่ ต้องถามอีกรอบ</>}
        visual={<AskAnswer focus="request" request="GET /lesson01/time" response="{ time }" />}
      />

      <Explain
        id="1-005"
        section={T1}
        phase="know"
        title={<>server เริ่มคุยเองไม่ได้</>}
        body={<>ระหว่างที่ browser ไม่ได้ถาม server ไม่มีทางส่งอะไรมาให้ นี่คือสิ่งที่คอร์สนี้จะค่อยๆ แก้ให้ได้</>}
        visual={<AskAnswer broken serverNote="มีข่าวใหม่" request="(ไม่มี)" requestNote="ไม่มีใครถาม" response="" />}
      />

      <Anatomy
        id="1-006"
        section={T1}
        phase="parts"
        title={<>fetch: ส่ง request แล้วรอ response</>}
        pieces={[
          { text: 'const response = ' },
          { text: 'await', n: 1 },
          { text: ' ' },
          { text: 'fetch', n: 2 },
          { text: '(' },
          { text: 'url', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>รอจน server ตอบ แล้วไปบรรทัดต่อไป</>,
          <>ส่ง request แบบ GET คืน Promise ของ response</>,
          <>ที่อยู่ที่จะถาม เช่น <C>/lesson01/hello</C></>,
        ]}
      />

      <Anatomy
        id="1-007"
        section={T1}
        phase="parts"
        title={<>response.json(): อ่านคำตอบเป็น object</>}
        pieces={[
          { text: 'const data = ' },
          { text: 'await', n: 1 },
          { text: ' response.' },
          { text: 'json', n: 2 },
          { text: '()' },
        ]}
        items={[
          <>อ่านตัวคำตอบต้องรออีกรอบ จึงมี <C>await</C></>,
          <>แปลง JSON ที่ server ตอบมาเป็น object เช่น <C>{'{ message: "..." }'}</C></>,
        ]}
      />

      <Example
        id="1-008"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: loadGreeting</>}
        body={<>ขอคำทักทายจาก server แล้ว <C>set</C> ลง state ผลที่พิมพ์ออกมาคือคำตอบจริงของ server</>}
        snippet="example"
        lines={[[26, 30]]}
      />

      <Error
        id="1-009"
        section={T1}
        phase="watchout"
        title={<>ลืม await ตอนอ่าน JSON</>}
        symptom={<>state ได้ <C>[object Promise]</C> หรือ <C>undefined</C></>}
        cause={<><C>response.json()</C> คืน Promise ไม่ใช่ข้อมูล</>}
        fix={<>เขียน <C>await</C> นำหน้าทุกครั้ง</>}
      />

      <Steps
        id="1-010"
        section="Closing"
        title={<>ลงมือทำบท 01</>}
        items={[
          <>เปิด <C>lessons/01-fetch/client.ts</C></>,
          <>ใต้ 👉 ลบ <C>todo(1)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 01</C></>,
          <><C>pnpm dev</C> แล้วเปิด <C>/lessons/01-fetch</C></>,
          <>ไฟล์อื่นให้มาแล้ว ไม่ต้องเปิด</>,
        ]}
      />

      <Explain
        id="1-011"
        section="Closing"
        title={<>อ่านผลรันอย่างไร</>}
        body={<><B>✓</B> ผ่านแล้ว · <B>↓</B> ยังไม่ทำ (ไม่นับว่าผิด) · <B>×</B> ผิด ข้อความใต้ชื่อข้อบอกว่าควรได้อะไร</>}
      />

      <Output id="1-012" section="Closing" title={<>ก่อนทำ: ข้อ 1 ขึ้นว่ายังไม่ทำ</>} body={<>ผลรันจริงบน branch main</>} snippet="runMain" />

      <Output id="1-013" section="Closing" title={<>ทำเสร็จ: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="1-014"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>HTTP: ถามหนึ่งครั้ง ตอบหนึ่งครั้ง</>,
          <><C>fetch</C> ส่ง request แล้ว <C>response.json()</C> อ่านคำตอบ</>,
          <>บท 02: ถามซ้ำทุก N วินาทีเพื่อให้ได้ของใหม่ (polling)</>,
        ]}
        visual={<AskAnswer focus="done" />}
      />

      <Sources
        id="1-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN: Using the Fetch API</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview">MDN: An overview of HTTP</A>,
        ]}
      />
    </Deck>
  );
}
