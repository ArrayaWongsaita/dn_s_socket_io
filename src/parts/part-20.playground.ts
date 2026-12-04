// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/20-socket-in-store/client.ts", code: "// บท 20: เก็บ socket ไว้ข้าม render (ฝั่ง client)\n// ฝึก: autoConnect และ socket.connect()\n// เก็บ socket ใน store เพื่อใช้ตัวเดิมทุกครั้งที่หน้า render\n// แยกตอนสร้าง socket ออกจากตอนเริ่มต่อ\n// เริ่มต่อเมื่อเตรียมตัวฟัง event เสร็จแล้ว\n\nimport { io, type Socket } from 'socket.io-client';\nimport { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\ntype LessonState = {\n  socket: Socket | null;\n  status: 'ยังไม่ต่อ' | 'กำลังต่อ' | 'ต่อแล้ว';\n  init: (url: string) => void;\n  connect: () => void;\n};\n\nexport const useLesson = create<LessonState>()((set, get) => ({\n  socket: null,\n  status: 'ยังไม่ต่อ',\n\n  // ตัวอย่าง: เริ่มต่อด้วย socket ที่เก็บไว้\n  connect: () => {\n    set({ status: 'กำลังต่อ' });\n    get().socket?.connect();\n  },\n\n  init: (url) => {\n    // ข้อ 1: สร้าง socket สำหรับ /lesson20 แล้วเก็บใน state โดยยังไม่เริ่มต่อ\n    // แนวทาง: ดูตัวเลือกของ io() ที่บอกว่ายังไม่ต้องต่อตอนสร้าง\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n    get().socket?.on('connect', () => set({ status: 'ต่อแล้ว' }));\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "connect ได้: ต่อแล้ว" },
};
