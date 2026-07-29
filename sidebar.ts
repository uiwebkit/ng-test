import { Chat } from './models';
import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'app-sidebar',
  standalone: false,
  template: `
    <div class="sidebar">
      <button class="new-chat-btn" (click)="onNewChat()">New Chat</button>
      <div class="chat-list">
        <div
          *ngFor="let chat of chats"
          class="chat-item"
          [class.active]="chat.id === activeChatId"
          (click)="onSelectChat(chat.id)"
        >
          {{ chat.title }}
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .sidebar {
        width: 260px;
        height: 100vh;
        background: #171717;
        color: #ececec;
        display: flex;
        flex-direction: column;
        border-right: 1px solid #2a2a2a;
        flex-shrink: 0;
      }
      .new-chat-btn {
        margin: 12px;
        padding: 10px 14px;
        background: #2563eb;
        color: #ffffff;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
      }
      .new-chat-btn:hover {
        background: #1d4ed8;
      }
      .chat-list {
        flex: 1;
        overflow-y: auto;
      }
      .chat-item {
        padding: 10px 14px;
        cursor: pointer;
        border-bottom: 1px solid #222222;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 14px;
      }
      .chat-item:hover {
        background: #262626;
      }
      .chat-item.active {
        background: #262626;
        font-weight: 600;
      }
    `
  ]
})
export class Sidebar {
  @Input() chats: Chat[] = [];
  @Input() activeChatId: number | null = null;
  @Output() newChat = new EventEmitter<void>();
  @Output() selectChat = new EventEmitter<number>();

  onNewChat(): void {
    this.newChat.emit();
  }

  onSelectChat(id: number): void {
    this.selectChat.emit(id);
  }
}
