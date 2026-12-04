// Written by sync_listings.py from the course's playground. Do not edit: change the playground and run it again.
import type { Block, Listing } from '../components/types';

export const playgroundListings: Record<string, Listing> = {
  "example": { lang: "ts", status: 'verified', reason: "playground main:lessons/36-join-leave/server.ts", code: "// บท 36: เข้าห้องและออกจากห้อง (ฝั่ง server)\n// ฝึก: client.join, client.leave\n// client คือ socket ของผู้ส่ง event\n// join เพิ่ม socket นี้เข้าห้องตามชื่อที่ระบุ\n// leave เอา socket นี้ออกจากห้องนั้น\n\nimport { Module } from '@nestjs/common';\nimport { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';\nimport type { Socket } from 'socket.io';\nimport { todo } from '../../kit/todo.ts';\n\n@WebSocketGateway({ namespace: 'lesson36', cors: { origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000' } })\nclass Lesson36Gateway {\n  // ตัวอย่าง: ดูห้องของ client โดยตัดห้องชื่อ socket id ออก\n  @SubscribeMessage('rooms')\n  onRooms(@ConnectedSocket() client: Socket) {\n    return [...client.rooms].filter((room) => room !== client.id);\n  }\n\n  @SubscribeMessage('leave')\n  onLeave(@MessageBody() room: string, @ConnectedSocket() client: Socket) {\n    client.leave(room);\n  }\n\n  @SubscribeMessage('join')\n  onJoin(@MessageBody() room: string, @ConnectedSocket() client: Socket) {\n    // ข้อ 1: ให้ผู้ส่ง event เข้าห้องตามชื่อที่ส่งมา\n    // แนวทาง: join รับชื่อห้อง; ผู้ส่ง event เข้าห้องนั้น\n    // 👉 ลบ todo(1) แล้วเขียนคำตอบแทน\n    todo(1);\n    void room;\n  }\n}\n\n@Module({ providers: [Lesson36Gateway] })\nexport default class Lesson36Module {}" },
};

export const playgroundOutputs: Record<string, Block> = {
  "example": { lang: 'text', info: 'text', text: "rooms ตอนแรก: []" },
};
