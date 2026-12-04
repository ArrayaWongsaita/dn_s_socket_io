// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/17-disconnect-reason/client.ts", code: "// บท 17: client เห็นว่าสายหลุดเพราะอะไร (ฝั่ง client)\n// ฝึก: on('disconnect', reason)\n// client ได้ event disconnect เมื่อสายหลุดหรือปิดสายเอง\n// reason คือข้อความที่บอกว่าสายหลุดเพราะอะไร\n// อ่าน reason ได้จาก argument แรกของ callback\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  connected: boolean;\n  reason: string;\n  connect: (url: string) => void;\n  leave: () => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  connected: false,\n  reason: '-',\n  connect: (url) => {\n    const socket = io(`${url}/lesson17`);\n    set({ socket });\n    socket.on('connect', () => set({ connected: true }));\n\n    // ตัวอย่าง: เมื่อสายหลุด ให้สถานะเป็น false\n    socket.on('disconnect', () => set({ connected: false }));\n\n    // ข้อ 1: เก็บ reason ที่ได้รับลงใน store เมื่อสายหลุด\n    // แนวทาง: event disconnect ส่ง reason มาเป็นข้อความ บอกว่าสายหลุดเพราะอะไร\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n  },\n  leave: () => get().socket?.disconnect(),\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "connected หลัง leave: false" },
};
