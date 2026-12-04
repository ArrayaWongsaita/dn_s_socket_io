// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/28-emit-with-ack/client.ts", code: "// บท 28: client ถามแล้วรอคำตอบ (ฝั่ง client)\n// ฝึก: emitWithAck\n// ส่ง event ไปถาม server\n// emitWithAck คืน Promise ของคำตอบ\n// await รอค่าที่ handler return กลับมา\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  pingReply: string;\n  answer: string;\n  connect: (url: string) => void;\n  ping: () => Promise<void>;\n  add: (a: number, b: number) => Promise<void>;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  pingReply: '-',\n  answer: '-',\n\n  connect: (url) => set({ socket: io(`${url}/lesson28`, { reconnection: false }) }),\n\n  // ตัวอย่าง: ถาม ping แล้วเก็บคำตอบ\n  ping: async () => set({ pingReply: await get().socket!.emitWithAck('ping') }),\n\n  add: async (a, b) => {\n    // ข้อ 1: ถาม math:add ด้วย a กับ b แล้วเก็บคำตอบเป็นข้อความใน answer\n    // แนวทาง: emitWithAck ส่งแล้วรอ return ของ handler; ใช้ await\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void a;\n    void b;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "ping ได้: pong" },
};
