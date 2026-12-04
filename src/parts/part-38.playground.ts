// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/38-emit-to-socket/server.ts", code: "// บท 38: ส่งหาคนเดียวด้วย socket id (ฝั่ง server)\n// ฝึก: server.to(socketId).emit\n// socket ทุกตัวมีห้องของตัวเองที่ชื่อเท่ากับ socket.id\n// to(id) จึงเลือก socket ตัวเดียว emit ส่งถึงตัวนั้นตัวเดียว\n// คนอื่นที่ต่ออยู่ไม่ได้รับ\n\nimport { Module } from '@nestjs/common';\nimport { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';\nimport type { Namespace, Socket } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson38', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson38Gateway {\n  @WebSocketServer() server!: Namespace;\n\n  // ตัวอย่าง: ส่ง hello กลับหาคนที่ถามด้วย id ของตัวเอง\n  @SubscribeMessage('hello')\n  onHello(@ConnectedSocket() client: Socket) {\n    this.server.to(client.id).emit('hello', `สวัสดี ${client.id}`);\n  }\n\n  @SubscribeMessage('dm')\n  onDm(@MessageBody() body: { to: string; text: string }, @ConnectedSocket() client: Socket) {\n    // ข้อ 1: ส่งข้อความด้วย event dm ให้ socket ที่มี id ตรงกับ body.to ตัวเดียว\n    // แนวทาง: to(id) เลือก socket ตัวเดียว แล้ว emit ต่อ ส่งไปเป็น { from, text }\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void body;\n    void client;\n  }\n}\n\n@Module({ providers: [Lesson38Gateway] })\nexport default class Lesson38Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "hello ได้: สวัสดี aATrFE1_ZbyB-Y1_AAAA" },
};
