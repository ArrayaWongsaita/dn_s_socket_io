// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/03-ws-open/client.ts", code: "import { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\n// บท 03: WebSocket ต่อและรอให้สายเปิด (ฝั่ง client)\n//\n// ฝึก: new WebSocket, onopen\n//\n// WebSocket คือสายที่เปิดค้างไว้: ต่อครั้งเดียวแล้วส่งหากันได้ตลอด ไม่ต้องถามซ้ำแบบ polling\n// new WebSocket(url) คืนมาทันทีทั้งที่สายยังไม่เปิด: readyState 0 (CONNECTING) แล้วค่อยเป็น 1 (OPEN)\n// onopen คือจุดที่บอกว่า \"สายเปิดแล้ว\" เราจึงเริ่มส่งข้อความได้ตั้งแต่ตอนนั้น\n\ntype LessonState = {\n  socket: WebSocket | null; // สายที่ต่ออยู่ (null = ยังไม่เคยต่อ)\n  status: string; // ข้อความบอกสถานะของสาย ไว้แสดงบนหน้าเว็บ\n  describe: () => void;\n  connect: (url: string) => void;\n  close: () => void;\n};\n\nexport const useLesson = create<LessonState>((set, get) => ({\n  socket: null,\n  status: 'ยังไม่ต่อ',\n\n  // ตัวอย่าง: อ่าน readyState ของ socket แล้วแปลเป็นข้อความ\n  describe: () => {\n    const text: Record<number, string> = { 0: 'กำลังต่อ (CONNECTING)', 1: 'เปิดอยู่ (OPEN)', 2: 'ปิด', 3: 'ปิด' };\n    const socket = get().socket;\n    set({ status: socket ? text[socket.readyState] : 'ยังไม่ต่อ' });\n  },\n\n  connect: (url) => {\n    // ข้อ 1: เปิดสายไปที่ url แล้วรอให้สายเปิด\n    // แนวทาง: new WebSocket รับที่อยู่แบบ ws:// ; ตั้ง onopen ให้ทำงานตอนสายเปิดแล้ว\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n  },\n\n  close: () => get().socket?.close(),\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "readyState หลังสร้าง: กำลังต่อ (CONNECTING)" },
};
