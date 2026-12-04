// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/30-dto/server.ts", code: "// บท 30: DTO: กฎของข้อมูลเขียนด้วย zod schema (ฝั่ง server)\n// ฝึก: z.object\n// DTO คือรูปร่างของข้อมูลที่ gateway รับ: แต่ละ property ต้องเป็นอะไร\n// Nest รุ่นใหม่เขียนกฎนั้นเป็น schema ด้วย zod แล้วดึง type ออกจาก schema ด้วย z.infer\n// z.object({...}) เขียนกฎของทุก property ไว้ในที่เดียว\nimport { Module } from '@nestjs/common';\nimport { MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { z } from 'zod';\nimport { todo } from '../../kit/todo.ts';\n\n// ตัวอย่าง: ชื่อต้องเป็นข้อความ\nexport const NameSchema = z.object({ name: z.string() });\n\n// ข้อ 1: เขียนกฎให้ a และ b ของ AddSchema ว่าเป็นตัวเลข\n// แนวทาง: z.object รับ object ที่ใส่กฎของแต่ละ property; ตัวที่ตรวจว่าเป็นตัวเลขคือ z.number\n// 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\ntodo(1);\nexport const AddSchema = z.object({ a: z.any(), b: z.any() });\nexport type AddDto = z.infer<typeof AddSchema>;\n\n@WebSocketGateway({ namespace: 'lesson30', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson30Gateway {\n  @SubscribeMessage('math:add')\n  add(@MessageBody() body: AddDto): number {\n    return body.a + body.b;\n  }\n}\n\n@Module({ providers: [Lesson30Gateway] })\nexport default class Lesson30Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "NameSchema ตรวจ 5 ได้: 1 error\nข้อความ: Invalid input: expected string, received number" },
};
