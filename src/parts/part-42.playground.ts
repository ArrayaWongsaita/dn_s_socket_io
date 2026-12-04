// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/42-server-use/server.ts", code: "// บท 42: ด่านตรวจตอนต่อ: server.use (ฝั่ง server)\n// ฝึก: server.use, next(error)\n// server.use ลงทะเบียน middleware ที่รันก่อนสายจะต่อเสร็จ\n// เรียก next() เพื่อให้ผ่าน หรือ next(new Error(...)) เพื่อไม่ให้ผ่าน\n// สายที่ไม่ผ่านจะได้ event connect_error แทน connect\n// ให้มาแล้ว: implements OnGatewayInit และ Nest เรียก afterInit(server) ให้\n\nimport { Module } from '@nestjs/common';\nimport { WebSocketGateway, type OnGatewayInit } from '@nestjs/websockets';\nimport type { Server } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson42', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson42Gateway implements OnGatewayInit {\n  afterInit(server: Server): void {\n    // ตัวอย่าง: middleware ที่พิมพ์ว่า id ของสายมีค่า แล้วผ่านเสมอ\n    server.use((socket, next) => {\n      console.log('ด่านแรกผ่าน:', socket.id.length > 0);\n      next();\n    });\n\n    // ข้อ 1: ให้ผ่านเฉพาะสายที่ส่ง token 'secret' มา ไม่อย่างนั้นให้ไม่ผ่าน\n    // แนวทาง: server.use รับ function (socket, next); เรียก next() เพื่อให้ผ่าน หรือ next(new Error(...)) เพื่อไม่ให้ผ่าน\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n  }\n}\n\n@Module({ providers: [Lesson42Gateway] })\nexport default class Lesson42Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "ด่านแรกผ่าน: true" },
};
