// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/27-ack-return/server.ts", code: "// บท 27: ack: server ตอบด้วย return (ฝั่ง server)\n// ฝึก: return เป็นคำตอบของคำถามนั้น\n// client ส่ง event แล้วรอคำตอบ\n// ค่าที่ return จาก handler จะกลับไปยัง client ที่ถามมา\n// คำตอบของคำถามนั้นเรียกว่า ack\n\nimport { Module } from '@nestjs/common';\nimport { MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson27', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson27Gateway {\n  // ตัวอย่าง: ตอบด้วยเลขสองเท่าของค่าที่รับมา\n  @SubscribeMessage('math:double')\n  double(@MessageBody() n: number): number {\n    return n * 2;\n  }\n\n  @SubscribeMessage('math:add')\n  add(@MessageBody() body: { a: number; b: number }) {\n    // ข้อ 1: ตอบ math:add ด้วยผลบวกของ a กับ b\n    // แนวทาง: ค่าที่ return จาก handler จะกลับไปเป็นคำตอบของ client ที่ถามมา\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void body;\n    return 0;\n  }\n}\n\n@Module({ providers: [Lesson27Gateway] })\nexport default class Lesson27Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "math:double ได้: 8" },
};
