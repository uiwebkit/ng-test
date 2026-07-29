import { Chat, ChatMessage } from './models';
import { Component } from '@angular/core';
import { MockChatService } from './mock-chat.service';

@Component({
  selector: 'app-root',
  standalone: false,
  template: `
    <div class="layout">
      <app-sidebar
        [chats]="chats"
        [activeChatId]="activeChatId"
        (newChat)="onNewChat()"
        (selectChat)="onSelectChat($event)"
      ></app-sidebar>
      <app-chat
        [messages]="activeMessages"
        (sendMessage)="onSendMessage($event)"
      ></app-chat>
    </div>
  `,
  styles: [
    `
      .layout {
        display: flex;
        height: 100vh;
        width: 100vw;
        overflow: hidden;
      }
    `
  ]
})
export class App {
  chats: Chat[] = [];
  activeChatId: number | null = null;
  private nextId = 1;

  constructor(private mockService: MockChatService) {}

  get activeMessages(): ChatMessage[] {
    const chat = this.chats.find(c => c.id === this.activeChatId);
    return chat ? chat.messages : [];
  }

  onNewChat(): void {
    const chat: Chat = {
      id: this.nextId++,
      title: 'New Chat',
      messages: []
    };
    this.chats = [...this.chats, chat];
    this.activeChatId = chat.id;
  }

  onSelectChat(id: number): void {
    this.activeChatId = id;
  }

  onSendMessage(text: string): void {
    const chat = this.chats.find(c => c.id === this.activeChatId);
    if (!chat) {
      return;
    }
    const userMsg: ChatMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    };
    chat.messages.push(userMsg);
    this.chats = [...this.chats];
    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: Date.now(),
        text: this.mockService.getResponse(),
        sender: 'bot',
        timestamp: new Date()
      };
      chat.messages.push(botMsg);
      this.chats = [...this.chats];
    }, 500);
  }
}
