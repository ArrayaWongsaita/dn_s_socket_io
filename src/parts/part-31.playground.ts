// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "server": { lang: "ts", status: 'verified', reason: "playground main:lessons/31-validation-pipe/server.ts", code: "// บท 31: StandardSchemaValidationPipe: ด่านตรวจของ gateway (ฝั่ง server)\n// ฝึก: @UsePipes และ StandardSchemaValidationPipe\n// schema เขียนกฎไว้แล้ว แต่ Nest ไม่ตรวจให้เอง\n// StandardSchemaValidationPipe อ่าน schema ที่ติดมากับ @MessageBody({ schema }) แล้วไม่ยอมให้ข้อมูลที่ผิดผ่านเข้า handler\n// @UsePipes ติด pipe นั้นให้ gateway ตรวจทุก handler ใน class\n\nimport { Module, StandardSchemaValidationPipe, UsePipes } from '@nestjs/common';\nimport { MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport { z } from 'zod';\nimport { todo } from '../../kit/todo.ts';\n\n// ตัวอย่าง: AddSchema บอกว่า a กับ b ต้องเป็นตัวเลข\nconst AddSchema = z.object({ a: z.number(), b: z.number() });\ntype AddDto = z.infer<typeof AddSchema>;\n\n// ข้อ 1: ติด @UsePipes ให้ gateway ตรวจ body ด้วย StandardSchemaValidationPipe ตาม AddSchema\n// แนวทาง: decorator ของ Nest ที่ใส่ pipe ให้ gateway; pipe ที่อ่าน schema ได้คือ StandardSchemaValidationPipe\n// 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\ntodo(1);\n@WebSocketGateway({ namespace: 'lesson31', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson31Gateway {\n  @SubscribeMessage('math:add')\n  add(@MessageBody({ schema: AddSchema }) body: AddDto): number {\n    return body.a + body.b;\n  }\n}\n\n@Module({ providers: [Lesson31Gateway] })\nexport default class Lesson31Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "server": { lang: 'text', info: 'text', text: "add ได้: 3" },
};
