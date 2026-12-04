// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/01-fetch/client.ts", code: "import { create } from 'zustand';\nimport { todo } from '../../kit/todo.ts';\n\n// บท 01: HTTP ถามหนึ่งครั้ง ตอบหนึ่งครั้ง (ฝั่ง client)\n//\n// ฝึก: fetch\n//\n// HTTP คือ \"ถามหนึ่งครั้ง ตอบหนึ่งครั้ง\": browser ส่ง request ไปหา server แล้วรอ response กลับมา\n// fetch(url) ส่ง request แบบ GET และคืน Promise ของ response ส่วน response.json() อ่านตัว response ออกมาเป็น object\n//\n// ไฟล์นี้คือ zustand store ของหน้าเว็บบท 01 (page.tsx) จบในไฟล์เดียว\n// - action loadGreeting: ขอคำทักทายจาก server (เขียนไว้ให้แล้ว เป็นตัวอย่าง)\n// - action loadTime: ขอเวลาจาก server  ← ข้อ 1 เขียนที่นี่\n\ntype LessonState = {\n  greeting: string; // คำทักทายล่าสุดที่ server ตอบมา\n  time: string; // เวลาล่าสุดที่ server ตอบมา\n  loadGreeting: (url: string) => Promise<void>;\n  loadTime: (url: string) => Promise<void>;\n};\n\nexport const useLesson = create<LessonState>((set) => ({\n  greeting: '-',\n  time: '-',\n\n  loadGreeting: async (url) => {\n    const response = await fetch(`${url}/lesson01/hello`);\n    const data = await response.json();\n    set({ greeting: data.message });\n  },\n\n  loadTime: async (url) => {\n    // ข้อ 1: ขอเวลาจาก server แล้วเก็บลง state ชื่อ time\n    // แนวทาง: ที่อยู่คือ url ต่อท้ายด้วย /lesson01/time (ดู server.ts) แล้วอ่าน JSON ที่ตอบมา ค่าที่ต้องการอยู่ในฟิลด์ time\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void url;\n  },\n}));" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "loadGreeting ได้: สวัสดีจาก server บท 01" },
};
