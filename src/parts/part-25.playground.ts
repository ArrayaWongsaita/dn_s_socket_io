// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/25-client-emit/server.ts", code: "// บท 25: server ส่ง event หา client (ฝั่ง server)\n// ฝึก: client.emit(event, data)\n// client ใน handleConnection คือ socket ของแท็บที่เพิ่งต่อ\n// client.emit ส่ง event ไปให้แค่แท็บนั้น ไม่ต้องรอให้ใครถามก่อน\n// ให้มาแล้ว: @ConnectedSocket (บท 18) และ @MessageBody (บท 24)\n\nimport { Module } from '@nestjs/common';\nimport { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, type OnGatewayConnection } from '@nestjs/websockets';\nimport type { Socket } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson25', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson25Gateway implements OnGatewayConnection {\n  // ตัวอย่าง: ตอบกลับคนที่ส่ง echo ด้วย client.emit\n  @SubscribeMessage('echo')\n  echo(@MessageBody() text: string, @ConnectedSocket() client: Socket): void {\n    client.emit('echo:reply', text);\n  }\n\n  handleConnection(client: Socket): void {\n    // ข้อ 1: ส่ง event ชื่อ welcome พร้อมข้อความทักทายที่ไม่ว่างไปให้คนที่เพิ่งต่อ\n    // แนวทาง: client ใน handleConnection คือสายของคนที่เพิ่งต่อ ให้ส่ง event ออกไปจากสายนั้น\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void client;\n  }\n}\n\n@Module({ providers: [Lesson25Gateway] })\nexport default class Lesson25Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "echo:reply ได้: hi" },
};
