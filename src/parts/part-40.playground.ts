// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/40-multi-namespace/client.ts", code: "// บท 40: ต่อหลายช่องในสายเดียว (ฝั่ง client)\n// ฝึก: io() สองครั้งกับ url เดียวกัน คนละ namespace\n// หนึ่งหน้าต่อได้หลาย namespace พร้อมกัน\n// socket ที่ชี้ server เดียวกันใช้ Manager ร่วมกัน (สายเดียว)\n// ดูได้ด้วย news.io === sports.io\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\nexport type Channel = 'news' | 'sports';\n\ntype LessonState = {\n  news: Socket | null;\n  sports: Socket | null;\n  connectBoth: (url: string) => void;\n  who: (channel: Channel) => Promise<string>;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  news: null,\n  sports: null,\n\n  // ตัวอย่าง: เปิดช่อง news ที่ url\n  connectBoth: (url) => {\n    const news = io(`${url}/lesson40`, { reconnection: false });\n    set({ news });\n    // ข้อ 1: เปิดช่อง sports จาก url เดียวกัน แล้วเก็บ socket ไว้ใน state sports\n    // แนวทาง: ที่อยู่ต่างกันที่ชื่อ namespace ท้าย url; เรียก io() อีกครั้งกับ url เดิม\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n  },\n\n  who: (channel) => get()[channel]!.timeout(4000).emitWithAck('who'),\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "who ที่ news ได้: news" },
};
