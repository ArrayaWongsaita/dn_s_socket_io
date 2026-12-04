import { A, Anatomy, B, C, Cover, Deck, Error, Example, Explain, Flow, Sources, Summary } from '../components';
import { AskAnswer } from '../visuals/part-01';
import { listings, meta, outputs } from './part-01.data';

const T1 = 'fetch: ถามหนึ่งครั้ง ตอบหนึ่งครั้ง';

export default function Part01() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover
        id="1-001"
        section="Opening"
        title={<>HTTP: ถามหนึ่งครั้ง ตอบหนึ่งครั้ง</>}
        body={<>จบบทนี้: ขอเวลาจาก server ด้วย <C>fetch</C> และรู้ว่าทำไม server เริ่มคุยกับ browser เองไม่ได้</>}
      />

      <Explain
        id="1-002"
        section="Opening"
        title={<>สิ่งที่คุณทำอยู่แล้ว</>}
        body={<>หน้า Next.js เรียก API ของ Nest ด้วย <C>fetch</C> แล้วได้ JSON กลับมา บทนี้จะดูสิ่งที่คุ้นเคยนี้ให้ชัดขึ้น</>}
        visual={<AskAnswer step="known" />}
      />

      <Explain
        id="1-003"
        section={T1}
        phase="know"
        title={<>ถามหนึ่งครั้ง ได้คำตอบหนึ่งครั้ง</>}
        body={<>เหมือนถามพนักงานที่เคาน์เตอร์: browser ส่ง <B>request</B> หนึ่งครั้ง server ส่ง <B>response</B> หนึ่งครั้ง แล้วจบ แบบนี้คือ <B>HTTP</B></>}
        visual={<AskAnswer step="trace" />}
      />

      <Explain
        id="1-004"
        section={T1}
        phase="know"
        title={<>ตอบเสร็จ server ก็เงียบ</>}
        body={<>HTTP เปิดทางคุยเฉพาะตอน browser ถาม ตอบเสร็จทางก็ปิด server มีข่าวใหม่จึงส่งเองไม่ได้ เหมือนพนักงานที่ไม่มีเบอร์เรา รอเรากลับมาถาม</>}
        visual={<AskAnswer step="silent" />}
      />

      <Explain
        id="1-005"
        section={T1}
        phase="parts"
        title={<>ต่อไป: 4 ส่วนของการถามหนึ่งครั้ง</>}
        body={<>4 สไลด์ต่อไปดูทีละส่วนตามเลขในภาพ: ที่อยู่, <C>fetch</C>, <C>await</C> และ <C>response.json()</C></>}
        visual={<AskAnswer step="numbered" />}
      />

      <Anatomy
        id="1-006"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 1 ที่อยู่: server + path ของ controller</>}
        pieces={[
          { text: '`' },
          { text: '${url}', n: 1 },
          { text: '/lesson01', n: 2 },
          { text: '/hello', n: 3 },
          { text: '`' },
        ]}
        items={[
          <>ที่อยู่ของ server ที่หน้าเว็บส่งมาให้</>,
          <>มาจาก <C>@Controller('lesson01')</C> ใน server.ts ของบท</>,
          <>มาจาก <C>@Get('hello')</C></>,
        ]}
      />

      <Explain
        id="1-007"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 2 fetch(url): ส่ง request หนึ่งครั้ง</>}
        body={<><C>fetch(url)</C> ส่ง request แบบ GET ไปที่ url นั้น แล้วคืน <B>Promise</B> ของ response คือสัญญาว่าคำตอบจะมาทีหลัง</>}
        visual={<AskAnswer step="trace" highlight="request" />}
      />

      <Explain
        id="1-008"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 3 await: รอจน response มาถึง</>}
        body={<><C>await</C> หยุดรอตรงนั้น บรรทัดถัดไปยังไม่ทำงาน พอ response มาถึงจึงไปต่อ</>}
        visual={<AskAnswer step="trace" highlight="response" waiting />}
      />

      <Anatomy
        id="1-009"
        section={T1}
        phase="parts"
        title={<>ส่วนที่ 4 response.json(): อ่านคำตอบเป็น object</>}
        pieces={[
          { text: 'const data = ' },
          { text: 'await', n: 1 },
          { text: ' ' },
          { text: 'response.json()', n: 2 },
        ]}
        items={[
          <>อ่านตัวคำตอบต้องรออีกครั้ง จึงมี <C>await</C> อีกตัว</>,
          <>แปลง JSON ที่ตอบมาเป็น object เช่น <C>{'{ message }'}</C></>,
        ]}
      />

      <Example
        id="1-010"
        section={T1}
        phase="example"
        title={<>ตัวอย่างที่ให้มา: loadGreeting</>}
        body={<>ถาม <C>/lesson01/hello</C> แล้วเก็บ <C>data.message</C> ลง state ผลรันจริงพิมพ์คำทักทายที่ server ตอบ</>}
        snippet="example"
        lines={[[26, 30]]}
      />

      <Explain
        id="1-011"
        section={T1}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อผิดพลาดที่เงียบ</>}
        body={<>2 สไลด์ต่อไป โค้ดไม่พังและไม่ throw แค่ได้ <C>undefined</C> เงียบๆ แต่ละข้ออ่านตามลำดับนี้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />

      <Error
        id="1-012"
        section={T1}
        phase="watchout"
        title={<>ลืม await หน้า response.json()</>}
        symptom={<><C>data.message</C> ได้ <C>undefined</C> ทั้งที่ server ตอบปกติ</>}
        cause={<>ไม่มี <C>await</C> จึงได้ Promise มาแทน object</>}
        fix={<>เขียน <C>await response.json()</C> ทุกครั้ง</>}
        visual={<AskAnswer step="trace" wrong="promise" />}
      />

      <Error
        id="1-013"
        section={T1}
        phase="watchout"
        title={<>path ไม่ตรงกับ controller</>}
        symptom={<>ได้ <C>undefined</C> แท็บ Network ขึ้น 404</>}
        cause={<>ไม่มี path <C>/lesson01/helo</C> server จึงตอบ 404</>}
        fix={<>เทียบ path กับ <C>@Controller</C> + <C>@Get</C> ใน server.ts</>}
        visual={<AskAnswer step="trace" wrong="path" />}
      />

      <Summary
        id="1-014"
        section="Closing"
        title={<>ทำได้แล้ว และบทถัดไป</>}
        items={[
          <>ขอข้อมูลด้วย <C>fetch</C> + <C>await response.json()</C></>,
          <>server เริ่มคุยเองไม่ได้ ต้องรอ browser ถาม</>,
          <>บท 02: ถามซ้ำทุก N วินาที</>,
          <>แบบฝึก: <C>lessons/01-fetch</C></>,
        ]}
        visual={<AskAnswer step="silent" />}
      />

      <Sources
        id="1-015"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN Web Docs: Using the Fetch API</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview">MDN Web Docs: An overview of HTTP</A>,
          <A href="https://docs.nestjs.com/controllers">NestJS Documentation: Controllers</A>,
        ]}
      />
    </Deck>
  );
}
