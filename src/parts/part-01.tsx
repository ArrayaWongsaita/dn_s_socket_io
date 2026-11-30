import { A, Anatomy, B, Bars, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Focus, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { AskAnswer, Board, Bridge, Timeline } from '../visuals/part-01';
import { listings, meta, outputs } from './part-01.data';

const T1 = 'HTTP: ถาม 1 ครั้ง ตอบ 1 ครั้ง';
const POST = 'ส่ง JSON ด้วย POST';
const STORE = 'อ่านและอัปเดต zustand store';
const T2 = 'Polling: ถามซ้ำทุก N วินาที';
const T3 = 'ราคาของ polling';
const ROUTES = 'NestJS รับ request ที่ไหน';
const BOARD = 'NestJS เก็บกระดานประกาศที่ไหน';
const PAGE = 'หน้าเว็บเริ่ม polling อย่างไร';
const UI = 'หน้าเว็บรับค่าและแสดงผลอย่างไร';
const TEST = 'check เตรียมบททดสอบอย่างไร';
const ASSERT = 'check ดูอย่างไรว่าทำงานถูก';

export default function Part01() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      <Cover id="1-001" section="Opening" title={<>HTTP กับ polling</>} body={<>ก่อนจะมี WebSocket เว็บรู้ข่าวใหม่ได้อย่างไร</>} />

      <Objectives
        id="1-002"
        section="Opening"
        title={<>จบบทนี้คุณจะ…</>}
        items={[
          <>อธิบายได้ว่า HTTP คือการ <B>ถาม 1 ครั้ง ตอบ 1 ครั้ง</B></>,
          <>ทำ polling เองด้วย <C>fetch</C> และ <C>setInterval</C></>,
          <>บอกได้ว่าทำไม polling ทั้ง <B>ช้า</B> และ <B>เปลือง</B></>,
        ]}
      />

      <Focus
        id="1-003"
        section="Opening"
        title={<>กระดานประกาศของบทนี้</>}
        body={<>server มีประกาศอยู่อันเดียว ทุกแท็บเห็นร่วมกัน แท็บหนึ่งเขียนประกาศใหม่ แล้วอีกแท็บต้องรู้ให้เร็วที่สุด</>}
        visual={<Board />}
      />

      <Topic id="1-004" section={T1} title={<>{T1}</>} body={<>browser เป็นฝ่ายเริ่มเสมอ</>} visual={<AskAnswer />} />

      <Explain
        id="1-005"
        section={T1}
        phase="know"
        title={<>browser ถาม server ตอบ แล้วจบ</>}
        body={<>browser ส่ง <B>request</B> ไปขอประกาศ server ส่ง <B>response</B> กลับมาหนึ่งครั้ง แล้วการคุยครั้งนี้ก็จบ ไม่มีอะไรตามมาอีก</>}
        visual={<AskAnswer focus="done" />}
      />

      <Explain
        id="1-006"
        section={T1}
        phase="parts"
        title={<>request: ขออะไร ที่ไหน ส่งอะไรไป</>}
        body={<><B>method</B> บอกว่าทำอะไร (GET ขอดู, POST ส่งของไป) <B>path</B> บอกว่าที่ไหน ถ้ามี <B>body</B> เป็น JSON ต้องบอก <C>Content-Type</C> ด้วย</>}
        visual={<AskAnswer focus="request" request="POST /lesson01/notice" requestNote="Content-Type + body" response="{ text, version }" />}
      />

      <Explain
        id="1-007"
        section={T1}
        phase="parts"
        title={<>response: ผลเป็นอย่างไร และได้อะไรกลับมา</>}
        body={<><B>status</B> บอกผล เช่น 200 หรือ 201 สำเร็จ, 404 หา path ไม่เจอ <B>body</B> คือข้อมูลที่ <C>response.json()</C> แปลงให้</>}
        visual={<AskAnswer focus="response" request="POST /lesson01/notice" response="{ text, version }" responseNote="201" />}
      />

      <Example
        id="1-008"
        section={T1}
        phase="parts"
        title={<>fetch(url) ขอดูข้อมูลด้วย GET</>}
        body={<><C>await fetch(url)</C> ส่ง GET ไปที่ url แล้วคืน response; ที่ <C>client.ts:36</C> ใช้ใน <C>loadStats</C> และเป็นแบบให้ข้อ 1, 3</>}
        snippet="loadStats"
        lines={[[36, 36]]}
      />

      <Example
        id="1-009"
        section={T1}
        phase="parts"
        title={<>response.json() อ่านคำตอบเป็นข้อมูล</>}
        body={<><C>await response.json()</C> รออ่าน body แล้วแปลง JSON เป็นค่า JavaScript ใช้ใน <C>loadStats</C> ที่ <C>client.ts:37</C></>}
        snippet="loadStats"
        lines={[[36, 37]]}
      />

      <Example
        id="1-010"
        section={T1}
        phase="parts"
        title={<>async/await รอผลก่อนใช้ค่า</>}
        body={<><C>async</C> ทำให้ฟังก์ชันคืน Promise; <C>await</C> หยุดรอจน <C>fetch</C> ตอบ แล้วค่อยเอา response ไปใช้ ที่ <C>client.ts:35–36</C></>}
        snippet="loadStats"
        lines={[[35, 36]]}
      />

      <Code
        id="1-011"
        section={T1}
        phase="parts"
        title={<>template literal ต่อ path เข้ากับ baseUrl</>}
        body={<><C>{'`${baseUrl}/lesson01/stats`'}</C> เอาค่าในตัวแปรมาต่อเป็นข้อความเดียว ใช้ที่ <C>client.ts:36</C> และ log ที่ <C>page.tsx:22</C></>}
        snippet="loadStats"
        lines={[[36, 36]]}
      />

      <Example
        id="1-012"
        section={T1}
        phase="example"
        title={<>ในโค้ด: action loadStats</>}
        body={<><C>loadStats</C> ต่อ path ของสถิติเข้ากับ <C>baseUrl</C> แล้วเก็บคำตอบลง <C>stats</C> ให้หน้าเว็บอ่าน</>}
        snippet="loadStats"
        lines={[[35, 38]]}
      />

      <Topic
        id="1-013"
        section={POST}
        title={<>{POST}</>}
        body={<>ส่งข้อความไป แล้วอ่านประกาศที่ server บันทึก</>}
        visual={<AskAnswer focus="request" request="POST /lesson01/notice" response="{ text, version }" />}
      />

      <Anatomy
        id="1-014"
        section={POST}
        phase="parts"
        title={<>POST: ส่งของไปกับ fetch</>}
        body={<>action <C>post</C> เพิ่ม option ที่สอง ที่ <C>client.ts:50–52</C></>}
        pieces={[
          { text: 'fetch', n: 1 },
          { text: '(' },
          { text: 'url', n: 2 },
          { text: ', { ' },
          { text: 'method', n: 3 },
          { text: ', ' },
          { text: 'headers', n: 4 },
          { text: ', ' },
          { text: 'body', n: 5 },
          { text: ' })' },
        ]}
        items={[
          <>เรียกไปที่ <C>url</C></>,
          <>ที่อยู่ที่ส่งไป</>,
          <><C>'POST'</C> เขียนของใหม่</>,
          <>body เป็น JSON</>,
          <>ข้อมูลที่ส่ง</>,
        ]}
      />

      <Explain
        id="1-015"
        section={POST}
        phase="parts"
        title={<>method เลือกวิธีของ request</>}
        body={<><C>{'{ method: verb }'}</C> ใส่ใน options ของ <C>fetch</C> ใช้ค่า <C>POST</C> เพื่อส่งประกาศใหม่ที่ <C>client.ts:50–52</C> (<C>post</C> ข้อ 2)</>}
      />

      <Explain
        id="1-016"
        section={POST}
        phase="parts"
        title={<>headers บอกชนิดของ body</>}
        body={<><C>{'{ headers: { headerName: value } }'}</C> ใช้ <C>Content-Type</C> ค่า <C>application/json</C> ให้ server อ่าน JSON ที่ <C>client.ts:50–52</C> (<C>post</C> ข้อ 2)</>}
      />

      <Explain
        id="1-017"
        section={POST}
        phase="parts"
        title={<>body ใส่ข้อมูลที่จะส่ง</>}
        body={<><C>{'{ body: payload }'}</C> ใส่ข้อมูลไปกับ request; บทนี้ส่งข้อความ JSON ใน options ของ <C>fetch</C> ที่ <C>client.ts:50–52</C> (<C>post</C> ข้อ 2)</>}
      />

      <Explain
        id="1-018"
        section={POST}
        phase="parts"
        title={<>JSON.stringify(value) ทำให้ส่งเป็น JSON ได้</>}
        body={<><C>{'JSON.stringify(value)'}</C> แปลง object เป็นข้อความ JSON ก่อนใส่ใน body ที่ <C>client.ts:50–52</C> (<C>post</C> ข้อ 2)</>}
      />

      <Error
        id="1-019"
        section={POST}
        phase="watchout"
        title={<>POST แล้วประกาศกลายเป็น "(ว่าง)"</>}
        symptom={<>server เก็บเป็น "(ว่าง)"</>}
        cause={<>ไม่บอก <C>Content-Type</C> server เลยอ่าน body ไม่ออก</>}
        fix={<>บอกใน headers ว่าเป็น JSON</>}
        visual={<AskAnswer broken request="POST /lesson01/notice" requestNote="ไม่มี Content-Type" response="{ text: '(ว่าง)' }" serverNote="(ว่าง)" />}
      />

      <Topic
        id="1-020"
        section={STORE}
        title={<>{STORE}</>}
        body={<>เก็บค่าที่หน้าเว็บใช้และ action ไว้ที่เดียว</>}
        visual={<Flow steps={["page.tsx", "useLesson", "server.ts"]} highlight={1} />}
      />

      <Code
        id="1-021"
        section={STORE}
        phase="know"
        title={<>client.ts คือ zustand store ของบทนี้</>}
        body={<>state มี notice, asked, changed, stats, timer · loadStats คือตัวอย่าง · load ข้อ 1, post ข้อ 2, startPolling ข้อ 3</>}
        snippet="store"
        lines={[[14, 25]]}
      />

      <Code
        id="1-022"
        section={STORE}
        phase="parts"
        title={<>create สร้าง store พร้อม action</>}
        body={<><C>{'create<State>()(init)'}</C> รับฟังก์ชันที่คืน state และ actions; <C>useLesson</C> ได้ <C>set</C> กับ <C>get</C> ใน <C>client.ts:27</C></>}
        snippet="store"
        lines={[[27, 32]]}
      />

      <Example
        id="1-023"
        section={STORE}
        phase="parts"
        title={<>set(partial) อัปเดตเฉพาะช่องที่ส่ง</>}
        body={<><C>set(partial)</C> รวมค่ากับ state เดิม ใช้ใน <C>loadStats</C> ที่ <C>client.ts:37</C>; ถ้าคิดจากค่าเดิมใช้ <C>set(previous =&gt; partial)</C></>}
        snippet="loadStats"
        lines={[[35, 38]]}
      />

      <Code
        id="1-024"
        section={STORE}
        phase="parts"
        title={<>get() อ่านค่าล่าสุดใน store</>}
        body={<><C>get()</C> อ่าน state ณ ตอนเรียก <C>stopPolling</C> ใช้ดึง timer ที่ <C>client.ts:70</C>; ข้อ 3 ใช้เทียบประกาศเดิม</>}
        snippet="store"
        lines={[[69, 73]]}
      />

      <Topic id="1-025" section={T2} title={<>{T2}</>} body={<>ถามเป็นรอบ แม้คำตอบยังเหมือนเดิม</>} visual={<Timeline />} />

      <Focus
        id="1-026"
        section={T2}
        phase="know"
        title={<>server เริ่มพูดเองไม่ได้</>}
        body={<>แท็บ A ส่งประกาศใหม่แล้ว แต่ server ไม่มีทางบอกแท็บ B จนกว่าแท็บ B จะถามมาเอง</>}
        visual={<Board highlight="blocked" />}
      />

      <Explain
        id="1-027"
        section={T2}
        phase="know"
        title={<>polling: ถามซ้ำแล้วดูว่าเปลี่ยนไหม</>}
        body={<>แท็บ B ถามประกาศทุก 3 วินาที คำตอบส่วนใหญ่เหมือนเดิม พอ <C>version</C> เปลี่ยน ก็รู้ว่ามี <B>ของใหม่</B></>}
        visual={<Timeline newAt={4} caption="version 0 → 1" />}
      />

      <Explain
        id="1-028"
        section={T2}
        phase="parts"
        title={<>setInterval: ตั้งจังหวะถามซ้ำ</>}
        body={<><C>setInterval(fn, ms)</C> เรียก fn ซ้ำทุก ms คืนตัวจับเวลาไว้ให้หยุดได้ ใช้ใน <C>startPolling</C> ข้อ 3 ที่ <C>client.ts:61–63</C></>}
        visual={<Timeline mode="ticks" newAt={4} />}
      />

      <Explain
        id="1-029"
        section={T2}
        phase="parts"
        title={<>เทียบ version ด้วย get().notice</>}
        body={<>ข้อ 3 (<C>client.ts:61–63</C>) ทุกคำตอบเพิ่ม asked; ถ้า version เปลี่ยนหรือยังไม่มีประกาศเดิม ให้เพิ่ม changed</>}
        visual={<Timeline mode="changed" newAt={4} />}
      />

      <Explain
        id="1-030"
        section={T2}
        phase="parts"
        title={<>clearInterval: สั่งหยุด timer</>}
        body={<><C>clearInterval(id)</C> หยุดรอบถัดไปใน <C>stopPolling</C> ที่ <C>client.ts:69–72</C> แล้วล้าง timer; request ที่ส่งไปแล้วอาจยังตอบกลับ</>}
        visual={<Timeline mode="stop" newAt={5} />}
      />

      <Error
        id="1-031"
        section={T2}
        phase="watchout"
        title={<>ลืมหยุด: log ถามเบิ้ล</>}
        symptom={<>ออกจากหน้าแล้วยังถาม หรือถามเบิ้ล</>}
        cause={<>ไม่มี timer เดิมให้หยุดตอน effect เริ่มรอบใหม่</>}
        fix={<>เก็บ timer ใน state ให้ action หยุดเรียกใช้ได้</>}
        visual={<Timeline mode="double" newAt={4} />}
      />

      <Topic id="1-032" section={T3} title={<>{T3}</>} body={<>ช้า และเปลือง</>} visual={<Timeline mode="wait" newAt={2} />} />

      <Explain
        id="1-033"
        section={T3}
        phase="know"
        title={<>ช้า: ของใหม่ต้องรอรอบถัดไป</>}
        body={<>ประกาศใหม่เกิดหลังเพิ่งถามไป ต้องรอจนถึงรอบหน้า ถามทุก 3 วินาทีจึงอาจรอเกือบ <B>3 วินาที</B> กว่าจะถามอีก</>}
        visual={<Timeline mode="wait" newAt={2} />}
      />

      <Explain
        id="1-034"
        section={T3}
        phase="know"
        title={<>เปลือง: คำตอบส่วนใหญ่เหมือนเดิม</>}
        body={<>ถ้าเห็นประกาศเดิมแล้ว ใน 1 นาทีถาม 20 ครั้ง เมื่อได้ของใหม่ 1 ครั้ง อีก 19 ครั้งเสียเปล่า แต่ละแท็บก็ถามเอง</>}
        visual={<Bars bars={[{ label: 'ถามทั้งหมด', value: 20 }, { label: 'ได้ของใหม่', value: 1 }]} />}
      />

      <Compare
        id="1-035"
        section={T3}
        phase="example"
        title={<>ถามถี่ หรือ ถามห่าง</>}
        left={<><B>ทุก 1 วินาที</B>: รู้ไวขึ้น แต่ถาม 60 ครั้งต่อนาที</>}
        right={<><B>ทุก 5 วินาที</B>: ถามน้อยลง แต่รอรอบถัดไปได้ถึง 5 วินาที</>}
        takeaway={<>แก้ได้ทีละด้าน เพราะ server บอกเองไม่ได้</>}
        visual={<Timeline count={12} newAt={7} caption="ถี่ = request เยอะ" />}
      />

      <Topic
        id="1-036"
        section={ROUTES}
        title={<>{ROUTES}</>}
        body={<>Nest เลือก method จาก path และชนิดของ request</>}
        visual={<AskAnswer />}
      />

      <Code
        id="1-037"
        section={ROUTES}
        phase="know"
        title={<>ฝั่ง server เขียนไว้ให้แล้ว</>}
        body={<>controller ของกระดานมีสาม route แต่ละ method ตอบด้วยค่าที่ return</>}
        snippet="server"
        lines={[[26, 27], [32, 33], [39, 40]]}
      />

      <Code
        id="1-038"
        section={ROUTES}
        phase="parts"
        title={<>@Controller(prefix) ตั้ง path นำหน้า</>}
        body={<><C>@Controller(prefix)</C> ตั้ง path ร่วมของทุก route ใน class ที่ <C>server.ts:22</C> จึงเริ่มด้วย <C>/lesson01</C></>}
        snippet="server"
        lines={[[22, 24]]}
      />

      <Example
        id="1-039"
        section={ROUTES}
        phase="parts"
        title={<>@Get(path) รับ GET ตาม path</>}
        body={<><C>@Get(path)</C> ผูก GET กับ method: <C>read</C> นับแล้วคืนประกาศ (<C>server.ts:26–29</C>); <C>stats</C> คืน requests กับ version (<C>:39–41</C>)</>}
        snippet="serverStats"
        lines={[[26, 30], [39, 42]]}
      />

      <Code
        id="1-040"
        section={ROUTES}
        phase="parts"
        title={<>@Post(path) รับ POST ตาม path</>}
        body={<><C>@Post(path)</C> ผูก POST กับ method <C>write</C> ที่ <C>server.ts:32</C> จึงใช้ path เดียวกับ GET ได้</>}
        snippet="server"
        lines={[[32, 33]]}
      />

      <Code
        id="1-041"
        section={ROUTES}
        phase="parts"
        title={<>@Body() รับข้อมูลจาก request</>}
        body={<><C>@Body() value</C> ให้ Nest ส่ง body มาเป็น argument ใช้ที่ <C>server.ts:33</C> แล้ว <C>write</C> อ่าน <C>text</C></>}
        snippet="server"
        lines={[[32, 33]]}
      />

      <Example
        id="1-042"
        section={ROUTES}
        phase="example"
        title={<>trim + typeof: รับเฉพาะข้อความที่ใช้ได้</>}
        body={<><C>typeof body?.text === 'string'</C> กันค่าที่ไม่ใช่ข้อความ; <C>trim()</C> ตัดช่องว่าง แล้วเพิ่ม <C>version</C> ขึ้น 1 ที่ <C>server.ts:34–35</C></>}
        snippet="serverPost"
        lines={[[33, 37]]}
      />

      <Topic
        id="1-043"
        section={BOARD}
        title={<>{BOARD}</>}
        body={<>หลายแท็บเรียก controller ที่ใช้กระดานเดียวกัน</>}
        visual={<Board />}
      />

      <Code
        id="1-044"
        section={BOARD}
        phase="know"
        title={<>@Injectable + constructor: Nest สร้างให้</>}
        body={<><C>@Injectable()</C> บอกว่า Nest สร้าง class นี้ได้; <C>constructor(private readonly x: T)</C> ขอ instance มาใช้ ที่ <C>server.ts:16–24</C></>}
        snippet="server"
        lines={[[16, 24]]}
      />

      <Code
        id="1-045"
        section={BOARD}
        phase="parts"
        title={<>@Module(options) รวมส่วนของบท</>}
        body={<><C>@Module(options)</C> ประกาศ class ต่าง ๆ ใน module ที่ <C>server.ts:45–46</C>; ทั้ง dev และ check โหลด <C>Lesson01Module</C></>}
        snippet="server"
        lines={[[45, 46]]}
      />

      <Code
        id="1-046"
        section={BOARD}
        phase="parts"
        title={<>controllers กับ providers ลงทะเบียนอะไร</>}
        body={<><C>{'{ controllers: [C], providers: [P] }'}</C> ให้ Nest เปิด route และสร้าง provider ที่ <C>server.ts:45</C></>}
        snippet="server"
        lines={[[45, 46]]}
      />

      <Topic
        id="1-047"
        section={PAGE}
        title={<>{PAGE}</>}
        body={<>เปิดหน้าแล้วเริ่มถาม เปลี่ยนช่วงหรือออกจากหน้าก็หยุดรอบเดิม</>}
        visual={<Timeline mode="stop" newAt={5} />}
      />

      <Code
        id="1-048"
        section={PAGE}
        phase="know"
        title={<>"use client" เปิดทางให้หน้าใช้ hook</>}
        body={<><C>"use client"</C> วางบนสุดก่อน import ที่ <C>page.tsx:1</C> ให้หน้านี้เป็น Client Component ที่ใช้ state และ event ได้</>}
        snippet="page"
        lines={[[1, 3]]}
      />

      <Code
        id="1-049"
        section={PAGE}
        phase="parts"
        title={<>useLesson() ให้หน้าอ่าน state และ action</>}
        body={<><C>useLesson()</C> อ่านและติดตาม store ที่ <C>page.tsx:13–14</C>; <C>API_URL</C> import จาก <C>@/lib/config</C> ที่ <C>page.tsx:5</C></>}
        snippet="page"
        lines={[[12, 14]]}
      />

      <Code
        id="1-050"
        section={PAGE}
        phase="parts"
        title={<>useState เก็บช่องพิมพ์และช่วงถาม</>}
        body={<><C>useState(initial)</C> คืนค่ากับฟังก์ชันเปลี่ยนค่า ที่ <C>page.tsx:15–16</C> เริ่มถามทุก 3,000 ms และช่องพิมพ์ว่าง</>}
        snippet="page"
        lines={[[15, 16]]}
      />

      <Code
        id="1-051"
        section={PAGE}
        phase="parts"
        title={<>useEffect เริ่มหรือหยุด polling ตามหน้า</>}
        body={<><C>useEffect(setup, deps)</C> ที่ <C>page.tsx:21–25</C> เริ่มถาม; พอช่วงเปลี่ยนหรือออกจากหน้า React เรียก cleanup <C>stopPolling</C> ก่อน</>}
        snippet="page"
        lines={[[21, 25]]}
      />

      <Code
        id="1-052"
        section={PAGE}
        phase="parts"
        title={<>useRef จำ version ล่าสุดที่ log เห็น</>}
        body={<><C>useRef(initial)</C> จำค่าผ่าน <C>.current</C> โดยไม่ render ใหม่ ที่ <C>page.tsx:18,30–31</C>; ใช้เทียบ version กับ log บรรทัดก่อน</>}
        snippet="page"
        lines={[[18, 18], [28, 32]]}
      />

      <Code
        id="1-053"
        section={PAGE}
        phase="parts"
        title={<>useLog เพิ่มบรรทัดให้ EventLog</>}
        body={<><C>useLog()</C> ที่ <C>page.tsx:17</C> คืน entries, add, clear; <C>add(kind, text)</C> เพิ่ม log ที่ <C>:22</C>; <C>EventLog</C> แสดงและส่งต่อปุ่มล้างที่ <C>:77</C></>}
        snippet="page"
        lines={[[17, 17], [22, 22], [77, 77]]}
      />

      <Topic
        id="1-054"
        section={UI}
        title={<>{UI}</>}
        body={<>ลองเขียนประกาศ เปลี่ยนช่วงถาม และดูสถิติ</>}
        visual={<Board />}
      />

      <Explain
        id="1-055"
        section={UI}
        phase="know"
        title={<>onChange เก็บค่าที่เพิ่งเปลี่ยน</>}
        body={<><C>onChange={'{handler}'}</C> เรียกตอนค่าเปลี่ยน; อ่าน <C>event.target.value</C> แล้ว <C>Number(...)</C> แปลง select เป็นตัวเลข ที่ <C>page.tsx:51,58</C></>}
      />

      <Code
        id="1-056"
        section={UI}
        phase="parts"
        title={<>map สร้างตัวเลือกช่วงถาม</>}
        body={<><C>values.map(render)</C> สร้าง option จาก ms ที่ <C>page.tsx:59–63</C>; <C>{'key={ms}'}</C> ให้ React รู้ว่าตัวไหนคือตัวไหน</>}
        snippet="page"
        lines={[[59, 63]]}
      />

      <Code
        id="1-057"
        section={UI}
        phase="parts"
        title={<>onClick เรียก action เมื่อกดปุ่ม</>}
        body={<><C>onClick={'{handler}'}</C> ที่ <C>page.tsx:52</C> เรียก <C>send</C>: รอ POST, จด version ที่ตอบกลับ แล้วล้างช่องพิมพ์ <C>(:36–41)</C></>}
        snippet="page"
        lines={[[36, 41]]}
      />

      <Code
        id="1-058"
        section={UI}
        phase="parts"
        title={<>Math.round ปัดเปอร์เซ็นต์เสียเปล่า</>}
        body={<><C>Math.round(x)</C> ปัดเป็นจำนวนเต็ม ที่ <C>page.tsx:67–68</C> ใช้ (asked − changed) ÷ asked × 100 เมื่อ asked มากกว่า 0</>}
        snippet="page"
        lines={[[67, 68]]}
      />

      <Code
        id="1-059"
        section={UI}
        phase="parts"
        title={<>&& กับ ? : แสดงผลตามเงื่อนไข</>}
        body={<><C>{'condition && <Node />'}</C> แสดงเมื่อเงื่อนไขจริง; <C>{'condition ? a : b'}</C> เลือกอย่างหนึ่ง ใช้ที่ <C>page.tsx:48,68</C></>}
        snippet="page"
        lines={[[66, 68]]}
      />

      <Code
        id="1-060"
        section={UI}
        phase="example"
        title={<>ปุ่มสถิติถามยอดรวมจาก server</>}
        body={<>กดแล้วเรียก <C>loadStats(API_URL)</C> ที่ <C>page.tsx:71</C>; ถ้าได้ <C>stats</C> จะแสดง requests และ changes ที่ <C>:74</C></>}
        snippet="page"
        lines={[[71, 74]]}
      />

      <Topic
        id="1-061"
        section={TEST}
        title={<>{TEST}</>}
        body={<>เริ่มด้วย server ของบท แล้วคืนค่าให้แต่ละ test</>}
        visual={<Flow steps={["เปิด server", "รัน test", "เก็บกวาด"]} />}
      />

      <Code
        id="1-062"
        section={TEST}
        phase="know"
        title={<>exercises สร้าง test จากเลขข้อ</>}
        body={<><C>exercises(import.meta.url, ['client.ts'])</C> คืน <C>exercise(n, name, fn)</C>; kit ใช้ URL หาไฟล์โจทย์ และข้ามข้อที่ยังมี <C>todo(n)</C></>}
        snippet="check"
        lines={[[7, 7], [36, 38]]}
      />

      <Code
        id="1-063"
        section={TEST}
        phase="parts"
        title={<>beforeAll เปิด server หนึ่งครั้ง</>}
        body={<><C>beforeAll(fn)</C> รันก่อนทุก test; <C>startLesson(Module)</C> เปิด Nest ของบทบนพอร์ตว่าง คืน app, url, close ที่ <C>check.test.ts:11–13</C></>}
        snippet="check"
        lines={[[11, 13]]}
      />

      <Code
        id="1-064"
        section={TEST}
        phase="parts"
        title={<>beforeEach ตั้งกระดานใหม่ทุก test</>}
        body={<><C>beforeEach(fn)</C> รันก่อนแต่ละ test; <C>app.get(Token)</C> ดึง provider มารีเซ็ตประกาศและยอด GET ที่ <C>check.test.ts:14–18</C></>}
        snippet="check"
        lines={[[14, 18]]}
      />

      <Code
        id="1-065"
        section={TEST}
        phase="parts"
        title={<>afterEach หยุด timer แล้วคืน store</>}
        body={<><C>afterEach(fn)</C> รันหลังแต่ละ test; <C>store.setState(state, true)</C> แทน state ทั้งก้อน (true = แทนทั้งหมด) ที่ <C>check.test.ts:19–22</C></>}
        snippet="check"
        lines={[[19, 22]]}
      />

      <Code
        id="1-066"
        section={TEST}
        phase="parts"
        title={<>afterAll ปิด server เมื่อจบชุดทดสอบ</>}
        body={<><C>afterAll(fn)</C> รันเมื่อ test จบครบ; <C>server.close()</C> ปิด Nest app ที่ <C>check.test.ts:23</C></>}
        snippet="check"
        lines={[[23, 23]]}
      />

      <Example
        id="1-067"
        section={TEST}
        phase="example"
        title={<>it ตั้งชื่อ test ของตัวอย่าง</>}
        body={<><C>it(name, fn)</C> ลงทะเบียน test ที่ <C>check.test.ts:28</C>; <C>console.log(label, value)</C> ที่ <C>:32</C> พิมพ์ stats ที่อ่านได้</>}
        snippet="checkStats"
        lines={[[28, 33]]}
      />

      <Topic
        id="1-068"
        section={ASSERT}
        title={<>{ASSERT}</>}
        body={<>เทียบค่าที่ได้จริงกับสิ่งที่แต่ละข้อต้องทำ</>}
        visual={<Flow steps={["ตั้งค่า", "เรียก action", "ตรวจผล"]} highlight={2} />}
      />

      <Example
        id="1-069"
        section={ASSERT}
        phase="know"
        title={<>getState() เรียก action จาก test ได้</>}
        body={<><C>store.getState()</C> อ่าน state นอก React ที่ <C>check.test.ts:37–40</C> ตั้งประกาศบน server แล้วเรียก <C>load</C> ก่อนอ่านค่าใน store</>}
        snippet="checkLoad"
        lines={[[36, 40]]}
      />

      <Example
        id="1-070"
        section={ASSERT}
        phase="parts"
        title={<>expect().toEqual() เทียบค่าข้างใน object</>}
        body={<><C>expect(actual).toEqual(expected)</C> เทียบข้อมูลทุกช่อง ข้อ 2 ดูทั้งคำตอบจาก <C>post</C> กับ state (<C>check.test.ts:45–54</C>)</>}
        snippet="checkPost"
        lines={[[45, 48], [50, 54]]}
      />

      <Code
        id="1-071"
        section={ASSERT}
        phase="parts"
        title={<>subscribe(listener) จดทุกรอบที่ถามสำเร็จ</>}
        body={<><C>store.subscribe(fn)</C> ฟังทุกครั้งที่ state เปลี่ยน; callback จด tick ที่ <C>:66</C>; <C>unsubscribe()</C> เลิกฟังใน finally ที่ <C>:97</C></>}
        snippet="check"
        lines={[[63, 65], [67, 67], [96, 98]]}
      />

      <Code
        id="1-072"
        section={ASSERT}
        phase="parts"
        title={<>sleep(ms) ให้ polling มีเวลาทำงาน</>}
        body={<><C>await sleep(ms)</C> รอตามเวลา ที่ <C>check.test.ts:69–76</C> เริ่มถามทุก 50 ms รอแล้วเปลี่ยนประกาศ จากนั้นหยุดและเผื่อเวลารอคำตอบค้าง</>}
        snippet="check"
        lines={[[69, 76]]}
      />

      <Explain
        id="1-073"
        section={ASSERT}
        phase="parts"
        title={<>toBeGreaterThanOrEqual(n) เช็กจำนวนขั้นต่ำ</>}
        body={<><C>expect(actual).toBeGreaterThanOrEqual(n)</C> ที่ <C>check.test.ts:78–81</C> เช็กว่าถามอย่างน้อย 6 รอบ แม้จังหวะ timer ขยับได้</>}
      />

      <Example
        id="1-074"
        section={ASSERT}
        phase="example"
        title={<>toBe(value) เช็กค่าที่ต้องตรงกัน</>}
        body={<><C>expect(actual).toBe(value)</C> เช็กค่าตรงกัน ที่ <C>check.test.ts:92–95</C> ยอด GET ต้องคงเดิมหลังหยุด</>}
        snippet="checkPolling"
        lines={[[92, 92], [93, 93], [95, 95]]}
      />

      <Steps
        id="1-075"
        section="Closing"
        title={<>แต่ละข้อใช้คำสั่งไหน</>}
        items={[
          <>ข้อ 1 · GET + json (สไลด์ 8–9)</>,
          <>ข้อ 2 · POST + JSON (14–18)</>,
          <>ข้อ 3 · timer + version (28–30), <C>set(updater)</C> (23)</>,
        ]}
      />

      <Steps
        id="1-076"
        section="Closing"
        title={<>ลงมือทำบท 01</>}
        items={[
          <>เปิด <C>client.ts</C> + <C>server.ts</C> ใน <C>lessons/01-http-polling/</C></>,
          <>ใต้ 👉 แต่ละข้อ ลบ <C>todo(N)</C> แล้วเขียน</>,
          <>รัน <C>pnpm chapter 01</C></>,
          <>รัน <C>pnpm dev</C> เปิดบท 01 สองแท็บ</>,
        ]}
      />

      <Output id="1-077" section="Closing" title={<>ก่อนทำ: ข้อที่ยังไม่ทำขึ้นว่า skipped</>} body={<><C>pnpm chapter NN</C> ตรวจบทที่ระบุ รอบนี้รัน <C>pnpm chapter 01</C> บน main ตัวอย่างผ่านและข้ามข้อที่ยังมี todo</>} snippet="runMain" />

      <Output id="1-078" section="Closing" title={<>ทำครบแล้ว: ผ่านทุกข้อ</>} body={<>ผลรันจริงบน branch solutions</>} snippet="runSolutions" />

      <Summary
        id="1-079"
        section="Closing"
        title={<>สรุป และบทถัดไป</>}
        items={[
          <>HTTP: ถามครั้งเดียว ตอบครั้งเดียว</>,
          <>polling: ถามซ้ำ เทียบ version</>,
          <>ถามถี่ก็เปลือง ถามห่างก็ช้า</>,
          <>บท 02: WebSocket ให้ server ส่งเองได้</>,
        ]}
        visual={<Bridge />}
      />

      <Sources
        id="1-080"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview">MDN: An overview of HTTP</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch">MDN: Using the Fetch API</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval">MDN: setInterval()</A>,
          <A href="https://react.dev/reference/react/StrictMode">React: StrictMode</A>,
          <A href="https://www.rfc-editor.org/rfc/rfc6202">RFC 6202: Long Polling</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API">MDN: The WebSocket API</A>,
        ]}
      />
    </Deck>
  );
}
