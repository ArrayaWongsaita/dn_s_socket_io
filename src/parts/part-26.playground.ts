// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/26-socket-on/client.ts", code: "// บท 26: client ฟัง event ด้วย socket.on (ฝั่ง client)\n// ฝึก: socket.on(event, handler)\n// on ผูก function ไว้กับ event ที่จะฟัง\n// เมื่อ event มาถึง function นั้นถูกเรียกพร้อมข้อมูลที่มากับ event\n// ฟังให้เสร็จก่อนเริ่มต่อ จะไม่พลาด event ที่ server ส่งมาทันที\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  connected: boolean;\n  welcome: string;\n  connect: (url: string) => void;\n};\n\nexport const useLesson = create<LessonState>()((set) => ({\n  socket: null,\n  connected: false,\n  welcome: '',\n\n  connect: (url) => {\n    const socket = io(`${url}/lesson26`, { autoConnect: false, reconnection: false });\n    set({ socket });\n    // ตัวอย่าง: ฟัง connect แล้วเก็บสถานะ\n    socket.on('connect', () => set({ connected: true }));\n    // ข้อ 1: ฟัง event welcome แล้วเก็บข้อความที่ได้ลง state welcome\n    // แนวทาง: on รับชื่อ event กับ function ที่จะทำงานเมื่อ event มา; ข้อมูลมาเป็น argument\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void set;\n    socket.connect();\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "connected ได้: true" },
};
