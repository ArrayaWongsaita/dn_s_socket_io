// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/33-ack-or-error/client.ts", code: "// บท 33: client รอทั้ง ack และ error (ฝั่ง client)\n// ฝึก: ฟัง event exception คู่กับ emitWithAck\n// ถ้า handler ตอบปกติ ack มาถึงและได้คำตอบ\n// ถ้า handler throw Nest ส่ง event exception มาแทน และไม่มี ack\n// จึงต้องฟัง exception ไว้ด้วย ไม่ใช่รอแต่ ack\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  result: string;\n  error: string;\n  connect: (url: string) => void;\n  div: (a: number, b: number) => Promise<void>;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  result: '-',\n  error: '-',\n\n  connect: (url) => {\n    const socket = io(`${url}/lesson33`, { reconnection: false });\n    set({ socket });\n    // ข้อ 1: ฟัง event exception แล้วเก็บข้อความจาก server ลง error\n    // แนวทาง: Nest ส่ง event ชื่อ exception พร้อม { status, message } เมื่อ handler throw; ใช้ on ที่ connect\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void socket;\n  },\n\n  // ตัวอย่าง: ถาม math:div รอ ack ไม่เกิน 500 ms แล้วเก็บคำตอบ\n  div: async (a, b) => {\n    set({ result: '-', error: '-' });\n    try {\n      set({ result: String(await get().socket!.timeout(500).emitWithAck('math:div', { a, b })) });\n    } catch {\n      // ไม่มี ack: server ที่ throw ส่ง event exception มาแทน (ข้อ 1 เก็บข้อความไว้)\n    }\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "div ได้: 2" },
};
